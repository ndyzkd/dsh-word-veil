import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const CLIENT = readFileSync(join(ROOT, 'lib', 'client.js'), 'utf8')

function fakeReact() {
  return {
    createElement: (...args) => ({ args }),
    Fragment: 'Fragment',
    useState: (value) => [typeof value === 'function' ? value() : value, () => {}],
    useEffect: () => {},
    useMemo: (fn) => fn(),
    useCallback: (fn) => fn,
    useRef: (value) => ({ current: value }),
    useSyncExternalStore: (_subscribe, getSnapshot) => getSnapshot(),
  }
}

function loadClient() {
  let spec = null
  const sandbox = {
    window: { __ModuleLoader__: { load(value) { spec = value } } },
    console,
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    __CWB_FIXTURE__: true,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
  }
  vm.runInNewContext(CLIENT, sandbox, { filename: 'lib/client.js' })
  const exports = spec.factory((name) => {
    if (name === 'react') return fakeReact()
    throw new Error(`unexpected require: ${name}`)
  })
  return { exports, sandbox }
}

const packData = {
  cet4: {
    version: 1,
    words: [
      { w: 'look', pos: 'v.', cn: 'v. 看，注意', rank: 85 },
      { w: 'now', pos: 'adv.', cn: 'adv. 现在，刚才', rank: 72 },
      { w: 'see', pos: 'v.', cn: 'v. 看见，看到', rank: 67 },
      { w: 'watch', pos: 'v.', cn: 'v. 观看，注视', rank: 323 },
      { w: 'read', pos: 'v.', cn: 'v. 阅读，读', rank: 337 },
      { w: 'ability', pos: 'n.', cn: 'n. 能力，才干', rank: 783 },
      { w: 'strategy', pos: 'n.', cn: 'n. 策略，战略', rank: 844 },
      { w: 'blocked', pos: 'n.', cn: '', rank: 900, definitionStatus: 'blocked' },
      { w: 'apple', pos: 'n.', cn: 'n. 苹果', rank: 2695 },
      { w: 'compromise', pos: 'n.', cn: 'n. 妥协，折中', rank: 3751 },
    ],
  },
}

function ctxForClient() {
  const { exports, sandbox } = loadClient()
  const ctx = {
    effect() { return () => {} },
    locale: { register: () => () => {}, bind: () => (key) => key },
    slots: { inject: () => {}, register: () => {}, panel: () => {} },
    get: () => null,
  }
  exports.apply(ctx)
  return sandbox
}

test('context index maps phrases to the right English candidate', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  const cases = [
    ['我看电影', 'watch'],
    ['我看书', 'read'],
    ['我看医生', 'see'],
    ['看起来不错', 'look'],
  ]
  for (const [text, expected] of cases) {
    const segments = sandbox.__CWB_TEST__.transformChineseText(text, index, 2, {
      mode: 'gloss',
      context: text,
      profile: { knownRank: 0, saved: {} },
    })
    const words = segments.filter((segment) => segment.type === 'word')
    assert.equal(words.length, 1, text)
    assert.equal(words[0].entry.w, expected, text)
    assert.equal(words[0].text, words[0].term, 'gloss keeps Chinese surface text')
  }
  const doctor = sandbox.__CWB_TEST__.transformChineseText('我看医生。', index, 2, {
    mode: 'gloss',
    context: '我看医生。',
    profile: { knownRank: 0, saved: {} },
  }).find((segment) => segment.type === 'word')
  assert.equal(doctor.entry.w, 'see')
  assert.equal(doctor.entry.senseZh, '看')
})

test('known profile hides common words and ambiguous mappings are skipped', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  const known = sandbox.__CWB_TEST__.transformChineseText('我看电影，能力是基础。', index, 4, {
    mode: 'replace',
    context: '我看电影，能力是基础。',
    profile: { knownRank: 1000, saved: {} },
  })
  assert.equal(known.filter((segment) => segment.type === 'word').length, 0)
  const ambiguous = sandbox.__CWB_TEST__.transformChineseText('看这个方案。', index, 4, {
    mode: 'replace',
    context: '看这个方案。',
    profile: { knownRank: 0, saved: {} },
  })
  assert.equal(ambiguous.filter((segment) => segment.type === 'word').length, 0)
})

test('blocked definitions never reach the veil or vocabulary test', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  assert.equal([...index.values()].flat().some((entry) => entry.w === 'blocked'), false)
  const test = sandbox.__CWB_TEST__.buildVocabularyTest(packData, ['cet4'], 'simple', () => 0.5)
  assert.equal(test.items.some((item) => item.word.w === 'blocked'), false)
})

test('vocabulary test scoring treats correct options as correct and covers bands', () => {
  const sandbox = ctxForClient()
  const built = sandbox.__CWB_TEST__.buildVocabularyTest(packData, ['cet4'], 'simple', () => 0.5)
  assert.ok(built.items.length > 0)
  const allCorrect = built.items.map(() => true)
  const allWrong = built.items.map(() => false)
  const perfect = sandbox.__CWB_TEST__.scoreVocabularyTest(built.items, allCorrect)
  const zero = sandbox.__CWB_TEST__.scoreVocabularyTest(built.items, allWrong)
  assert.ok(perfect.knownWords > 0)
  assert.equal(zero.knownWords, 0)
  assert.equal(zero.knownRank, 0)
  assert.equal(perfect.confidence, 1)
  assert.equal(zero.confidence, 0)
})

test('known whitelist hides a word even when manual familiarity exists', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  const segments = sandbox.__CWB_TEST__.transformChineseText('我看电影。', index, 2, {
    mode: 'gloss',
    context: '我看电影。',
    profile: {
      knownRank: 0,
      saved: { watch: { excludedFromChat: true, manualUnknown: 1, srs: {} } },
    },
  })
  assert.equal(segments.filter((segment) => segment.type === 'word').length, 0)
})

test('manual unfamiliarity wins over the known threshold', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  const segments = sandbox.__CWB_TEST__.transformChineseText('我看电影。', index, 2, {
    mode: 'gloss',
    context: '我看电影。',
    profile: { knownRank: 1000, saved: { watch: { manualUnknown: 1, srs: {} } } },
  })
  assert.equal(segments.filter((segment) => segment.type === 'word').length, 1)
})

test('vocabulary test exposes 12 quick and 30 accurate questions', () => {
  const sandbox = ctxForClient()
  const words = Array.from({ length: 160 }, (_, index) => ({
    w: `word${index}`,
    pos: 'n.',
    cn: `n. 测试${index}`,
    rank: index * 40 + 10,
  }))
  const broad = { cet4: { version: 1, words } }
  const quick = sandbox.__CWB_TEST__.buildVocabularyTest(broad, ['cet4'], 'simple', () => 0.5)
  const accurate = sandbox.__CWB_TEST__.buildVocabularyTest(broad, ['cet4'], 'accurate', () => 0.5)
  assert.equal(quick.items.length, 12)
  assert.equal(accurate.items.length, 30)
})

test('context refinement warns only when enabled without a provider or model', () => {
  const sandbox = ctxForClient()
  const { refineNeedsConfig } = sandbox.__CWB_TEST__
  assert.equal(refineNeedsConfig({ veil: { refine: { enabled: false, provider: '', model: '' } } }), false)
  assert.equal(refineNeedsConfig({ veil: { refine: { enabled: true, provider: '', model: '' } } }), true)
  assert.equal(refineNeedsConfig({ veil: { refine: { enabled: true, provider: 'deepseek-official', model: '' } } }), true)
  assert.equal(refineNeedsConfig({ veil: { refine: { enabled: true, provider: 'deepseek-official', model: 'deepseek-v4-flash' } } }), false)
})

test('word segmentation does not match a term crossing a Chinese word boundary', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  const known = sandbox.__CWB_TEST__.transformChineseText('现在先点一下。', index, 4, {
    mode: 'gloss',
    context: '现在先点一下。',
    profile: { knownRank: 1000, saved: {} },
  })
  assert.equal(known.filter((segment) => segment.type === 'word').length, 0)
  const first = sandbox.__CWB_TEST__.transformChineseText('现在先点一下。', index, 4, {
    mode: 'gloss',
    context: '现在先点一下。',
    profile: { knownRank: 0, saved: {} },
  })
  const words = first.filter((segment) => segment.type === 'word')
  assert.equal(words.some((word) => word.entry.w === 'previously' || word.term === '在先'), false)
})

test('wordbook sorting covers time, mastery, error risk and manual level', () => {
  const sandbox = ctxForClient()
  const words = [
    { w: 'alpha', addedAt: 100, manualUnknown: 0, srs: { good: 3, reps: 3, interval: 10, lastGrade: 'good', lastAt: 50 } },
    { w: 'bravo', addedAt: 300, manualUnknown: 2, srs: { again: 4, wrongStreak: 2, lastGrade: 'again', lastAt: 300 } },
    { w: 'charlie', addedAt: 200, manualUnknown: 0, srs: { reps: 0, lastAt: 0 } },
  ]
  const { sortWordbook } = sandbox.__CWB_TEST__
  assert.equal(sortWordbook(words, 'added-desc').map((word) => word.w).join(','), 'bravo,charlie,alpha')
  assert.equal(sortWordbook(words, 'added-asc').map((word) => word.w).join(','), 'alpha,charlie,bravo')
  assert.equal(sortWordbook(words, 'mastery-desc')[0].w, 'alpha')
  assert.equal(sortWordbook(words, 'error-desc').map((word) => word.w).join(','), 'bravo,alpha,charlie')
  assert.equal(sortWordbook(words, 'manual-desc')[0].w, 'bravo')
  assert.equal(sortWordbook(words, 'alpha').map((word) => word.w).join(','), 'alpha,bravo,charlie')
  assert.equal(words[0].w, 'alpha', 'sorting does not mutate the input')
})

test('gloss, replace and hover keep the right surface', () => {
  const sandbox = ctxForClient()
  const index = sandbox.__CWB_TEST__.buildContextIndex(packData, ['cet4'])
  const options = { context: '我看电影。', profile: { knownRank: 0, saved: {} } }
  const gloss = sandbox.__CWB_TEST__.transformChineseText('我看电影。', index, 2, { ...options, mode: 'gloss' })
  assert.equal(gloss.find((segment) => segment.type === 'word')?.entry.w, 'watch')
  assert.equal(gloss.find((segment) => segment.type === 'word')?.text, '看电影')
  const replace = sandbox.__CWB_TEST__.transformChineseText('我看电影。', index, 2, { ...options, mode: 'replace' })
  assert.equal(replace.find((segment) => segment.type === 'word')?.text, 'watch')
  const hover = sandbox.__CWB_TEST__.transformChineseText('我看电影。', index, 2, { ...options, mode: 'hover' })
  assert.equal(hover.find((segment) => segment.type === 'word')?.text, '看电影')
})

test('manual heat deepens and UI cards render without a browser', () => {
  const sandbox = ctxForClient()
  assert.equal(sandbox.__CWB_TEST__.wordHeat({ manualUnknown: 1, srs: {} }).level, 'watch')
  assert.equal(sandbox.__CWB_TEST__.wordHeat({ manualUnknown: 2, srs: {} }).level, 'warm')
  assert.equal(sandbox.__CWB_TEST__.wordHeat({ manualUnknown: 3, srs: {} }).level, 'hot')
  const t = (key) => key
  const snapshot = {
    packs: [{ id: 'cet4', name: 'CET4', wordCount: 9, coreCount: 0, source: 'test' }],
    state: { settings: { packs: { enabled: ['cet4'], primary: 'cet4' }, veil: { vocab: { knownWords: 1000, knownRank: 1000, source: 'default' } } } },
    summary: {},
  }
  const card = sandbox.__CWB_TEST__.VocabularyCard({ t, snapshot, profile: { knownWords: 1000, knownRank: 1000 }, onChange: () => {}, packIds: ['cet4'] })
  assert.ok(JSON.stringify(card).includes('cwb-card'))
  const onboarding = sandbox.__CWB_TEST__.Onboarding({ t, snapshot })
  assert.ok(onboarding)
  const settings = sandbox.__CWB_TEST__.SettingsTab({ t, snapshot })
  assert.ok(settings)
})

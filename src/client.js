/**
 * dsh-word-veil client half.
 *
 * This file is the body of the ModuleLoader factory built by
 * tools/build-client.mjs. It must stay plain JavaScript (no JSX, no imports)
 * and must end with `return { inject, apply }`.
 */
const React = require('react')
const { useState, useEffect, useMemo, useCallback, useRef, useSyncExternalStore } = React
const h = React.createElement

const PANEL_ID = 'dsh-word-veil'
const NS = 'dshWordVeil'
const ROUTE = '/dsh-word-veil'
const CACHE_KEY = 'dsh-word-veil.cache.v1'
const BADGE_KEY = 'dsh-word-veil.badge.v1'
const PRESETS = {
  light: { reviewCap: 10, autoCap: 2 },
  standard: { reviewCap: 25, autoCap: 5 },
  sprint: { reviewCap: 50, autoCap: 10 },
}

const DICTS = {
  zh: {
    panel: '词纱',
    title: '词纱',
    subtitle: '收集考试词，并把对话里的考试词替换成可悬停的英文。',
    loading: '正在连接本机词库…',
    connectFailed: 'Host 未连接，当前为只读缓存。',
    retry: '重新连接',
    onboardingTitle: '选择考试词表',
    onboardingHint: '至少选一个考试包。以后可以在设置里加更多。',
    onboardingPackMissing: '考试包没有加载出来，先检查 Host 连接再重试。',
    enablePlugin: '启用词纱',
    enableHint: '开启后会自动收集考试词、安排复习，并把对话里的考试词替换成英文；鼠标悬停看中文、词性与音标。关闭后词本和设置都保留。',
    conversationVeil: '本对话词纱',
    conversationVeilShort: '词纱',
    conversationVeilHint: '只影响当前对话；切到其他对话使用词纱总开关',
    todayMeta: '今日',
    notReviewed: '今日未复习',
    dueMeta: '待复习',
    examToday: '今天',
    daysUnit: '天',
    heatLegend: '颜色说明',
    heatHot: '高频错',
    heatWarm: '易错',
    heatWatch: '需巩固',
    heatMastered: '已掌握',
    heatStable: '稳定',
    heatNew: '新词',
    tipPosFallback: '词',
    tipPractice: '练',
    tipErrors: '错',
    tipAdd: '点击加入单词本',
    tipAdded: '已在词本 · 点击再记一次',
    markUnknown: '不熟 +1',
    markKnown: '我学会了',
    tipManualUnknown: '手动不熟',
    menuManualLower: '不熟等级 -1',
    menuManualReset: '重置不熟等级',
    menuUndoKnown: '撤销上一次“我学会了”',
    menuUndoKnownWord: '撤销“我学会了”：{w}',
    vocabTitle: '你的词汇量',
    vocabHint: '先估一个范围，词纱只注释你还不熟的词；随时可以重测。',
    vocabQuick: '简单测（12 题）',
    vocabAccurate: '准确测（30 题）',
    vocabManual: '直接填写',
    vocabCurrent: '当前估算',
    vocabDefault: '默认估值',
    vocabConfidence: '置信度',
    vocabLow: '低',
    vocabMedium: '中',
    vocabHigh: '高',
    vocabUse: '使用这个结果',
    vocabRetest: '重测',
    vocabProgress: '第 {n} / {total} 题',
    vocabNoData: '词包还没加载，暂时不能测试。',
    vocabKnownRank: '过滤阈值',
    vocabManualPlaceholder: '例如 3500',
    vocabApplyManual: '保存手填词汇量',
    vocabSkipHint: '不测也可以先用默认 1000 词。',
    veilDisplay: '词纱显示方式',
    veilDisplayHint: '切换显示方式会立即生效；每段上限保存后生效；语境精修开关立即生效。',
    veilGloss: '注释（推荐）',
    veilReplace: '替换',
    veilHover: '悬停',
    veilMaxBlock: '每段最多注释',
    veilSave: '保存词纱设置',
    veilAdvanced: '语境精修（默认开启）',
    veilRefineHint: '开关立即生效；provider 和 model 填写后离开输入框会自动保存，两者都有值才会调用模型。',
    refineNeedsConfig: '语境精修未配置模型',
    refineNeedsConfigHint: '语境精修已开启，但 provider/model 为空；当前不会调用模型。点击进入设置。',
    veilProvider: 'Provider',
    veilModel: 'Model',
    veilKnownCount: '已学会单词',
    manualUnknown: '手动不熟',
    knownBadge: '已学会',
    unknownMinus: '不熟 -1',
    unknownReset: '重置不熟等级',
    showAgain: '重新显示',
    definitionBlocked: '释义待复核，暂不进入词纱和测试',
    stateNew: '未收录',
    stateStubborn: '顽固词',
    stateMastered: '已掌握',
    stateFamiliar: '熟悉',
    stateLearning: '学习中',
    stateJustAdded: '刚收录',
    heatCollected: '已收录',
    enabledOn: '已启用',
    enabledOff: '已关闭',
    offTitle: '词纱已关闭',
    offHint: '词本、笔记和设置都保留；开启后恢复自动收集、复习、提醒和对话词替换。',
    exam: '考试',
    examSwitchHint: '切换后只启用该考试包；需要在设置里多选时，到设置页调整。',
    turnOn: '开启',
    turnOff: '关闭',
    primaryPack: '主包（决定默认复习优先级）',
    dailyTitle: '每天复习多少',
    light: '轻量 10+2',
    standard: '标准 25+5',
    sprint: '冲刺 50+10',
    custom: '自定义',
    reviewCap: '每日复习上限',
    autoCap: '每日自动收集上限',
    autoCapture: '自动收集我输入里的考试词',
    autoCaptureHint: '只在本机处理，不上传；默认关闭。只存词和短上下文，不存整条消息。',
    examDate: '考试日期（可选）',
    examDateHint: '只在你填写时显示倒计时；可以留空。',
    working: '处理中…',
    today: '今日',
    wordbook: '单词本',
    quiz: '复习',
    settings: '设置',
    due: '到期',
    newAuto: '今日自动',
    mastered: '已掌握',
    stubborn: '顽固',
    words: '收录',
    startReview: '开始复习',
    noDue: '今天没有到期的词。',
    noDueHint: '可以等自动收集，或在单词本里手动添加。',
    todayAuto: '今天自动收集',
    noAuto: '今天没有自动收集的词。',
    pendingCandidates: '待收录候选',
    noCandidates: '没有候选词。',
    candidateHint: '长文里的词只进候选池；点「收下」才进词本。',
    accept: '收下',
    ignore: '忽略',
    progress: '进度',
    streak: '连续',
    daysLeft: '距考试',
    noExamDate: '未设置考试日期',
    save: '保存',
    saved: '已保存',
    speak: '朗读',
    exclude: '不再替换',
    fuzzy: '模糊',
    restoreReplace: '恢复替换',
    deleteConfirm: '删除这个词？',
    examDates: '考试日期',
    addExam: '添加考试日期',
    remove: '移除',
    importProgress: '导入陪考进度',
    importData: '导入 JSON/进度',
    restoreConfirm: '这个备份会覆盖当前词本、笔记和设置，继续？',
    restored: '已恢复',
    exportJson: '导出 JSON',
    exportMarkdown: '导出 Markdown',
    markdownTitle: '词纱导出',
    markdownDate: '导出日期',
    markdownWordCount: '词数',
    markdownWord: '单词',
    markdownPhonetic: '音标',
    markdownPos: '词性',
    markdownMeaning: '释义',
    markdownDue: '到期',
    markdownNote: '备注',
    markdownNotes: '随记',
    freeNotes: '随记',
    notePlaceholder: '写点什么…',
    addNote: '新建随记',
    edit: '编辑',
    delete: '删除',
    close: '关闭',
    statusOk: '正常',
    statusError: '异常',
    autoCaptureCap: '每日上限',
    excludePatterns: '排除工作区关键词（每行一个）',
    examName: '名称',
    examDateLabel: '日期',
    wordbookEmpty: '单词本还是空的。',
    wordbookHint: '开启自动收集，或在设置页导入已有进度。',
    sortBy: '排序',
    sortDue: '按到期时间',
    sortAddedNew: '添加时间（新→旧）',
    sortAddedOld: '添加时间（旧→新）',
    sortMasteryHigh: '掌握程度（熟→生）',
    sortMasteryLow: '掌握程度（生→熟）',
    sortErrorHigh: '易错程度（高→低）',
    sortErrorLow: '易错程度（低→高）',
    sortManualHigh: '手动不熟（高→低）',
    sortLastReviewed: '最近复习',
    sortAlpha: '字母顺序',
    noMatch: '没有匹配的词。',
    clearFilters: '清空筛选',
    loadMore: '加载更多',
    search: '搜索单词或释义',
    all: '全部',
    learning: '在学',
    familiar: '熟',
    masteredFilter: '已掌握',
    stubbornFilter: '顽固',
    autoFilter: '自动收集',
    parkedFilter: '自动收集箱',
    reviewTitle: '复习',
    reviewHint: '先选一个范围；答错当轮再问一次，再错明天。',
    reviewDue: '今日到期',
    reviewMastered: '抽查已掌握',
    reviewStubborn: '顽固词',
    reviewIntro: '选一个范围开始。答错会当轮再问一次，再错明天。',
    reviewStart: '开始',
    reviewLoading: '正在准备题目…',
    reviewPackLoadError: '考试包没有加载完整，先在设置页重试或检查 Host 连接。',
    reviewEmpty: '这个范围暂时没有词。',
    reviewEn2cn: '英 → 中',
    reviewCn2en: '中 → 英',
    reviewProductionHint: '首字母与长度提示',
    reviewSubmit: '提交',
    reviewCorrect: '首次答对',
    reviewWrong: '首次答错',
    reviewTryAgain: '当轮再问一次',
    reviewNext: '下一题',
    reviewDone: '这一轮结束',
    reviewAccuracy: '正确率',
    reviewExit: '退出复习',
    reviewAnswer: '答案',
    reviewRetryNote: '先记住这个答案，马上再问一次。',
    reviewBack: '返回今日',
    back: '返回今日',
    settingsPacks: '考试包',
    settingsDaily: '每日量',
    settingsAuto: '自动收集',
    settingsBadge: '小红点',
    settingsData: '数据',
    settingsDiagnostics: '诊断',
    settingsAbout: '关于',
    dailyPreset: '每日档位',
    srsCap: '复习间隔上限（天）',
    srsHint: '长期默认 60 天；考前冲刺可改成 14 天。',
    saveSrs: '保存间隔上限',
    saveDaily: '保存每日量',
    saveAuto: '保存自动收集',
    importResult: '导入结果',
    noNotes: '还没有随记。',
    confirmClear: '清空所有未评级的自动收集词？',
    confirmDeleteNote: '删除这条随记？',
    confirmDeleteExam: '删除这个考试日期？',
    packEnabled: '已启用',
    primary: '主包',
    setPrimary: '设为主包',
    enable: '启用',
    disable: '停用',
    autoCaptureOn: '自动收集：开',
    autoCaptureOff: '自动收集：关',
    badgeOn: '小红点：开',
    badgeOff: '小红点：关',
    previewBadge: '预览红点 60 秒',
    connected: 'Host 已连接',
    disconnected: 'Host 未连接',
    revision: '版本',
    packCount: '考试包',
    cacheOnly: '只读缓存',
    language: '界面语言',
    aboutText: '词表来自 ECDICT（MIT）。v1.1.0：词汇量画像、语境注释、手动不熟等级与已学会白名单。按钮文案与数据只在本机。',
    saveFailed: '保存失败',
    requiredPack: '至少保留一个考试包。',
    examPlaceholder: '例如：四级笔试',
    note: '备注',
    addWord: '手动添加',
    addToBook: '加入词本',
    clearAutoCapture: '清空自动收集',
    notes: '随记',
    emptyNotes: '还没有随记。',
    wordsCount: '词',
    coreCount: '核心',
  },
  en: {
    panel: 'Word Veil',
    title: 'Word Veil',
    subtitle: 'Collect exam words and display them in English with hover cards in replies.',
    loading: 'Connecting to the local wordbook…',
    connectFailed: 'Host is not connected; showing a read-only cache.',
    retry: 'Reconnect',
    onboardingTitle: 'Choose exam packs',
    onboardingHint: 'Pick at least one pack. You can add more later in Settings.',
    onboardingPackMissing: 'The exam packs did not load. Check the Host connection and retry.',
    enablePlugin: 'Enable Word Veil',
    enableHint: 'While enabled, auto-capture and review run, and exam words in replies are displayed in English with a hover card for Chinese, POS and phonetic. Turning it off keeps your wordbook and settings.',
    conversationVeil: 'Conversation veil',
    conversationVeilShort: 'Veil',
    conversationVeilHint: 'Affects this conversation only; other conversations follow the Word Veil master switch',
    todayMeta: 'Today',
    notReviewed: 'Not reviewed today',
    dueMeta: 'Due',
    examToday: 'Today',
    daysUnit: 'd',
    heatLegend: 'Color key',
    heatHot: 'High errors',
    heatWarm: 'Error-prone',
    heatWatch: 'Needs work',
    heatMastered: 'Mastered',
    heatStable: 'Stable',
    heatNew: 'New',
    tipPosFallback: 'word',
    tipPractice: 'practiced',
    tipErrors: 'wrong',
    tipAdd: 'Click to add to wordbook',
    tipAdded: 'In wordbook · click again',
    markUnknown: 'Not familiar +1',
    markKnown: 'I know this',
    tipManualUnknown: 'Manual level',
    menuManualLower: 'Unfamiliar level -1',
    menuManualReset: 'Reset unfamiliar level',
    menuUndoKnown: 'Undo last “I know this”',
    menuUndoKnownWord: 'Undo “I know this”: {w}',
    vocabTitle: 'Your vocabulary',
    vocabHint: 'Estimate a band first; the veil only annotates words you do not know yet. Retest anytime.',
    vocabQuick: 'Quick test (12)',
    vocabAccurate: 'Accurate test (30)',
    vocabManual: 'Enter manually',
    vocabCurrent: 'Current estimate',
    vocabDefault: 'Default estimate',
    vocabConfidence: 'Confidence',
    vocabLow: 'low',
    vocabMedium: 'medium',
    vocabHigh: 'high',
    vocabUse: 'Use this result',
    vocabRetest: 'Retest',
    vocabProgress: 'Question {n} / {total}',
    vocabNoData: 'Packs are not loaded; testing is unavailable.',
    vocabKnownRank: 'Filter threshold',
    vocabManualPlaceholder: 'e.g. 3500',
    vocabApplyManual: 'Save manual vocabulary',
    vocabSkipHint: 'You can start with the default 1000 words.',
    veilDisplay: 'Veil display',
    veilDisplayHint: 'Changing the display mode applies immediately; the paragraph cap saves with the button; the refinement switch applies immediately.',
    veilGloss: 'Gloss (recommended)',
    veilReplace: 'Replace',
    veilHover: 'Hover',
    veilMaxBlock: 'Max per paragraph',
    veilSave: 'Save veil settings',
    veilAdvanced: 'Context refinement (on by default)',
    veilRefineHint: 'The switch applies immediately; provider/model save on blur, and both must be filled before the model is called.',
    refineNeedsConfig: 'Context refinement has no model',
    refineNeedsConfigHint: 'Context refinement is on but provider/model is empty; no model will be called. Click to open Settings.',
    veilProvider: 'Provider',
    veilModel: 'Model',
    veilKnownCount: 'Known words',
    manualUnknown: 'Manual unfamiliarity',
    knownBadge: 'Known',
    unknownMinus: 'Unfamiliar -1',
    unknownReset: 'Reset unfamiliarity',
    showAgain: 'Show again',
    definitionBlocked: 'Definition needs review; excluded from veil and tests',
    stateNew: 'Not collected',
    stateStubborn: 'Stubborn',
    stateMastered: 'Mastered',
    stateFamiliar: 'Familiar',
    stateLearning: 'Learning',
    stateJustAdded: 'Just added',
    heatCollected: 'Collected',
    enabledOn: 'Enabled',
    enabledOff: 'Off',
    offTitle: 'Word Veil is off',
    offHint: 'Your wordbook, notes and settings are kept. Turn it on to resume auto-capture, review, reminders and conversational word replacement.',
    exam: 'Exam',
    examSwitchHint: 'Switching enables only that pack. Use Settings to enable several packs.',
    turnOn: 'Turn on',
    turnOff: 'Turn off',
    primaryPack: 'Primary pack (sets default review priority)',
    dailyTitle: 'How much per day',
    light: 'Light 10+2',
    standard: 'Standard 25+5',
    sprint: 'Sprint 50+10',
    custom: 'Custom',
    reviewCap: 'Daily review cap',
    autoCap: 'Daily auto-capture cap',
    autoCapture: 'Auto-collect exam words from my messages',
    autoCaptureHint: 'Processed only on this machine; never uploaded. Off by default. Stores words and short context, not whole messages.',
    examDate: 'Exam date (optional)',
    examDateHint: 'A countdown appears only when you fill it in. Leave blank to skip.',
    working: 'Working…',
    today: 'Today',
    wordbook: 'Wordbook',
    quiz: 'Review',
    settings: 'Settings',
    due: 'Due',
    newAuto: 'New today',
    mastered: 'Mastered',
    stubborn: 'Stubborn',
    words: 'Words',
    startReview: 'Start review',
    noDue: 'Nothing is due today.',
    noDueHint: 'Wait for auto-capture or add words manually in the wordbook.',
    todayAuto: 'Collected today',
    noAuto: 'No auto-collected words today.',
    pendingCandidates: 'Pending candidates',
    noCandidates: 'No candidates.',
    candidateHint: 'Words from long messages stay in the candidate pool until you accept them.',
    accept: 'Accept',
    ignore: 'Ignore',
    progress: 'Progress',
    streak: 'Streak',
    daysLeft: 'Days to exam',
    noExamDate: 'No exam date set',
    save: 'Save',
    saved: 'Saved',
    speak: 'Speak',
    exclude: 'Do not replace',
    fuzzy: 'Fuzzy',
    restoreReplace: 'Restore replacement',
    deleteConfirm: 'Delete this word?',
    examDates: 'Exam dates',
    addExam: 'Add exam date',
    remove: 'Remove',
    importProgress: 'Import existing progress',
    importData: 'Import JSON/progress',
    restoreConfirm: 'This backup replaces the current wordbook, notes and settings. Continue?',
    restored: 'Restored',
    exportJson: 'Export JSON',
    exportMarkdown: 'Export Markdown',
    markdownTitle: 'Word Veil Export',
    markdownDate: 'Exported',
    markdownWordCount: 'Words',
    markdownWord: 'Word',
    markdownPhonetic: 'Phonetic',
    markdownPos: 'POS',
    markdownMeaning: 'Meaning',
    markdownDue: 'Due',
    markdownNote: 'Note',
    markdownNotes: 'Notes',
    freeNotes: 'Notes',
    notePlaceholder: 'Write something…',
    addNote: 'New note',
    edit: 'Edit',
    delete: 'Delete',
    close: 'Close',
    statusOk: 'OK',
    statusError: 'Error',
    autoCaptureCap: 'Daily cap',
    excludePatterns: 'Excluded workspace keywords (one per line)',
    examName: 'Name',
    examDateLabel: 'Date',
    wordbookEmpty: 'Your wordbook is empty.',
    wordbookHint: 'Enable auto-capture or import existing progress in Settings.',
    sortBy: 'Sort',
    sortDue: 'Due date',
    sortAddedNew: 'Date added (newest)',
    sortAddedOld: 'Date added (oldest)',
    sortMasteryHigh: 'Mastery (high→low)',
    sortMasteryLow: 'Mastery (low→high)',
    sortErrorHigh: 'Error risk (high→low)',
    sortErrorLow: 'Error risk (low→high)',
    sortManualHigh: 'Manual unfamiliarity (high→low)',
    sortLastReviewed: 'Last reviewed',
    sortAlpha: 'Alphabetical',
    noMatch: 'No matching words.',
    clearFilters: 'Clear filters',
    loadMore: 'Load more',
    search: 'Search word or meaning',
    all: 'All',
    learning: 'Learning',
    familiar: 'Familiar',
    masteredFilter: 'Mastered',
    stubbornFilter: 'Stubborn',
    autoFilter: 'Auto',
    parkedFilter: 'Auto box',
    reviewTitle: 'Review',
    reviewHint: 'Pick a scope; a wrong answer is asked once more in the round, then tomorrow.',
    reviewDue: 'Due today',
    reviewMastered: 'Re-check mastered',
    reviewStubborn: 'Stubborn words',
    reviewIntro: 'Pick a scope. A wrong answer is asked once more in the same round, then tomorrow.',
    reviewStart: 'Start',
    reviewLoading: 'Preparing questions…',
    reviewPackLoadError: 'The exam pack did not load fully. Retry in Settings or check the Host connection.',
    reviewEmpty: 'Nothing in this scope yet.',
    reviewEn2cn: 'English → Chinese',
    reviewCn2en: 'Chinese → English',
    reviewProductionHint: 'First letter and length hint',
    reviewSubmit: 'Submit',
    reviewCorrect: 'First correct',
    reviewWrong: 'First wrong',
    reviewTryAgain: 'Ask again this round',
    reviewNext: 'Next',
    reviewDone: 'Round complete',
    reviewAccuracy: 'Accuracy',
    reviewExit: 'Exit review',
    reviewAnswer: 'Answer',
    reviewRetryNote: 'Remember this answer; it will be asked once more.',
    reviewBack: 'Back to Today',
    back: 'Back to Today',
    settingsPacks: 'Exam packs',
    settingsDaily: 'Daily volume',
    settingsAuto: 'Auto-capture',
    settingsBadge: 'Pending dot',
    settingsData: 'Data',
    settingsDiagnostics: 'Diagnostics',
    settingsAbout: 'About',
    dailyPreset: 'Daily preset',
    srsCap: 'Review interval cap (days)',
    srsHint: 'Long-term default is 60 days; use 14 for an exam sprint.',
    saveSrs: 'Save interval cap',
    saveDaily: 'Save daily volume',
    saveAuto: 'Save auto-capture',
    importResult: 'Import result',
    noNotes: 'No notes yet.',
    confirmClear: 'Clear all ungraded auto-collected words?',
    confirmDeleteNote: 'Delete this note?',
    confirmDeleteExam: 'Delete this exam date?',
    packEnabled: 'Enabled',
    primary: 'Primary',
    setPrimary: 'Set primary',
    enable: 'Enable',
    disable: 'Disable',
    autoCaptureOn: 'Auto-capture: on',
    autoCaptureOff: 'Auto-capture: off',
    badgeOn: 'Pending dot: on',
    badgeOff: 'Pending dot: off',
    previewBadge: 'Preview dot for 60s',
    connected: 'Host connected',
    disconnected: 'Host not connected',
    revision: 'Revision',
    packCount: 'Packs',
    cacheOnly: 'Read-only cache',
    language: 'Language',
    aboutText: 'Packs come from ECDICT (MIT). v1.1.0 adds vocabulary profiling, contextual glosses, manual unfamiliarity and a known-word whitelist. UI text and data stay local.',
    saveFailed: 'Save failed',
    requiredPack: 'Keep at least one exam pack.',
    examPlaceholder: 'e.g. CET-4 written test',
    note: 'Note',
    addWord: 'Add word',
    addToBook: 'Add to wordbook',
    clearAutoCapture: 'Clear auto-capture',
    notes: 'Notes',
    emptyNotes: 'No notes yet.',
    wordsCount: 'words',
    coreCount: 'core',
  },
}

function makeT(lang) {
  const dict = DICTS[lang] ?? DICTS.zh
  return (key, vars) => {
    let text = dict[key] ?? DICTS.zh[key] ?? key
    if (vars) for (const [name, value] of Object.entries(vars)) text = text.replaceAll(`{${name}}`, String(value))
    return text
  }
}

const fallbackT = makeT('zh')

function dayKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function readJson(key, fallback) {
  try {
    if (typeof localStorage === 'undefined') return fallback
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  try {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage can be unavailable; the UI still works in memory */
  }
}

async function api(path, init) {
  const response = await fetch(`${ROUTE}${path}`, { cache: 'no-store', ...init })
  let data = null
  try { data = await response.json() } catch { /* non-JSON */ }
  if (!response.ok || data?.ok === false) {
    const message = data?.error?.message ?? data?.error ?? `HTTP ${response.status}`
    throw new Error(typeof message === 'string' ? message : JSON.stringify(message))
  }
  return data
}

let commandSeq = 0
function commandId() {
  try {
    if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  } catch { /* fall through */ }
  commandSeq += 1
  return `cwb-${Date.now()}-${commandSeq}`
}

async function sendCommand(type, payload) {
  return api('/command', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id: commandId(), type, payload }),
  })
}

class AppStore {
  constructor() {
    const cached = readJson(CACHE_KEY, null)
    this.snapshot = {
      state: cached?.state ?? null,
      summary: cached?.summary ?? null,
      packs: [],
      packData: {},
      packErrors: {},
      inbox: [],
      loading: !cached?.state,
      connected: false,
      error: '',
      lastRefresh: 0,
    }
    this.listeners = new Set()
    this.timer = null
    this.inflight = null
    this.lastCacheAt = 0
    this.started = false
    this.subscribe = (listener) => {
      this.listeners.add(listener)
      return () => this.listeners.delete(listener)
    }
    this.getSnapshot = () => this.snapshot
  }

  update(patch) {
    this.snapshot = { ...this.snapshot, ...patch }
    if ((this.snapshot.state || this.snapshot.summary) && Date.now() - this.lastCacheAt > 5000) {
      this.lastCacheAt = Date.now()
      writeJson(CACHE_KEY, { state: this.snapshot.state, summary: this.snapshot.summary, savedAt: Date.now() })
    }
    for (const listener of this.listeners) {
      try { listener() } catch { /* one bad listener must not stop others */ }
    }
  }

  async start() {
    if (this.started) return
    this.started = true
    this.timer = setInterval(() => { void this.refresh({ silent: true }) }, 60000)
    this.retryTimer = setInterval(() => {
      if (!this.snapshot.connected) void this.refresh({ silent: true })
    }, 5000)
    try {
      await this.refresh()
    } catch {
      /* keep retrying; the panel already has a read-only/error state */
    }
  }

  async refresh({ silent = false, force = false } = {}) {
    if (this.inflight) {
      if (!force) return this.inflight
      try { await this.inflight } catch { /* the forced attempt below decides */ }
    }
    const run = this.doRefresh({ silent })
    this.inflight = run
    try {
      return await run
    } finally {
      if (this.inflight === run) this.inflight = null
    }
  }

  async doRefresh({ silent = false } = {}) {
    try {
      const [stateRes, packsRes, inboxRes] = await Promise.all([
        api('/state'),
        api('/packs'),
        api('/inbox').catch(() => null),
      ])
      this.update({
        state: stateRes.state,
        summary: stateRes.summary ?? this.snapshot.summary,
        packs: packsRes.packs ?? [],
        inbox: inboxRes ? (inboxRes.items ?? []) : this.snapshot.inbox,
        connected: true,
        error: '',
        loading: false,
        lastRefresh: Date.now(),
      })
      if (stateRes.state?.settings?.onboardingDone) await this.loadEnabledPacks()
    } catch (error) {
      this.update({
        connected: false,
        error: error instanceof Error ? error.message : String(error),
        loading: false,
        lastRefresh: Date.now(),
      })
      if (!silent) throw error
    }
  }

  async loadPack(id) {
    if (this.snapshot.packData[id]) return this.snapshot.packData[id]
    try {
      const response = await api(`/packs/${encodeURIComponent(id)}`)
      const packData = { ...this.snapshot.packData, [id]: response.pack }
      const packErrors = { ...this.snapshot.packErrors }
      delete packErrors[id]
      this.update({ packData, packErrors })
      return response.pack
    } catch (error) {
      this.update({ packErrors: { ...this.snapshot.packErrors, [id]: error instanceof Error ? error.message : String(error) } })
      return null
    }
  }

  async loadEnabledPacks() {
    const enabled = this.snapshot.state?.settings?.packs?.enabled ?? []
    await Promise.all(enabled.map((id) => this.loadPack(id)))
  }

  async send(type, payload) {
    try {
      const result = await sendCommand(type, payload)
      await this.refresh({ silent: true, force: true })
      return result
    } catch (error) {
      this.update({ error: error instanceof Error ? error.message : String(error) })
      throw error
    }
  }

  dispose() {
    if (this.timer) clearInterval(this.timer)
    if (this.retryTimer) clearInterval(this.retryTimer)
    this.timer = null
    this.retryTimer = null
    this.listeners.clear()
  }
}

class BadgeStore {
  constructor(app) {
    this.app = app
    this.listeners = new Set()
    this.openedDay = readJson(BADGE_KEY, {})?.openedDay ?? ''
    this.forceUntil = 0
    this.timer = null
    this.previewTimer = null
    this.panelOpen = false
    this.cleanups = []
    this.snapshot = { on: false, reason: '' }
    this.subscribe = (listener) => {
      this.listeners.add(listener)
      return () => this.listeners.delete(listener)
    }
    this.getSnapshot = () => this.snapshot
    this.appUnsubscribe = app.subscribe(() => this.compute())
    this.compute()
  }

  set(next) {
    if (next.on === this.snapshot.on && next.reason === this.snapshot.reason) return
    this.snapshot = next
    for (const listener of this.listeners) {
      try { listener() } catch { /* ignore */ }
    }
  }

  compute() {
    const { state } = this.app.getSnapshot()
    const enabled = state?.settings?.enabled !== false && state?.settings?.badge?.enabled !== false
    const today = dayKey()
    const openedToday = this.openedDay === today
    let on = false
    let reason = ''
    if (Date.now() < this.forceUntil) {
      on = true
      reason = 'preview'
    } else if (enabled && !openedToday) {
      on = true
      reason = 'daily'
    }
    this.set({ on, reason })
  }

  markOpened() {
    this.openedDay = dayKey()
    writeJson(BADGE_KEY, { openedDay: this.openedDay })
    this.compute()
  }

  preview() {
    this.forceUntil = Date.now() + 60000
    this.compute()
    if (this.previewTimer) clearTimeout(this.previewTimer)
    this.previewTimer = setTimeout(() => {
      this.previewTimer = null
      this.compute()
    }, 61000)
    this.previewTimer?.unref?.()
  }

  start(layout) {
    this.compute()
    if (layout?.panelInfo?.subscribe) {
      try {
        const dispose = layout.panelInfo.subscribe(() => {
          const active = layout.panelInfo.getSnapshot?.().activePanelId
          this.panelOpen = active === PANEL_ID
          if (active === PANEL_ID) this.markOpened()
          else this.compute()
        })
        if (typeof dispose === 'function') this.cleanups.push(dispose)
        const active = layout.panelInfo.getSnapshot?.().activePanelId
        this.panelOpen = active === PANEL_ID
        if (active === PANEL_ID) this.markOpened()
      } catch { /* layout is optional */ }
    }
    this.timer = setInterval(() => this.compute(), 60000)
    if (typeof addEventListener === 'function') {
      const onFocus = () => this.compute()
      const onVisibility = () => this.compute()
      addEventListener('focus', onFocus)
      addEventListener('visibilitychange', onVisibility)
      this.cleanups.push(() => {
        if (typeof removeEventListener === 'function') {
          removeEventListener('focus', onFocus)
          removeEventListener('visibilitychange', onVisibility)
        }
      })
    }
    return () => {
      if (this.timer) clearInterval(this.timer)
      if (this.previewTimer) clearTimeout(this.previewTimer)
      this.timer = null
      this.previewTimer = null
      for (const cleanup of this.cleanups) {
        try { cleanup() } catch { /* ignore */ }
      }
      this.cleanups = []
      this.appUnsubscribe?.()
      this.listeners.clear()
    }
  }
}

let app = null
let badge = null

const EMPTY_SUBSCRIBE = () => () => {}
const EMPTY_GET = () => null

function useApp() {
  return useSyncExternalStore(app?.subscribe ?? EMPTY_SUBSCRIBE, app?.getSnapshot ?? EMPTY_GET)
}

function useBadge() {
  return useSyncExternalStore(badge?.subscribe ?? EMPTY_SUBSCRIBE, badge?.getSnapshot ?? EMPTY_GET) ?? { on: false, reason: '' }
}

const STYLES = `
:root{--cwb-heat-hot:#b42318;--cwb-heat-warm:#b9430c;--cwb-heat-watch:#8a5d00;--cwb-heat-collected:#0f766e;--cwb-heat-stable:#1d4ed8;--cwb-heat-mastered:#137333;--cwb-heat-new:#5f6b7a}
@supports (color:light-dark(#000,#fff)){:root{--cwb-heat-hot:light-dark(#b42318,#ff7b72);--cwb-heat-warm:light-dark(#b9430c,#ffa657);--cwb-heat-watch:light-dark(#8a5d00,#d4a72c);--cwb-heat-collected:light-dark(#0f766e,#2bb3a3);--cwb-heat-stable:light-dark(#1d4ed8,#79c0ff);--cwb-heat-mastered:light-dark(#137333,#6bc46d);--cwb-heat-new:light-dark(#5f6b7a,#9aa4b2)}}
.cwb-page{height:100%;overflow-y:auto;box-sizing:border-box;padding:28px clamp(20px,4vw,48px) 48px;color:var(--dsw-alias-label-primary,#1f2328);background:var(--dsw-alias-bg-base,transparent);font-size:13px;line-height:1.55}
.cwb-shell{width:100%;max-width:960px;margin:0 auto}
.cwb-header{display:flex;flex-direction:column;gap:10px;margin-bottom:22px}
.cwb-titleRow{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
.cwb-title{margin:0;font-size:20px;font-weight:650;letter-spacing:.01em}
.cwb-subtitle{margin:0;color:var(--dsw-alias-label-caption,#6b7280);font-size:13px}
.cwb-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
.cwb-chip{display:flex;align-items:baseline;gap:6px;padding:4px 9px;border:1px solid var(--dsw-alias-border-l3,#e5e7eb);border-radius:999px;background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-secondary,#4b5563);white-space:nowrap}
.cwb-chip b{font-size:13px;color:var(--dsw-alias-label-primary,#111827)}
.cwb-tabs{display:flex;gap:4px;border-bottom:1px solid var(--dsw-alias-border-l3,#e5e7eb);margin-bottom:18px}
.cwb-tab{appearance:none;border:0;background:transparent;color:var(--dsw-alias-label-secondary,#4b5563);padding:8px 12px;border-radius:8px 8px 0 0;cursor:pointer;font:inherit}
.cwb-tab:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.cwb-tab[data-active="true"]{color:var(--dsw-alias-label-primary,#111827);font-weight:600;box-shadow:inset 0 -2px 0 var(--dsw-alias-brand-primary,#2f6fed)}
.cwb-body{display:flex;flex-direction:column;gap:16px}
.cwb-card{border:1px solid var(--dsw-alias-border-l3,#e5e7eb);border-radius:12px;background:var(--dsw-alias-bg-layer-1,transparent);padding:16px}
.cwb-card h3{margin:0 0 6px;font-size:14px;font-weight:600}
.cwb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px}
.cwb-stat{padding:12px;border:1px solid var(--dsw-alias-border-l3,#e5e7eb);border-radius:10px;background:var(--dsw-alias-bg-layer-2,transparent)}
.cwb-statValue{font-size:22px;font-weight:650;line-height:1.2}
.cwb-statLabel{font-size:12px;color:var(--dsw-alias-label-caption,#6b7280);margin-top:2px}
.cwb-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--dsw-alias-border-l4,#f0f0f0)}
.cwb-row:last-child{border-bottom:0}
.cwb-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.cwb-btn{appearance:none;border:1px solid var(--dsw-alias-border-l3,#d1d5db);background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-primary,#111827);border-radius:8px;padding:7px 12px;font:inherit;cursor:pointer}
.cwb-btn:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.04))}
.cwb-btn:disabled{opacity:.55;cursor:not-allowed}
.cwb-btnPrimary{border-color:transparent;background:var(--dsw-alias-button-primary-fill,#2f6fed);color:var(--dsw-alias-label-primary-foreground,#fff)}
.cwb-btnPrimary:hover{background:var(--dsw-alias-button-primary-hover,#1f4fc4)}
.cwb-btnGhost{border-color:transparent;background:transparent}
.cwb-btnDanger{color:var(--dsw-alias-state-error-primary,#b91c1c)}
.cwb-input,.cwb-select{border:1px solid var(--dsw-alias-border-l3,#d1d5db);border-radius:8px;background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-primary,#111827);padding:7px 9px;font:inherit;min-width:0}
.cwb-input:focus,.cwb-select:focus{outline:2px solid var(--dsw-alias-brand-primary,#2f6fed);outline-offset:1px}
.cwb-field{display:flex;flex-direction:column;gap:4px;margin:8px 0}
.cwb-label{font-size:12px;color:var(--dsw-alias-label-caption,#6b7280)}
.cwb-hint{color:var(--dsw-alias-label-caption,#6b7280);font-size:12px}
.cwb-error{color:var(--dsw-alias-state-error-primary,#b91c1c);font-size:12px;white-space:pre-wrap}
.cwb-packGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin:10px 0}
.cwb-pack{border:1px solid var(--dsw-alias-border-l3,#e5e7eb);border-radius:10px;padding:12px;cursor:pointer;background:var(--dsw-alias-bg-layer-1,transparent)}
.cwb-pack[data-selected="true"]{border-color:var(--dsw-alias-brand-primary,#2f6fed);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary,#2f6fed) inset}
.cwb-packName{font-weight:600}
.cwb-packMeta{font-size:12px;color:var(--dsw-alias-label-caption,#6b7280);margin-top:4px}
.cwb-segmented{display:flex;flex-wrap:wrap;gap:6px}
.cwb-segmented .cwb-btn[data-active="true"]{border-color:var(--dsw-alias-brand-primary,#2f6fed);color:var(--dsw-alias-brand-primary,#2f6fed);background:var(--dsw-alias-interactive-bg-active,rgba(47,111,237,.08))}
.cwb-wordRow{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid var(--dsw-alias-border-l4,#f0f0f0)}
.cwb-clickable{cursor:pointer}
.cwb-clickable:hover{background:var(--dsw-alias-interactive-bg-hover,rgba(0,0,0,.03))}
.cwb-detail{padding:12px 0 16px;border-bottom:1px solid var(--dsw-alias-border-l3,#e5e7eb)}
.cwb-detailWord{font-size:18px;font-weight:650;line-height:1.3}
.cwb-context{margin-top:8px;padding:8px 10px;border-left:3px solid var(--dsw-alias-brand-primary,#2f6fed);background:var(--dsw-alias-bg-layer-2,transparent);color:var(--dsw-alias-label-secondary,#4b5563);border-radius:4px}
.cwb-dot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--dsw-alias-label-tertiary,#9ca3af)}
.cwb-word{font-weight:600;min-width:120px}
.cwb-phonetic{color:var(--dsw-alias-label-caption,#6b7280);font-size:12px;min-width:100px}
.cwb-meaning{color:var(--dsw-alias-label-secondary,#4b5563);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cwb-tag{font-size:11px;padding:1px 6px;border-radius:999px;border:1px solid var(--dsw-alias-border-l3,#e5e7eb);color:var(--dsw-alias-label-caption,#6b7280)}
.cwb-empty{padding:24px;text-align:center;color:var(--dsw-alias-label-caption,#6b7280)}
.cwb-check{display:flex;align-items:flex-start;gap:8px;margin:8px 0}
.cwb-check input{margin-top:3px}
.cwb-split{display:flex;flex-wrap:wrap;gap:18px}
.cwb-split>div{flex:1 1 220px;min-width:0}
.cwb-headerTools{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end}
.cwb-examSwitch{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.cwb-examSwitch .cwb-label{margin-right:4px}
.cwb-examSwitch .cwb-btn[data-active="true"]{border-color:var(--dsw-alias-brand-primary,#2f6fed);color:var(--dsw-alias-brand-primary,#2f6fed);background:var(--dsw-alias-interactive-bg-active,rgba(47,111,237,.08))}
.cwb-switch{display:inline-flex;align-items:center;gap:7px;cursor:pointer;user-select:none;border-radius:999px}
.cwb-switch[data-disabled="true"]{opacity:.55;cursor:not-allowed}
.cwb-switch input{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.cwb-switchTrack{position:relative;flex:none;width:34px;height:18px;border-radius:999px;background:#6b7280;box-shadow:inset 0 0 0 1px rgba(0,0,0,.38),inset 0 1px 3px rgba(0,0,0,.32);transition:background-color 160ms linear,box-shadow 160ms linear}
.cwb-switchTrack::after{content:'';position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:linear-gradient(180deg,#fff 0%,#eef1f5 100%);outline:1px solid rgba(0,0,0,.18);outline-offset:-.5px;box-shadow:0 0 0 1.5px rgba(0,0,0,.3),0 1px 3px rgba(0,0,0,.4),0 4px 9px rgba(0,0,0,.28);transition:transform 180ms cubic-bezier(.2,0,0,1),box-shadow 180ms ease}
.cwb-switch input:checked + .cwb-switchTrack{background:#4176e6;box-shadow:inset 0 0 0 1px rgba(0,0,0,.28),inset 0 1px 2px rgba(0,0,0,.2)}
.cwb-switch input:checked + .cwb-switchTrack::after{transform:translateX(16px);box-shadow:0 0 0 1.5px rgba(0,0,0,.34),0 1px 3px rgba(0,0,0,.44),0 4px 9px rgba(0,0,0,.32)}
.cwb-switch:active .cwb-switchTrack::after{transform:scale(.92);box-shadow:0 0 0 1.5px rgba(0,0,0,.32),0 1px 2px rgba(0,0,0,.36),0 2px 5px rgba(0,0,0,.24)}
.cwb-switch input:checked:active + .cwb-switchTrack::after{transform:translateX(16px) scale(.92)}
.cwb-switch:hover .cwb-switchTrack{filter:brightness(1.06)}
.cwb-switch:hover .cwb-switchTrack::after{box-shadow:0 0 0 1.5px rgba(0,0,0,.34),0 1px 3px rgba(0,0,0,.44),0 4px 10px rgba(0,0,0,.32)}
.cwb-switch input:focus-visible + .cwb-switchTrack{outline:2px solid #4176e6;outline-offset:2px}
.cwb-switchLabel{font-size:12px;color:var(--dsw-alias-label-secondary,#4b5563)}
.cwb-headerVeil{display:inline-flex;align-items:center;gap:8px;min-width:0;max-width:min(560px,48vw)}
.cwb-headerVeil .cwb-switch{flex:none;gap:5px}
.cwb-headerVeil .cwb-switchLabel{font-size:11px;white-space:nowrap;color:var(--dsw-alias-label-secondary,#4b5563)}
.cwb-headerMeta{min-width:0;max-width:420px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary,#4b5563);font-size:11px;line-height:18px}
.cwb-switchRow{display:flex;align-items:center;justify-content:space-between;gap:16px}
.cwb-heatLegend{display:flex;flex-wrap:wrap;gap:10px;margin:9px 0 2px;color:var(--dsw-alias-label-secondary,#4b5563);font-size:11px}
.cwb-heatLegendItem{display:inline-flex;align-items:center;gap:4px}
.cwb-heatDot{width:7px;height:7px;border-radius:50%;flex:none}
.cwb-saved{color:var(--dsw-alias-state-success-primary,#2e7d32);margin:0 0 8px}
.cwb-reviewPrompt{margin:22px 0 8px;font-size:26px;font-weight:650;line-height:1.25;word-break:break-word}
.cwb-reviewHint{margin:8px 0 14px;color:var(--dsw-alias-label-caption,#6b7280);font-size:12px}
.cwb-reviewOptions{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;margin-top:12px}
.cwb-option{text-align:left;padding:12px 14px;min-height:44px}
.cwb-reviewInput{display:flex;gap:8px;align-items:center;margin-top:12px}
.cwb-reviewInput .cwb-input{flex:1;min-height:38px}
.cwb-list{display:flex;flex-direction:column}
.cwb-panelIcon{display:inline-flex;align-items:center;justify-content:center;width:100%;height:100%}
.cwb-panelDot{position:absolute;top:2px;right:2px;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-state-error-primary,#e5484d);z-index:2;pointer-events:none}
.cwb-note{width:100%;min-height:70px;resize:vertical}
.cwb-enword{position:relative;display:inline;cursor:pointer;border-bottom:1px dotted currentColor;border-radius:2px;padding:0 1px;text-decoration:none;outline:none}
.cwb-enword[data-cwb-heat="new"]{color:var(--cwb-heat-new);font-weight:400}
.cwb-enword[data-cwb-heat="hot"]{color:var(--cwb-heat-hot);font-weight:600}
.cwb-enword[data-cwb-heat="warm"]{color:var(--cwb-heat-warm);font-weight:600}
.cwb-enword[data-cwb-heat="watch"]{color:var(--cwb-heat-watch);font-weight:500}
.cwb-enword[data-cwb-heat="collected"]{color:var(--cwb-heat-collected);font-weight:500}
.cwb-enword[data-cwb-heat="mastered"]{color:var(--cwb-heat-mastered);font-weight:500}
.cwb-enword[data-cwb-heat="stable"]{color:var(--cwb-heat-stable);font-weight:500}
.cwb-enword:focus-visible{outline:2px solid var(--dsw-alias-brand-primary,#2f6fed);outline-offset:1px}
.cwb-wordTip{position:fixed;z-index:1000;display:flex;flex-direction:column;gap:3px;min-width:174px;max-width:280px;padding:8px 10px;border:.5px solid color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 22%,transparent);border-radius:8px;background:var(--dsw-alias-tooltip-bg,#1f2937);color:var(--dsw-alias-tooltip-label,#f9fafb);box-shadow:0 8px 24px rgba(0,0,0,.26);font:400 12px/1.4 var(--dsw-font-sans,system-ui,sans-serif);text-align:left;pointer-events:none}
.cwb-wordTip[hidden]{display:none}
.cwb-tipHead{display:flex;align-items:baseline;gap:6px;min-width:0}
.cwb-tipCn{font-size:15px;font-weight:700;line-height:1.25;color:var(--dsw-alias-tooltip-label,#fff)}
.cwb-tipPos{flex:none;padding:1px 5px;border-radius:999px;background:var(--dsw-alias-tooltip-key-bg,rgba(255,255,255,.18));color:var(--dsw-alias-tooltip-label,#fff);font-size:10px;line-height:16px}
.cwb-tipPhonetic{color:color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 72%,transparent);font-size:11px;font-family:var(--dsw-font-mono,Consolas,monospace)}
.cwb-tipWord{color:color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 88%,transparent);font-size:12px}
.cwb-gloss{display:inline-block;margin-left:3px;padding:0 3px;border-radius:3px;background:color-mix(in srgb,currentColor 9%,transparent);color:color-mix(in srgb,currentColor 90%,transparent);font-size:.9em;font-weight:600;letter-spacing:.01em;line-height:1.25}
.cwb-tipActions{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:4px}
.cwb-tipButton{border:1px solid color-mix(in srgb,var(--dsw-alias-tooltip-label,#fff) 28%,transparent);border-radius:6px;background:color-mix(in srgb,var(--dsw-alias-tooltip-label,#fff) 12%,transparent);color:inherit;cursor:pointer;font:inherit;font-size:11px;line-height:1.4;padding:2px 7px}
.cwb-tipButton:hover{background:color-mix(in srgb,var(--dsw-alias-tooltip-label,#fff) 22%,transparent)}
.cwb-tipHint{color:color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 64%,transparent);font-size:10px}
.cwb-wordTip{pointer-events:auto}
.cwb-wordMenu{position:fixed;z-index:1001;display:flex;flex-direction:column;gap:2px;min-width:190px;max-width:280px;padding:5px;border:.5px solid color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 24%,transparent);border-radius:9px;background:var(--dsw-alias-tooltip-bg,#1f2937);color:var(--dsw-alias-tooltip-label,#f9fafb);box-shadow:0 8px 24px rgba(0,0,0,.28);font:400 12px/1.4 var(--dsw-font-sans,system-ui,sans-serif)}
.cwb-wordMenu[hidden]{display:none}
.cwb-wordMenuItem{display:block;width:100%;padding:5px 8px;border:0;border-radius:6px;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}
.cwb-wordMenuItem:hover,.cwb-wordMenuItem:focus-visible{background:color-mix(in srgb,var(--dsw-alias-tooltip-label,#fff) 16%,transparent);outline:none}
.cwb-wordMenuItem:disabled{opacity:.45;cursor:default}
.cwb-wordMenuHint{padding:2px 8px 3px;color:color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 58%,transparent);font-size:10px}
.cwb-vocabCurrent{display:flex;align-items:baseline;gap:4px;flex-wrap:wrap;margin:6px 0}
.cwb-vocabTest{margin-top:10px;padding-top:10px;border-top:1px solid color-mix(in srgb,currentColor 14%,transparent)}
.cwb-vocabPrompt{font-size:22px;font-weight:650;letter-spacing:.01em;margin:10px 0 2px}
.cwb-vocabOptions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}
.cwb-vocabOptions .cwb-option{justify-content:flex-start;text-align:left}
.cwb-result{margin-top:8px}
.cwb-tipAction{margin-top:2px;padding-top:5px;border-top:.5px solid color-mix(in srgb,var(--dsw-alias-tooltip-label,#f9fafb) 20%,transparent);color:var(--dsw-alias-tooltip-label,#f9fafb);font-size:11px;opacity:.9}
@media (max-width:760px){.cwb-headerMeta{max-width:180px;font-size:10px}.cwb-heatLegend{gap:7px}}
@media (max-width:560px){.cwb-headerMeta{max-width:120px}}
@media (prefers-reduced-motion:reduce){.cwb-switchTrack,.cwb-switchTrack::after{transition:none}.cwb-switch:active .cwb-switchTrack::after{transform:none}.cwb-switch input:checked:active + .cwb-switchTrack::after{transform:translateX(16px)}}
@media (max-width:640px){.cwb-page{padding:20px 16px 40px}.cwb-word{min-width:88px}.cwb-phonetic{display:none}}
/* Unified visual system: one surface, one rhythm, one control language. */
.cwb-page{
  --cwb-ink:var(--dsw-alias-label-primary,#1f2328);
  --cwb-ink-2:var(--dsw-alias-label-secondary,#4b5563);
  --cwb-muted:var(--dsw-alias-label-caption,#6b7280);
  --cwb-line:color-mix(in srgb,var(--cwb-ink) 12%,transparent);
  --cwb-line-strong:color-mix(in srgb,var(--cwb-ink) 19%,transparent);
  --cwb-surface:var(--dsw-alias-bg-layer-1,color-mix(in srgb,var(--dsw-alias-bg-base,#fff) 90%,transparent));
  --cwb-surface-2:var(--dsw-alias-bg-layer-2,color-mix(in srgb,var(--cwb-ink) 4%,transparent));
  --cwb-surface-3:color-mix(in srgb,var(--cwb-ink) 7%,transparent);
  --cwb-accent:var(--dsw-alias-brand-primary,#2f6fed);
  --cwb-accent-soft:color-mix(in srgb,var(--cwb-accent) 12%,transparent);
  --cwb-accent-ink:var(--dsw-alias-label-primary-foreground,#fff);
  --cwb-danger:var(--dsw-alias-state-error-primary,#b42318);
  --cwb-radius-xl:20px;
  --cwb-radius-lg:16px;
  --cwb-radius:12px;
  --cwb-radius-sm:9px;
  --cwb-shadow:0 1px 2px color-mix(in srgb,var(--cwb-ink) 8%,transparent),0 8px 24px color-mix(in srgb,var(--cwb-ink) 5%,transparent);
  padding:24px clamp(18px,3.4vw,40px) 48px;
  color:var(--cwb-ink);
  background:
    radial-gradient(90% 52% at 8% -18%,color-mix(in srgb,var(--cwb-accent) 10%,transparent),transparent 68%),
    radial-gradient(70% 38% at 100% 0%,color-mix(in srgb,var(--cwb-accent) 6%,transparent),transparent 72%),
    var(--dsw-alias-bg-base,transparent);
}
.cwb-shell{max-width:1040px;display:flex;flex-direction:column;gap:16px}
.cwb-header{padding:20px 22px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius-xl);background:linear-gradient(135deg,color-mix(in srgb,var(--cwb-surface) 94%,transparent),color-mix(in srgb,var(--cwb-accent) 4%,var(--cwb-surface)));box-shadow:var(--cwb-shadow);margin-bottom:0;gap:14px}
.cwb-brand{display:flex;align-items:center;gap:13px;min-width:0}
.cwb-brandMark{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:14px;background:linear-gradient(145deg,var(--cwb-accent),color-mix(in srgb,var(--cwb-accent) 68%,#111827));color:var(--cwb-accent-ink);font-size:20px;font-weight:750;line-height:1;letter-spacing:.04em;box-shadow:0 5px 14px color-mix(in srgb,var(--cwb-accent) 26%,transparent)}
.cwb-brandText{min-width:0;display:flex;flex-direction:column;gap:3px}
.cwb-title{margin:0;font-size:23px;line-height:1.2;font-weight:700;letter-spacing:-.015em;color:var(--cwb-ink);text-wrap:balance}
.cwb-subtitle{margin:0;font-size:12.5px;line-height:1.5;color:var(--cwb-muted);max-width:62ch;text-wrap:pretty}
.cwb-chips{gap:6px;margin-top:8px}
.cwb-chip{padding:5px 10px;border:1px solid var(--cwb-line);border-radius:999px;background:var(--cwb-surface-2);color:var(--cwb-muted);font-size:11.5px;line-height:1.2}
.cwb-chip b{font-size:12.5px;font-weight:700;color:var(--cwb-ink);font-variant-numeric:tabular-nums;margin-left:2px}
.cwb-pack{text-align:left}
.cwb-list{display:flex;flex-direction:column}
.cwb-header .cwb-chip{margin-top:0}
.cwb-header .cwb-chips{margin-top:2px}
.cwb-brandMark{user-select:none}
.cwb-page ::selection{background:color-mix(in srgb,var(--cwb-accent) 24%,transparent)}
.cwb-wordTip,.cwb-wordMenu{backdrop-filter:blur(10px)}
.cwb-titleRow{align-items:center;gap:18px}

.cwb-headerTools{gap:8px;flex-wrap:wrap;justify-content:flex-end}
.cwb-status{display:inline-flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid var(--cwb-line);border-radius:999px;background:var(--cwb-surface-2);color:var(--cwb-muted);font-size:11.5px;white-space:nowrap}
.cwb-statusDot{width:6px;height:6px;border-radius:50%;background:var(--cwb-muted);box-shadow:0 0 0 2px color-mix(in srgb,var(--cwb-muted) 16%,transparent)}
.cwb-status[data-on="true"]{color:var(--cwb-heat-mastered)}
.cwb-status[data-on="true"] .cwb-statusDot{background:var(--cwb-heat-mastered);box-shadow:0 0 0 2px color-mix(in srgb,var(--cwb-heat-mastered) 18%,transparent)}
.cwb-warnChip{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border:1px solid color-mix(in srgb,var(--cwb-danger) 32%,transparent);border-radius:999px;background:color-mix(in srgb,var(--cwb-danger) 9%,transparent);color:var(--cwb-danger);font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;white-space:nowrap}
.cwb-warnChip:hover{background:color-mix(in srgb,var(--cwb-danger) 14%,transparent)}
.cwb-warnDot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--cwb-danger);box-shadow:0 0 0 3px color-mix(in srgb,var(--cwb-danger) 13%,transparent)}
.cwb-warnLine{display:flex;align-items:flex-start;gap:7px;margin-top:9px;padding:9px 10px;border:1px solid color-mix(in srgb,var(--cwb-danger) 22%,transparent);border-radius:9px;background:color-mix(in srgb,var(--cwb-danger) 7%,transparent);color:var(--cwb-danger);font-size:11.5px;line-height:1.5}
.cwb-highlight{animation:cwb-highlight 1.8s cubic-bezier(.2,0,0,1)}
@keyframes cwb-highlight{0%,100%{border-color:var(--cwb-line);box-shadow:0 1px 2px color-mix(in srgb,var(--cwb-ink) 5%,transparent)}25%{border-color:var(--cwb-danger);box-shadow:0 0 0 4px color-mix(in srgb,var(--cwb-danger) 14%,transparent)}}
.cwb-examSwitch{gap:5px;flex-wrap:nowrap;overflow-x:auto;padding:5px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius);background:var(--cwb-surface-2);scrollbar-width:thin}
.cwb-examSwitch .cwb-label{flex:none;padding:0 4px;font-size:11px;text-transform:uppercase;letter-spacing:.05em}
.cwb-examSwitch .cwb-btn{flex:none;height:27px;padding:0 10px;border-color:transparent;background:transparent;box-shadow:none;color:var(--cwb-ink-2);font-size:12px}
.cwb-examSwitch .cwb-btn[data-active="true"]{background:var(--cwb-accent);color:var(--cwb-accent-ink);box-shadow:0 1px 3px color-mix(in srgb,var(--cwb-accent) 24%,transparent)}
.cwb-tabs{display:inline-flex;align-self:flex-start;gap:3px;padding:4px;border:1px solid var(--cwb-line);border-radius:13px;background:var(--cwb-surface);box-shadow:0 1px 2px color-mix(in srgb,var(--cwb-ink) 5%,transparent);margin-bottom:0;border-bottom:1px solid var(--cwb-line)}
.cwb-tab{appearance:none;border:0;background:transparent;color:var(--cwb-muted);padding:7px 17px;border-radius:9px;cursor:pointer;font:inherit;font-size:12.5px;font-weight:550;line-height:1.3;transition:background-color 140ms ease,color 140ms ease}
.cwb-tab:hover{background:var(--cwb-surface-2);color:var(--cwb-ink)}
.cwb-tab[data-active="true"]{background:var(--cwb-accent);color:var(--cwb-accent-ink);font-weight:650;box-shadow:0 2px 7px color-mix(in srgb,var(--cwb-accent) 24%,transparent);box-shadow:0 2px 7px color-mix(in srgb,var(--cwb-accent) 24%,transparent)}
.cwb-body{gap:14px}
.cwb-card{padding:20px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius-lg);background:var(--cwb-surface);box-shadow:0 1px 2px color-mix(in srgb,var(--cwb-ink) 5%,transparent)}
.cwb-card h3{display:flex;align-items:center;gap:7px;margin:0 0 10px;font-size:14px;font-weight:650;letter-spacing:-.005em;color:var(--cwb-ink);text-wrap:balance}
.cwb-card h3::before{content:'';width:3px;height:14px;border-radius:99px;background:var(--cwb-accent);opacity:.8}
.cwb-subcard{margin-top:14px;padding:14px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius);background:var(--cwb-surface-2)}
.cwb-vocabStandalone{margin-top:0}
.cwb-grid{gap:10px}
.cwb-stat{padding:13px 14px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius);background:linear-gradient(160deg,var(--cwb-surface-2),color-mix(in srgb,var(--cwb-surface) 92%,transparent))}
.cwb-statValue{font-size:24px;font-weight:700;letter-spacing:-.02em;color:var(--cwb-ink);font-variant-numeric:tabular-nums}
.cwb-statLabel{margin-top:3px;font-size:11.5px;color:var(--cwb-muted)}
.cwb-row{gap:12px;padding:11px 0;border-color:var(--cwb-line)}
.cwb-actions{gap:7px;margin-top:12px;align-items:center}
.cwb-btn{height:31px;padding:0 12px;border:1px solid var(--cwb-line-strong);border-radius:var(--cwb-radius-sm);background:var(--cwb-surface);color:var(--cwb-ink);font:inherit;font-size:12.5px;font-weight:550;line-height:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;box-shadow:0 1px 1px color-mix(in srgb,var(--cwb-ink) 4%,transparent);transition:background-color 140ms ease,border-color 140ms ease,color 140ms ease,transform 120ms ease}
.cwb-btn:hover{background:var(--cwb-surface-2);border-color:var(--cwb-line-strong)}
.cwb-btn:active{transform:translateY(1px)}
.cwb-btn:focus-visible,.cwb-tab:focus-visible,.cwb-input:focus-visible,.cwb-tipButton:focus-visible{outline:2px solid var(--cwb-accent);outline-offset:2px}
.cwb-btn:disabled{opacity:.48;cursor:not-allowed;transform:none}
.cwb-btnPrimary{border-color:transparent;background:var(--cwb-accent);color:var(--cwb-accent-ink);box-shadow:0 2px 7px color-mix(in srgb,var(--cwb-accent) 22%,transparent)}
.cwb-btnPrimary:hover{background:color-mix(in srgb,var(--cwb-accent) 88%,#000);border-color:transparent}
.cwb-btnGhost{border-color:transparent;background:transparent;box-shadow:none}
.cwb-btnDanger{border-color:color-mix(in srgb,var(--cwb-danger) 22%,transparent);background:color-mix(in srgb,var(--cwb-danger) 8%,transparent);color:var(--cwb-danger);box-shadow:none}
.cwb-btnDanger:hover{background:color-mix(in srgb,var(--cwb-danger) 13%,transparent)}
.cwb-input,.cwb-select{height:33px;padding:0 10px;border:1px solid var(--cwb-line-strong);border-radius:var(--cwb-radius-sm);background:var(--cwb-surface);color:var(--cwb-ink);font:inherit;font-size:12.5px;line-height:1;box-shadow:inset 0 1px 1px color-mix(in srgb,var(--cwb-ink) 3%,transparent);transition:border-color 140ms ease,box-shadow 140ms ease}
textarea.cwb-input{height:auto;padding:8px 10px;line-height:1.5;resize:vertical}
select.cwb-input{appearance:auto;padding-right:8px;cursor:pointer}
.cwb-input::placeholder{color:var(--cwb-muted)}
.cwb-input:hover,.cwb-select:hover{border-color:color-mix(in srgb,var(--cwb-ink) 28%,transparent)}
.cwb-input:focus,.cwb-select:focus{border-color:var(--cwb-accent);box-shadow:0 0 0 3px var(--cwb-accent-soft);outline:none}
.cwb-field{gap:5px;margin:7px 0}
.cwb-label{font-size:11.5px;font-weight:550;color:var(--cwb-muted);letter-spacing:.01em}
.cwb-hint{color:var(--cwb-muted);font-size:12px;line-height:1.55}
.cwb-error{color:var(--cwb-danger);font-size:12px;white-space:pre-wrap;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--cwb-danger) 7%,transparent);border:1px solid color-mix(in srgb,var(--cwb-danger) 18%,transparent)}
.cwb-check{gap:9px;margin:9px 0;align-items:flex-start}
.cwb-check input{accent-color:var(--cwb-accent);width:15px;height:15px;margin-top:2px}
.cwb-switchRow{gap:16px;align-items:center;padding:2px 0}
.cwb-packGrid{gap:10px;margin:4px 0 2px}
.cwb-pack{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;gap:5px;min-width:0;padding:16px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius);background:var(--cwb-surface);text-align:left;line-height:1.4;transition:border-color 140ms ease,background-color 140ms ease,box-shadow 140ms ease,transform 120ms ease}
.cwb-pack:hover{background:var(--cwb-surface-2);border-color:var(--cwb-line-strong)}
.cwb-pack:active{transform:translateY(1px)}
.cwb-pack[data-selected="true"]{border-color:var(--cwb-accent);background:color-mix(in srgb,var(--cwb-accent) 7%,var(--cwb-surface));box-shadow:0 0 0 1px var(--cwb-accent) inset}
.cwb-packName{font-size:13.5px;font-weight:650;line-height:1.35;color:var(--cwb-ink);text-wrap:balance}
.cwb-packMeta{margin-top:0;color:var(--cwb-muted);font-size:11.5px;line-height:1.5;overflow-wrap:anywhere}
.cwb-segmented{gap:3px;padding:3px;border:1px solid var(--cwb-line);border-radius:11px;background:var(--cwb-surface-2);width:fit-content;max-width:100%}
.cwb-segmented .cwb-btn{height:27px;padding:0 9px;border:0;border-radius:8px;background:transparent;box-shadow:none;color:var(--cwb-muted);font-size:11.5px}
.cwb-segmented .cwb-btn:hover{background:color-mix(in srgb,var(--cwb-ink) 6%,transparent);color:var(--cwb-ink)}
.cwb-segmented .cwb-btn[data-active="true"]{background:var(--cwb-accent);color:var(--cwb-accent-ink);box-shadow:0 1px 3px color-mix(in srgb,var(--cwb-accent) 20%,transparent)}
.cwb-list{border:1px solid var(--cwb-line);border-radius:var(--cwb-radius);overflow:hidden;background:var(--cwb-surface)}
.cwb-list > .cwb-row{padding:14px 18px}
.cwb-list > .cwb-row:last-child{border-bottom:0}
.cwb-wordRow{gap:9px;padding:11px 12px;border-color:var(--cwb-line);transition:background-color 120ms ease}
.cwb-wordRow:last-child{border-bottom:0}
.cwb-clickable:hover{background:var(--cwb-surface-2)}
.cwb-dot{width:7px;height:7px;box-shadow:0 0 0 2px color-mix(in srgb,currentColor 10%,transparent)}
.cwb-word{min-width:104px;font-size:13px;font-weight:650}
.cwb-phonetic{min-width:88px;font-size:11.5px;color:var(--cwb-muted);font-family:var(--dsw-font-mono,ui-monospace,monospace)}
.cwb-meaning{font-size:12.5px;color:var(--cwb-ink-2);line-height:1.4}
.cwb-tag{font-size:10.5px;line-height:16px;padding:1px 7px;border:1px solid var(--cwb-line);border-radius:999px;background:var(--cwb-surface-2);color:var(--cwb-muted);white-space:nowrap}
.cwb-detail{margin:0 6px 10px;padding:14px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius);background:var(--cwb-surface-2)}
.cwb-detailWord{font-size:19px;font-weight:700;letter-spacing:-.01em}
.cwb-context{margin-top:8px;padding:9px 11px;border-left:2px solid var(--cwb-accent);border-radius:8px;background:var(--cwb-surface);color:var(--cwb-ink-2);font-size:12px;line-height:1.55}
.cwb-empty{padding:34px 20px;border:1px dashed var(--cwb-line-strong);border-radius:var(--cwb-radius);background:color-mix(in srgb,var(--cwb-surface) 78%,transparent);text-align:center;color:var(--cwb-muted);font-size:12.5px}
.cwb-heatLegend{gap:12px;padding:8px 2px 2px;flex-wrap:wrap;border-top:1px solid var(--cwb-line);margin-top:8px}
.cwb-heatLegendItem{display:inline-flex;align-items:center;gap:5px;color:var(--cwb-muted);font-size:10.5px}
.cwb-heatDot{width:6px;height:6px}
.cwb-split{gap:14px}
.cwb-vocabCurrent{padding:9px 11px;border:1px solid var(--cwb-line);border-radius:var(--cwb-radius-sm);background:var(--cwb-surface-2)}
.cwb-vocabPrompt{font-size:24px;font-weight:700;letter-spacing:-.015em;color:var(--cwb-ink)}
.cwb-vocabOptions .cwb-option{height:35px;justify-content:flex-start;text-align:left;font-size:12.5px}
.cwb-wordTip,.cwb-wordMenu{border-radius:12px;box-shadow:0 16px 44px rgba(0,0,0,.28),0 2px 7px rgba(0,0,0,.16)}
.cwb-wordMenuItem{padding:7px 9px;font-size:12.5px}
.cwb-tipButton{height:26px;padding:0 8px;border-radius:7px;font-weight:550}
.cwb-switchTrack{background:#6b7280}
.cwb-switch input:checked + .cwb-switchTrack{background:#4176e6;box-shadow:inset 0 0 0 1px rgba(0,0,0,.24),inset 0 1px 2px rgba(0,0,0,.18),0 0 0 2px color-mix(in srgb,#4176e6 18%,transparent)}
@media (max-width:760px){.cwb-header{padding:16px}.cwb-title{font-size:21px}.cwb-titleRow{flex-wrap:wrap}.cwb-headerTools{width:100%;justify-content:space-between}.cwb-titleRow{align-items:flex-start}.cwb-tabs{width:100%;overflow-x:auto}.cwb-tab{flex:1 0 auto}}
@media (max-width:640px){.cwb-page{padding:16px 14px 34px}.cwb-brandMark{width:36px;height:36px;border-radius:12px;font-size:18px}.cwb-title{font-size:20px}.cwb-card{padding:14px}.cwb-stat{padding:11px}.cwb-wordRow{gap:7px;padding:10px}.cwb-word{min-width:82px}.cwb-meaning{font-size:12px}.cwb-segmented{width:100%;overflow-x:auto;flex-wrap:nowrap}.cwb-actions .cwb-btn{flex:0 1 auto}}
@media (prefers-reduced-motion:reduce){.cwb-btn,.cwb-tab,.cwb-pack,.cwb-input,.cwb-select,.cwb-wordRow{transition:none}}
`

function injectStyles() {
  if (typeof document === 'undefined' || !document.head) return () => {}
  let element = document.getElementById('cwb-styles')
  if (!element) {
    element = document.createElement('style')
    element.id = 'cwb-styles'
    document.head.appendChild(element)
  }
  element.textContent = STYLES
  return () => {
    try { element?.remove?.() } catch { /* ignore */ }
  }
}

function PanelIcon({ size = 16 }) {
  const state = useBadge()
  return h('span', { className: 'cwb-panelIcon', style: { color: 'currentColor' } },
    h('svg', {
      width: size,
      height: size,
      viewBox: '0 0 24 24',
      fill: 'none',
      'aria-hidden': true,
      style: { display: 'block', color: 'currentColor' },
    },
    h('path', {
      d: 'M5 4.8c0-.99.8-1.8 1.8-1.8H18.2v17.4H6.8A1.8 1.8 0 0 1 5 18.6V4.8Z',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinejoin: 'round',
    }),
    h('path', { d: 'M8.2 7.2h6.6M8.2 10.2h6.6M8.2 13.2h4.4', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' })),
    state.on ? h('span', { className: 'cwb-panelDot', 'aria-hidden': true }) : null)
}

function BadgeChip({ t, snapshot }) {
  const { state } = snapshot
  const packs = state?.settings?.packs
  if (!packs) return null
  return h('div', { className: 'cwb-chips' },
    h('span', { className: 'cwb-chip' }, t('due'), h('b', null, snapshot.summary?.dueCount ?? 0)),
    h('span', { className: 'cwb-chip' }, t('newAuto'), h('b', null, snapshot.summary?.newAutoCount ?? 0)),
    h('span', { className: 'cwb-chip' }, t('mastered'), h('b', null, snapshot.summary?.masteredCount ?? 0)),
    h('span', { className: 'cwb-chip' }, t('stubborn'), h('b', null, snapshot.summary?.stubbornCount ?? 0)),
    h('span', { className: 'cwb-chip' }, t('words'), h('b', null, snapshot.summary?.wordCount ?? 0)))
}

function Switch({ checked, disabled, onChange, label, title, ariaLabel }) {
  return h('label', { className: 'cwb-switch', 'data-disabled': disabled ? 'true' : 'false', title },
    h('input', {
      type: 'checkbox',
      role: 'switch',
      'aria-label': ariaLabel,
      checked: Boolean(checked),
      disabled: Boolean(disabled),
      onChange: (event) => onChange?.(event.target.checked),
      onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); onChange?.(!checked) } },
    }),
    h('span', { className: 'cwb-switchTrack', 'aria-hidden': true }),
    label ? h('span', { className: 'cwb-switchLabel' }, label) : null)
}

function VocabularyCard({ t, snapshot, profile, onChange, packIds, embedded = false }) {
  const [mode, setMode] = useState('')
  const [items, setItems] = useState(null)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [manual, setManual] = useState(String(profile?.knownWords ?? 1000))

  const start = async (nextMode) => {
    setBusy(true)
    setError('')
    setResult(null)
    setMode(nextMode)
    try {
      const ids = packIds?.length ? packIds : (snapshot?.state?.settings?.packs?.enabled ?? [])
      await Promise.all(ids.map((id) => app.loadPack(id)))
      const built = buildVocabularyTest(app.getSnapshot().packData, ids, nextMode, Math.random, app.getSnapshot().state?.words ?? {})
      if (built.items.length === 0) throw new Error(t('vocabNoData'))
      setItems(built.items)
      setIndex(0)
      setAnswers([])
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setItems(null)
      setMode('')
    } finally {
      setBusy(false)
    }
  }

  const choose = (option) => {
    const next = [...answers, option.correct === true]
    if (index + 1 >= (items?.length ?? 0)) {
      const scored = scoreVocabularyTest(items, next)
      setResult({
        ...scored,
        source: mode === 'accurate' ? 'test-accurate' : 'test-simple',
        testedAt: dayKey(),
        testMode: mode,
      })
      setAnswers(next)
      return
    }
    setAnswers(next)
    setIndex(index + 1)
  }

  const apply = () => {
    if (!result) return
    onChange?.({
      knownWords: result.knownWords,
      knownRank: result.knownRank,
      source: result.source,
      confidence: result.confidence,
      testedAt: result.testedAt,
    })
    setResult(null)
    setItems(null)
    setMode('')
  }

  const saveManual = () => {
    const value = Math.max(0, Math.min(20000, Number(manual) || 0))
    onChange?.({ knownWords: value, knownRank: value, source: 'manual', confidence: 1, testedAt: dayKey() })
  }

  const current = result ?? profile ?? {}
  const confidence = Number(current.confidence ?? 0)
  const confidenceLabel = confidence >= 0.8 ? t('vocabHigh') : confidence >= 0.5 ? t('vocabMedium') : t('vocabLow')
  const item = items?.[index]
  return h('section', { className: embedded ? 'cwb-subcard' : 'cwb-card cwb-vocabStandalone' },
    h('h3', null, t('vocabTitle')),
    h('p', { className: 'cwb-hint' }, t('vocabHint')),
    h('div', { className: 'cwb-vocabCurrent' },
      h('strong', null, `${t('vocabCurrent')}: ${current.knownWords ?? 1000}`),
      h('span', { className: 'cwb-hint' }, ` · ${current.source === 'default' ? t('vocabDefault') : current.source} · ${t('vocabConfidence')} ${confidenceLabel}`)),
    !mode && !result ? h('div', { className: 'cwb-actions' },
      h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', disabled: busy, onClick: () => { void start('simple') } }, t('vocabQuick')),
      h('button', { className: 'cwb-btn', type: 'button', disabled: busy, onClick: () => { void start('accurate') } }, t('vocabAccurate'))) : null,
    !mode && !result ? h('div', { className: 'cwb-actions' },
      h('input', { className: 'cwb-input', type: 'number', min: 0, max: 20000, value: manual, placeholder: t('vocabManualPlaceholder'), onChange: (event) => setManual(event.target.value) }),
      h('button', { className: 'cwb-btn', type: 'button', disabled: busy, onClick: saveManual }, t('vocabApplyManual'))) : null,
    busy ? h('div', { className: 'cwb-hint' }, 'Loading…') : null,
    error ? h('div', { className: 'cwb-error' }, error) : null,
    result ? h('div', { className: 'cwb-result' },
      h('div', { className: 'cwb-hint' }, `${t('vocabCurrent')}: ${result.knownWords} · ${t('vocabKnownRank')}: ${result.knownRank} · ${t('vocabConfidence')} ${confidenceLabel}`),
      h('div', { className: 'cwb-actions' },
        h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', onClick: apply }, t('vocabUse')),
        h('button', { className: 'cwb-btn', type: 'button', onClick: () => { setResult(null); setItems(null); setMode('') } }, t('vocabRetest')))) : null,
    !result && item ? h('div', { className: 'cwb-vocabTest' },
      h('div', { className: 'cwb-hint' }, t('vocabProgress').replace('{n}', String(index + 1)).replace('{total}', String(items.length))),
      h('div', { className: 'cwb-vocabPrompt' }, item.question.prompt),
      h('div', { className: 'cwb-hint' }, item.question.sub || ''),
      h('div', { className: 'cwb-vocabOptions' }, (item.question.options ?? []).map((option) => h('button', {
        key: option.label,
        className: 'cwb-btn cwb-option',
        type: 'button',
        onClick: () => choose(option),
      }, option.label)))) : null,
    mode && !item && !result && !busy ? h('div', { className: 'cwb-hint' }, t('vocabNoData')) : null)
}

function BrandHeading({ title, subtitle }) {
  return h('div', { className: 'cwb-brand' },
    h('span', { className: 'cwb-brandMark', 'aria-hidden': 'true' }, '纱'),
    h('div', { className: 'cwb-brandText' },
      h('h1', { className: 'cwb-title' }, title),
      subtitle ? h('p', { className: 'cwb-subtitle' }, subtitle) : null))
}

function Onboarding({ t, snapshot }) {
  const packs = snapshot.packs
  const defaultPack = packs.find((pack) => pack.id === 'primary')
    ?? packs.find((pack) => pack.id === 'cet4')
    ?? packs[0]
  const [selected, setSelected] = useState(() => (defaultPack ? [defaultPack.id] : []))
  const [primary, setPrimary] = useState(() => defaultPack?.id ?? '')
  const [preset, setPreset] = useState('standard')
  const [reviewCap, setReviewCap] = useState(25)
  const [autoCap, setAutoCap] = useState(5)
  const [autoCapture, setAutoCapture] = useState(false)
  const [examName, setExamName] = useState('')
  const [examDate, setExamDate] = useState('')
  const [enabled, setEnabled] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [vocab, setVocab] = useState(() => snapshot.state?.settings?.veil?.vocab ?? {
    knownWords: 1000, knownRank: 1000, source: 'default', confidence: 0, testedAt: '',
  })

  useEffect(() => {
    if (packs.length === 0) return
    setSelected((current) => current.filter((id) => packs.some((pack) => pack.id === id)).length > 0
      ? current.filter((id) => packs.some((pack) => pack.id === id))
      : [defaultPack?.id ?? packs[0].id])
    setPrimary((current) => packs.some((pack) => pack.id === current) ? current : (defaultPack?.id ?? packs[0].id))
  }, [packs])

  const toggle = (id) => {
    setSelected((current) => {
      if (current.includes(id)) {
        if (current.length === 1) return current
        const next = current.filter((value) => value !== id)
        if (primary === id) setPrimary(next[0] ?? '')
        return next
      }
      return [...current, id]
    })
  }

  const submit = async (nextEnabled = true) => {
    if (selected.length === 0) { setError(t('requiredPack')); return false }
    setBusy(true)
    setError('')
    try {
      const caps = preset === 'custom' ? { reviewCap, autoCap } : PRESETS[preset]
      const examDates = examName.trim() && examDate
        ? [{ id: `exam-${Date.now()}`, name: examName.trim(), date: examDate }]
        : []
      await app.send('completeOnboarding', {
        packs: { enabled: selected, primary: primary || selected[0] },
        daily: { preset, ...caps },
        autoCapture: { enabled: autoCapture },
        examDates,
        veil: { vocab },
        enabled: nextEnabled === true,
      })
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      return false
    } finally {
      setBusy(false)
    }
  }

  const toggleEnabled = async (checked) => {
    if (!checked || busy) return
    setEnabled(true)
    const ok = await submit(true)
    if (!ok) setEnabled(false)
  }

  const packCards = packs.map((pack) => h('button', {
    key: pack.id,
    type: 'button',
    className: 'cwb-pack',
    'data-selected': selected.includes(pack.id) ? 'true' : 'false',
    onClick: () => toggle(pack.id),
  },
  h('div', { className: 'cwb-packName' }, pack.name),
  h('div', { className: 'cwb-packMeta' }, `${pack.wordCount} ${t('wordsCount')} · ${pack.coreCount} ${t('coreCount')}`),
  h('div', { className: 'cwb-packMeta' }, pack.source)))

  const primaryButtons = selected.map((id) => {
    const pack = packs.find((item) => item.id === id)
    return h('button', {
      key: id,
      type: 'button',
      className: 'cwb-btn',
      'data-active': primary === id ? 'true' : 'false',
      onClick: () => setPrimary(id),
    }, pack?.name ?? id)
  })

  const presetButtons = ['light', 'standard', 'sprint', 'custom'].map((key) => h('button', {
    key,
    type: 'button',
    className: 'cwb-btn',
    'data-active': preset === key ? 'true' : 'false',
    onClick: () => setPreset(key),
  }, t(key)))

  const customFields = preset === 'custom'
    ? h('div', { className: 'cwb-split', style: { marginTop: 10 } },
      h('label', { className: 'cwb-field' },
        h('span', { className: 'cwb-label' }, t('reviewCap')),
        h('input', { className: 'cwb-input', type: 'number', min: 1, max: 200, value: reviewCap, onChange: (event) => setReviewCap(Number(event.target.value) || 1) })),
      h('label', { className: 'cwb-field' },
        h('span', { className: 'cwb-label' }, t('autoCap')),
        h('input', { className: 'cwb-input', type: 'number', min: 0, max: 50, value: autoCap, onChange: (event) => setAutoCap(Number(event.target.value) || 0) })))
    : null

  if (packs.length === 0) {
    return h('div', { className: 'cwb-shell' },
      h('header', { className: 'cwb-header' },
        h(BrandHeading, { title: t('onboardingTitle'), subtitle: t('onboardingHint') })),
      h('section', { className: 'cwb-card' },
        h('p', null, t('onboardingPackMissing')),
        snapshot.error ? h('div', { className: 'cwb-error' }, snapshot.error) : null,
        h('div', { className: 'cwb-actions' }, h('button', {
          className: 'cwb-btn cwb-btnPrimary',
          type: 'button',
          onClick: () => { void app?.refresh().catch(() => {}) },
        }, t('retry')))))
  }

  return h('div', { className: 'cwb-shell' },
    h('header', { className: 'cwb-header' },
      h(BrandHeading, { title: t('onboardingTitle'), subtitle: t('onboardingHint') })),
    h('section', { className: 'cwb-card' },
      h('div', { className: 'cwb-packGrid' }, packCards)),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('primaryPack')),
      h('div', { className: 'cwb-segmented' }, primaryButtons)),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('dailyTitle')),
      h('div', { className: 'cwb-segmented' }, presetButtons),
      customFields),
    h(VocabularyCard, { t, snapshot, profile: vocab, onChange: setVocab, packIds: selected }),
    h('section', { className: 'cwb-card' },
      h('label', { className: 'cwb-check' },
        h('input', { type: 'checkbox', checked: autoCapture, onChange: (event) => setAutoCapture(event.target.checked) }),
        h('span', null,
          h('strong', null, t('autoCapture')),
          h('div', { className: 'cwb-hint' }, t('autoCaptureHint'))))),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('examDate')),
      h('div', { className: 'cwb-split' },
        h('label', { className: 'cwb-field' },
          h('span', { className: 'cwb-label' }, t('examName')),
          h('input', { className: 'cwb-input', value: examName, placeholder: t('examPlaceholder'), onChange: (event) => setExamName(event.target.value) })),
        h('label', { className: 'cwb-field' },
          h('span', { className: 'cwb-label' }, 'YYYY-MM-DD'),
          h('input', { className: 'cwb-input', type: 'date', value: examDate, onChange: (event) => setExamDate(event.target.value) }))),
      h('div', { className: 'cwb-hint' }, t('examDateHint'))),
    error ? h('div', { className: 'cwb-error' }, error) : null,
    h('section', { className: 'cwb-card' },
      h('div', { className: 'cwb-switchRow' },
        h('div', null,
          h('strong', null, t('enablePlugin')),
          h('div', { className: 'cwb-hint' }, t('enableHint'))),
        h(Switch, {
          checked: enabled,
          disabled: busy,
          label: enabled ? t('enabledOn') : t('enabledOff'),
          onChange: toggleEnabled,
        }))))
}

function buildVocabularyTest(packData, enabled, mode = 'simple', rng = Math.random, saved = {}) {
  const pool = poolFromPackData(packData, enabled)
  const bands = mode === 'accurate'
    ? [[1, 500], [501, 1000], [1001, 2000], [2001, 3500], [3501, 5000], [5001, 8000]]
    : [[1, 1000], [1001, 3000], [3001, 6000]]
  const perBand = mode === 'accurate' ? 5 : 4
  const items = []
  for (const [from, to] of bands) {
    const available = shuffle(pool.filter((word) => word.rank >= from && word.rank <= to && !saved?.[word.w]?.excludedFromChat), rng)
    for (const target of available.slice(0, perBand)) {
      const question = buildQuestion(target, pool, 'en2cn', rng)
      if (!question.options?.length) continue
      items.push({ id: `${from}-${target.w}`, band: [from, to], word: target, question })
    }
  }
  return { mode, items }
}

function scoreVocabularyTest(items, answers) {
  const bands = new Map()
  items.forEach((item, index) => {
    const key = item.band.join('-')
    const band = bands.get(key) ?? { band: item.band, asked: 0, correct: 0 }
    band.asked++
    if (answers[index] === true) band.correct++
    bands.set(key, band)
  })
  const ordered = [...bands.values()].sort((a, b) => a.band[0] - b.band[0])
  let knownWords = 0
  let knownRank = 0
  let allHigh = true
  for (const band of ordered) {
    const rate = band.asked > 0 ? band.correct / band.asked : 0
    const width = band.band[1] - band.band[0] + 1
    knownWords += width * rate
    if (rate < 2 / 3 && allHigh) { knownRank = Math.max(0, band.band[0] - 1); allHigh = false }
  }
  if (allHigh && ordered.length > 0) knownRank = ordered[ordered.length - 1].band[1]
  const asked = items.length
  const correct = ordered.reduce((sum, band) => sum + band.correct, 0)
  return {
    knownWords: Math.max(0, Math.min(20000, Math.round(knownWords))),
    knownRank: Math.max(0, Math.min(50000, Math.round(knownRank))),
    confidence: asked > 0 ? correct / asked : 0,
    answered: asked,
    correct,
  }
}


function daysBetween(a, b) {
  const [ay, am, ad] = a.split('-').map(Number)
  const [by, bm, bd] = b.split('-').map(Number)
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000)
}

function TodayTab({ t, snapshot, onStart }) {
  const summary = snapshot.summary ?? {}
  const state = snapshot.state
  const today = dayKey()
  const [busyId, setBusyId] = useState('')
  const autoWords = Object.values(state?.words ?? {}).filter((word) => word.auto && (word.stats?.graded ?? 0) === 0 && dayKey(new Date(word.addedAt)) === today)
  const candidates = snapshot.inbox ?? []
  const settings = state?.settings ?? {}
  const reviewCap = settings.daily?.reviewCap ?? 25
  const nextExam = [...(settings.examDates ?? [])].filter((exam) => exam.date >= today).sort((a, b) => a.date.localeCompare(b.date))[0]

  const runCandidate = async (type, id) => {
    setBusyId(id)
    try { await app.send(type, { id }) } catch { /* app surfaces the error */ } finally { setBusyId('') }
  }

  const stats = h('section', { className: 'cwb-grid' },
    h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, summary.dueCount ?? 0), h('div', { className: 'cwb-statLabel' }, t('due'))),
    h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, summary.newAutoCount ?? 0), h('div', { className: 'cwb-statLabel' }, t('newAuto'))),
    h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, summary.masteredCount ?? 0), h('div', { className: 'cwb-statLabel' }, t('mastered'))),
    h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, summary.stubbornCount ?? 0), h('div', { className: 'cwb-statLabel' }, t('stubborn'))),
    h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, summary.streakDays ?? 0), h('div', { className: 'cwb-statLabel' }, t('streak'))),
    h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, nextExam ? daysBetween(today, nextExam.date) : '—'), h('div', { className: 'cwb-statLabel' }, nextExam ? `${t('daysLeft')} · ${nextExam.name}` : t('noExamDate'))))

  const reviewBody = (summary.dueCount ?? 0) > 0
    ? h('div', null,
      h('p', { className: 'cwb-hint' }, `${summary.todayGraded ?? 0} / ${reviewCap} · ${summary.dueCount} ${t('due')}`),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', onClick: onStart }, t('startReview'))))
    : h('div', null, h('p', null, t('noDue')), h('p', { className: 'cwb-hint' }, t('noDueHint')))

  const autoRows = autoWords.slice(0, 10).map((word) => h('div', { className: 'cwb-row', key: word.w },
    h('div', { style: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 } },
      h('span', { className: 'cwb-dot', style: { background: wordHeat(word).color } }),
      h('span', { className: 'cwb-word', style: { color: wordHeat(word).color } }, word.w),
      h('span', { className: 'cwb-hint', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, word.cn)),
    h('span', { className: 'cwb-tag' }, word.autoState === 'parked' ? t('parkedFilter') : t('autoFilter'))))

  const candidateRows = candidates.slice(0, 20).map((candidate) => h('div', { className: 'cwb-row', key: candidate.id },
    h('div', { style: { minWidth: 0 } },
      h('div', { className: 'cwb-word' }, candidate.w),
      h('div', { className: 'cwb-hint', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, candidate.context || '')),
    h('div', { style: { display: 'flex', gap: 6 } },
      h('button', { className: 'cwb-btn', type: 'button', disabled: busyId === candidate.id, onClick: () => runCandidate('acceptCandidate', candidate.id) }, t('accept')),
      h('button', { className: 'cwb-btn cwb-btnGhost', type: 'button', disabled: busyId === candidate.id, onClick: () => runCandidate('dismissCandidate', candidate.id) }, t('ignore')))))

  return h('div', { className: 'cwb-body' },
    stats,
    h('section', { className: 'cwb-card' }, h('h3', null, t('startReview')), reviewBody),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('todayAuto')),
      autoRows.length === 0 ? h('div', { className: 'cwb-hint' }, t('noAuto')) : h('div', { className: 'cwb-list' }, autoRows)),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('pendingCandidates')),
      h('div', { className: 'cwb-hint' }, t('candidateHint')),
      candidateRows.length === 0 ? h('div', { className: 'cwb-hint' }, t('noCandidates')) : h('div', { className: 'cwb-list' }, candidateRows)),
    snapshot.error ? h('div', { className: 'cwb-error' }, snapshot.error) : null)
}

function WordbookTab({ t, snapshot }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [packFilter, setPackFilter] = useState('all')
  const [sort, setSort] = useState(() => {
    const saved = readJson(WORD_SORT_KEY, 'due')
    return WORD_SORT_OPTIONS.includes(saved) ? saved : 'due'
  })
  const [expanded, setExpanded] = useState('')
  const [noteDraft, setNoteDraft] = useState('')
  const [visible, setVisible] = useState(100)
  const [manual, setManual] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const state = snapshot.state
  const packMap = new Map((snapshot.packs ?? []).map((pack) => [pack.id, pack]))
  const enabledPacks = state?.settings?.packs?.enabled ?? []
  const totalWords = Object.keys(state?.words ?? {}).length
  useEffect(() => { setVisible(100) }, [query, filter, packFilter, sort])
  const words = useMemo(() => {
    const list = Object.values(state?.words ?? {})
    const q = query.trim().toLowerCase()
    const filtered = list.filter((word) => {
      if (packFilter !== 'all' && !(word.packs ?? []).includes(packFilter)) return false
      if (q && !word.w.includes(q) && !String(word.cn).toLowerCase().includes(q)) return false
      if (filter === 'auto') return word.auto
      if (filter === 'learning') return !isMasteredClient(word)
      if (filter === 'mastered') return isMasteredClient(word)
      if (filter === 'stubborn') return isStubbornClient(word)
      if (filter === 'familiar') return isFamiliarClient(word)
      if (filter === 'parked') return word.autoState === 'parked'
      return true
    })
    return sortWordbook(filtered, sort)
  }, [state, query, filter, packFilter, sort])

  const run = async (type, payload, key) => {
    setBusy(key)
    setError('')
    try {
      await app.send(type, payload)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      return false
    } finally {
      setBusy('')
    }
  }

  const changeSort = (next) => {
    setSort(next)
    writeJson(WORD_SORT_KEY, next)
  }

  const addManual = async () => {
    if (busy) return
    const word = manual.trim().toLowerCase()
    if (!word) return
    const ok = await run('addWord', { w: word }, 'manual')
    if (ok) setManual('')
  }

  const toggleWord = (word) => {
    if (expanded === word.w) { setExpanded(''); return }
    setExpanded(word.w)
    setNoteDraft(word.note ?? '')
  }

  const speak = (word) => {
    try {
      if (typeof speechSynthesis === 'undefined') return
      const utterance = new SpeechSynthesisUtterance(word.w)
      utterance.lang = 'en-US'
      utterance.rate = 0.9
      speechSynthesis.speak(utterance)
    } catch { /* no speech in this environment */ }
  }

  const row = (word) => {
    const open = expanded === word.w
    const heat = wordHeat(word)
    const packNames = (word.packs ?? []).map((id) => packMap.get(id)?.name ?? id)
    const detail = open ? h('div', { className: 'cwb-detail', onClick: (event) => event.stopPropagation() },
      h('div', { className: 'cwb-split' },
        h('div', { style: { flex: '2 1 280px' } },
          h('div', { className: 'cwb-detailWord' }, word.w, word.ph ? ` [${word.ph}]` : ''),
          h('div', { className: 'cwb-hint' }, `${word.pos || ''} · ${primaryMeaningOf(word)}`),
          word.definitionStatus === 'blocked' ? h('div', { className: 'cwb-error' }, t('definitionBlocked')) : null,
          word.manualUnknown > 0 ? h('div', { className: 'cwb-hint' }, `${t('manualUnknown')} Lv.${word.manualUnknown}`) : null,
          word.contextZh ? h('div', { className: 'cwb-context' }, word.contextZh) : null,
          h('div', { className: 'cwb-hint' }, `due ${word.srs?.due ?? '-'} · good ${word.srs?.good ?? 0} · hard ${word.srs?.hard ?? 0} · again ${word.srs?.again ?? 0}`),
          packNames.length > 0 ? h('div', { style: { display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 6 } }, packNames.map((name) => h('span', { key: name, className: 'cwb-tag' }, name))) : null),
        h('div', { style: { flex: '1 1 220px' } },
          h('div', { className: 'cwb-label' }, t('note')),
          h('textarea', { className: 'cwb-input cwb-note', 'aria-label': t('note'), value: noteDraft, onChange: (event) => setNoteDraft(event.target.value), placeholder: t('notePlaceholder') }),
          h('div', { className: 'cwb-actions' },
            h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', disabled: Boolean(busy), onClick: () => run('updateWord', { w: word.w, note: noteDraft }, `note-${word.w}`) }, t('save'))))),
      h('div', { className: 'cwb-actions' },
        h('button', { className: 'cwb-btn', type: 'button', onClick: () => speak(word) }, t('speak')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('gradeWord', { w: word.w, result: 'good', retrieval: false, mode: 'en2cn' }, `good-${word.w}`) }, t('reviewCorrect')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('gradeWord', { w: word.w, result: 'hard', retrieval: false, mode: 'en2cn' }, `hard-${word.w}`) }, t('fuzzy')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('gradeWord', { w: word.w, result: 'again', retrieval: false, mode: 'en2cn' }, `again-${word.w}`) }, t('reviewWrong')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('markUnfamiliar', { w: word.w }, `unknown-${word.w}`) }, t('markUnknown')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('updateWord', { w: word.w, manualUnknown: Math.max(0, (word.manualUnknown ?? 0) - 1) }, `unknown-minus-${word.w}`) }, t('unknownMinus')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('updateWord', { w: word.w, manualUnknown: 0 }, `unknown-reset-${word.w}`) }, t('unknownReset')),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('setKnown', { w: word.w, known: !word.excludedFromChat }, `exclude-${word.w}`) }, word.excludedFromChat ? t('showAgain') : t('markKnown')),
        h('button', { className: 'cwb-btn cwb-btnDanger', type: 'button', disabled: Boolean(busy), onClick: () => { if (typeof confirm === 'function' && !confirm(t('deleteConfirm'))) return; void run('deleteWord', { w: word.w }, `delete-${word.w}`) } }, t('delete'))))
      : null
    return h('div', { key: word.w },
      h('div', { className: 'cwb-wordRow cwb-clickable', role: 'button', tabIndex: 0, 'aria-label': `${word.w} · ${t(HEAT_I18N[heat.level])}`, title: `${t(HEAT_I18N[heat.level])}${heat.attempts > 0 ? ` · ${t('tipPractice')}${heat.attempts} ${t('tipErrors')}${heat.errors}` : ''}`, 'aria-expanded': open ? 'true' : 'false', onClick: () => toggleWord(word), onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggleWord(word) } } },
        h('span', { className: 'cwb-dot', style: { background: heat.color } }),
        h('span', { className: 'cwb-word', style: { color: heat.color } }, word.w),
        h('span', { className: 'cwb-phonetic' }, word.ph ? `[${word.ph}]` : ''),
        h('span', { className: 'cwb-tag' }, word.pos || ''),
        h('span', { className: 'cwb-meaning' }, word.sense || primaryMeaningOf(word)),
        word.auto ? h('span', { className: 'cwb-tag' }, word.autoState === 'parked' ? t('parkedFilter') : t('autoFilter')) : null,
        word.excludedFromChat ? h('span', { className: 'cwb-tag' }, t('knownBadge')) : null,
        word.manualUnknown > 0 ? h('span', { className: 'cwb-tag' }, `${t('manualUnknown')} ${word.manualUnknown}`) : null,
        isMasteredClient(word) ? h('span', { className: 'cwb-tag' }, t('mastered')) : null),
      detail)
  }

  return h('div', { className: 'cwb-body' },
    h('section', { className: 'cwb-card' },
      h('div', { className: 'cwb-split' },
        h('input', { className: 'cwb-input', placeholder: t('addWord'), 'aria-label': t('addWord'), value: manual, onChange: (event) => setManual(event.target.value), onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); void addManual() } } }),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy) || !manual.trim(), onClick: () => { void addManual() } }, t('addToBook'))),
      h('div', { className: 'cwb-split', style: { marginTop: 8 } },
        h('input', { className: 'cwb-input', placeholder: t('search'), 'aria-label': t('search'), value: query, onChange: (event) => setQuery(event.target.value) }),
        h('div', { className: 'cwb-segmented' },
          ['all', 'learning', 'familiar', 'mastered', 'stubborn', 'auto', 'parked'].map((key) => h('button', {
            key,
            type: 'button',
            className: 'cwb-btn',
            'data-active': filter === key ? 'true' : 'false',
            onClick: () => setFilter(key),
          }, t(key === 'all' ? 'all' : key === 'learning' ? 'learning' : key === 'familiar' ? 'familiar' : key === 'mastered' ? 'masteredFilter' : key === 'stubborn' ? 'stubbornFilter' : key === 'auto' ? 'autoFilter' : 'parkedFilter'))))),
      enabledPacks.length > 1 ? h('div', { className: 'cwb-segmented', style: { marginTop: 8 } },
        h('button', { className: 'cwb-btn', type: 'button', 'data-active': packFilter === 'all' ? 'true' : 'false', onClick: () => setPackFilter('all') }, t('all')),
        enabledPacks.map((id) => h('button', { key: id, className: 'cwb-btn', type: 'button', 'data-active': packFilter === id ? 'true' : 'false', onClick: () => setPackFilter(id) }, packMap.get(id)?.name ?? id))) : null,
      h('div', { className: 'cwb-split', style: { marginTop: 8 } },
        h('label', { className: 'cwb-field', style: { flex: '1 1 280px' } },
          h('span', { className: 'cwb-label' }, t('sortBy')),
          h('select', { className: 'cwb-input', value: sort, 'aria-label': t('sortBy'), onChange: (event) => changeSort(event.target.value) },
            WORD_SORT_OPTIONS.map((key) => h('option', { key, value: key }, t(WORD_SORT_LABEL[key])))))),
      h('div', { className: 'cwb-heatLegend', 'aria-label': t('heatLegend') },
        ['hot', 'warm', 'watch', 'collected', 'stable', 'mastered', 'new'].map((level) => h('span', { className: 'cwb-heatLegendItem', key: level },
          h('span', { className: 'cwb-heatDot', style: { background: HEAT_LEVELS[level].color } }),
          t(HEAT_I18N[level])))),
      words.length === 0 ? (totalWords === 0
        ? h('div', { className: 'cwb-empty' }, h('div', null, t('wordbookEmpty')), h('div', { className: 'cwb-hint' }, t('wordbookHint')))
        : h('div', { className: 'cwb-empty' }, h('div', null, t('noMatch')), h('div', { className: 'cwb-actions' },
          h('button', { className: 'cwb-btn', type: 'button', onClick: () => { setQuery(''); setFilter('all'); setPackFilter('all') } }, t('clearFilters'))))) : h('div', null,
        h('div', { className: 'cwb-list' }, words.slice(0, visible).map(row)),
        words.length > visible ? h('div', { className: 'cwb-actions' },
          h('button', { className: 'cwb-btn', type: 'button', onClick: () => setVisible((value) => value + 100) }, `${t('loadMore')} (${words.length - visible})`)) : null))
      , error ? h('div', { className: 'cwb-error' }, error) : null
  )
}

function ReviewSession({ t, scope, limit, onExit }) {
  const [phase, setPhase] = useState('loading')
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [stats, setStats] = useState({ answered: 0, correct: 0, wrong: 0, retries: 0 })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const poolRef = useRef([])
  const startedRef = useRef(false)

  const current = questions[index]

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true
    const start = async () => {
      try {
        await app.refresh({ silent: true })
        await app.loadEnabledPacks()
        const enabled = app.getSnapshot().state?.settings?.packs?.enabled ?? []
        poolRef.current = poolFromPackData(app.getSnapshot().packData, enabled)
        if (poolRef.current.length < 2) {
          setError(t('reviewPackLoadError'))
          setPhase('error')
          return
        }
        const response = await api(`/review?scope=${encodeURIComponent(scope)}&limit=${encodeURIComponent(limit)}`)
        const targets = response.targets ?? []
        if (targets.length === 0) { setPhase('empty'); return }
        const next = targets.map((target, i) => buildQuestion(target, poolRef.current, i % 2 === 0 ? 'en2cn' : 'cn2en'))
        setQuestions(next)
        setPhase('question')
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
        setPhase('error')
      }
    }
    void start()
  }, [scope, limit])

  const applyGrade = async (question, result) => {
    await app.send('gradeWord', { w: question.target.w, result, mode: question.mode, retrieval: true })
  }

  const answer = async (correct) => {
    if (busy || !current || phase !== 'question') return
    setBusy(true)
    setError('')
    try {
      if (correct) {
        const result = current.retry ? 'hard' : 'good'
        await applyGrade(current, result)
        if (!current.retry) setStats((value) => ({ ...value, answered: value.answered + 1, correct: value.correct + 1 }))
        setFeedback({ correct: true, retry: false })
        setPhase('feedback')
      } else if (!current.retry) {
        const retry = { ...buildQuestion(current.target, poolRef.current, current.mode === 'en2cn' ? 'cn2en' : 'en2cn'), retry: true }
        setQuestions((value) => {
          const next = [...value]
          next.splice(index + 1, 0, retry)
          return next
        })
        setStats((value) => ({ ...value, answered: value.answered + 1, wrong: value.wrong + 1, retries: value.retries + 1 }))
        setFeedback({ correct: false, retry: true })
        setPhase('feedback')
      } else {
        await applyGrade(current, 'again')
        setFeedback({ correct: false, retry: false })
        setPhase('feedback')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      setPhase('error')
    } finally {
      setBusy(false)
    }
  }

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1)
      setInput('')
      setFeedback(null)
      setPhase('question')
    } else {
      setPhase('done')
    }
  }

  const modeLabel = current?.mode === 'cn2en' ? t('reviewCn2en') : t('reviewEn2cn')

  if (phase === 'loading') {
    return h('div', { className: 'cwb-body' }, h('section', { className: 'cwb-card' }, h('p', { className: 'cwb-hint' }, t('reviewLoading'))))
  }
  if (phase === 'question' && !current) {
    return h('div', { className: 'cwb-body' }, h('section', { className: 'cwb-card' }, h('p', { className: 'cwb-hint' }, t('reviewLoading'))))
  }
  if (phase === 'error') {
    return h('div', { className: 'cwb-body' }, h('section', { className: 'cwb-card' },
      h('div', { className: 'cwb-error' }, error),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn', type: 'button', onClick: onExit }, t('reviewExit')))))
  }
  if (phase === 'empty') {
    return h('div', { className: 'cwb-body' }, h('section', { className: 'cwb-card' },
      h('p', null, t('reviewEmpty')),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn', type: 'button', onClick: onExit }, t('reviewBack')))))
  }
  if (phase === 'done') {
    const accuracy = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0
    return h('div', { className: 'cwb-body' }, h('section', { className: 'cwb-card' },
      h('h3', null, t('reviewDone')),
      h('div', { className: 'cwb-grid' },
        h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, `${accuracy}%`), h('div', { className: 'cwb-statLabel' }, t('reviewAccuracy'))),
        h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, stats.correct), h('div', { className: 'cwb-statLabel' }, t('reviewCorrect'))),
        h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, stats.wrong), h('div', { className: 'cwb-statLabel' }, t('reviewWrong'))),
        h('div', { className: 'cwb-stat' }, h('div', { className: 'cwb-statValue' }, stats.retries), h('div', { className: 'cwb-statLabel' }, t('reviewTryAgain')))),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', onClick: onExit }, t('reviewBack')))))
  }
  if (phase === 'feedback') {
    const answerText = current?.answer ?? ''
    const meaning = current ? meaningOf(current.target) : ''
    return h('div', { className: 'cwb-body' }, h('section', { className: 'cwb-card' },
      h('h3', null, feedback?.correct ? t('reviewCorrect') : t('reviewWrong')),
      h('p', null, h('strong', null, `${t('reviewAnswer')}: ${answerText}`), meaning ? ` · ${meaning}` : ''),
      feedback?.retry ? h('p', { className: 'cwb-hint' }, t('reviewRetryNote')) : null,
      error ? h('div', { className: 'cwb-error' }, error) : null,
      h('div', { className: 'cwb-actions' },
        h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', onClick: next }, feedback?.retry ? t('reviewTryAgain') : t('reviewNext')),
        h('button', { className: 'cwb-btn cwb-btnGhost', type: 'button', onClick: onExit }, t('reviewExit')))))
  }

  return h('div', { className: 'cwb-body' },
    h('section', { className: 'cwb-card' },
      h('div', { className: 'cwb-row' },
        h('div', null,
          h('div', { className: 'cwb-hint' }, `${modeLabel} · ${index + 1} / ${questions.length}`),
          current.retry ? h('div', { className: 'cwb-tag' }, t('reviewTryAgain')) : null),
        h('button', { className: 'cwb-btn cwb-btnGhost', type: 'button', onClick: onExit }, t('reviewExit'))),
      h('div', { className: 'cwb-reviewPrompt' }, current.prompt),
      current.sub ? h('div', { className: 'cwb-hint' }, current.sub) : null,
      current.mode === 'cn2en' ? h('div', { className: 'cwb-reviewHint' }, `${t('reviewProductionHint')}: ${current.hint}`) : null,
      current.mode === 'en2cn'
        ? h('div', { className: 'cwb-reviewOptions' }, (current.options ?? []).map((option) => h('button', {
          key: option.label,
          className: 'cwb-btn cwb-option',
          type: 'button',
          disabled: busy,
          onClick: () => { void answer(option.correct) },
        }, option.label)))
        : h('div', { className: 'cwb-reviewInput' },
          h('input', {
            className: 'cwb-input',
            value: input,
            autoFocus: true,
            placeholder: current.hint,
            disabled: busy,
            onChange: (event) => setInput(event.target.value),
            onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); void answer(isProductionCorrect(input, current.target)) } },
          }),
          h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', disabled: busy, onClick: () => { void answer(isProductionCorrect(input, current.target)) } }, t('reviewSubmit'))),
      error ? h('div', { className: 'cwb-error' }, error) : null))
}

function QuizTab({ t, snapshot, onBack, autoStart, onAutoStartConsumed }) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (!autoStart) return
    setActive((current) => current ?? { scope: 'due', key: Date.now() })
    onAutoStartConsumed?.()
  }, [autoStart, onAutoStartConsumed])
  const settings = snapshot.state?.settings ?? {}
  const limit = (scope) => scope === 'due' ? (settings.daily?.reviewCap ?? 25) : 10
  if (active) {
    return h(ReviewSession, {
      key: active.key,
      t,
      scope: active.scope,
      limit: limit(active.scope),
      onExit: () => setActive(null),
    })
  }
  return h('div', { className: 'cwb-body' },
    h('section', { className: 'cwb-card' },
      h('h3', null, t('reviewTitle')),
      h('p', { className: 'cwb-hint' }, t('reviewIntro')),
      h('div', { className: 'cwb-actions' },
        h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', onClick: () => setActive({ scope: 'due', key: Date.now() }) }, `${t('reviewDue')} (${snapshot.summary?.dueCount ?? 0})`),
        h('button', { className: 'cwb-btn', type: 'button', onClick: () => setActive({ scope: 'mastered', key: Date.now() }) }, `${t('reviewMastered')} (${snapshot.summary?.masteredCount ?? 0})`),
        h('button', { className: 'cwb-btn', type: 'button', onClick: () => setActive({ scope: 'stubborn', key: Date.now() }) }, `${t('reviewStubborn')} (${snapshot.summary?.stubbornCount ?? 0})`)),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn cwb-btnGhost', type: 'button', onClick: onBack }, t('back')))))
}

function downloadText(name, text, type) {
  try {
    const blob = new Blob([text], { type: type ?? 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = name
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch { /* downloads are best effort */ }
}

function exportJson(snapshot) {
  const payload = {
    schema: 'dsh-word-veil',
    version: 1,
    exportedAt: new Date().toISOString(),
    settings: snapshot.state?.settings,
    words: snapshot.state?.words,
    notes: snapshot.state?.notes,
    summary: snapshot.summary,
  }
  downloadText(`dsh-word-veil-${dayKey()}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8')
}

function exportMarkdown(snapshot, t = fallbackT) {
  const words = Object.values(snapshot.state?.words ?? {})
  const escape = (value) => String(value ?? '').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ')
  const lines = [
    `# ${t('markdownTitle')}`,
    '',
    `${t('markdownDate')}: ${dayKey()}`,
    `${t('markdownWordCount')}: ${words.length}`,
    '',
    `| ${t('markdownWord')} | ${t('markdownPhonetic')} | ${t('markdownPos')} | ${t('markdownMeaning')} | ${t('markdownDue')} | ${t('markdownNote')} |`,
    '|---|---|---|---|---|---|',
    ...words.map((word) => `| ${escape(word.w)} | ${escape(word.ph)} | ${escape(word.pos)} | ${escape(word.sense || word.cn)} | ${escape(word.srs?.due)} | ${escape(word.note)} |`),
  ]
  const notes = snapshot.state?.notes ?? []
  if (notes.length > 0) {
    lines.push('', `## ${t('markdownNotes')}`, '')
    for (const note of notes) lines.push(`- ${escape(note.text)}`)
  }
  downloadText(`dsh-word-veil-${dayKey()}.md`, lines.join('\n'), 'text/markdown;charset=utf-8')
}

function SettingsTab({ t, snapshot }) {
  const state = snapshot.state
  const settings = state?.settings ?? {}
  const packs = snapshot.packs ?? []
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [saved, setSaved] = useState('')
  const [preset, setPreset] = useState(settings.daily?.preset ?? 'standard')
  const [reviewCap, setReviewCap] = useState(settings.daily?.reviewCap ?? 25)
  const [autoCap, setAutoCap] = useState(settings.daily?.autoCap ?? 5)
  const [autoEnabled, setAutoEnabled] = useState(settings.autoCapture?.enabled === true)
  const [autoDaily, setAutoDaily] = useState(settings.autoCapture?.dailyCap ?? 5)
  const [excludeText, setExcludeText] = useState((settings.autoCapture?.excludeCwdPatterns ?? []).join('\n'))
  const [maxInterval, setMaxInterval] = useState(settings.srs?.maxIntervalDays ?? 60)
  const [vocab, setVocab] = useState(settings.veil?.vocab ?? {
    knownWords: 1000, knownRank: 1000, source: 'default', confidence: 0, testedAt: '',
  })
  const [display, setDisplay] = useState(settings.veil?.display ?? 'gloss')
  const [maxPerBlock, setMaxPerBlock] = useState(settings.veil?.maxPerBlock ?? 2)
  const [refineEnabled, setRefineEnabled] = useState(settings.veil?.refine?.enabled === true)
  const [refineProvider, setRefineProvider] = useState(settings.veil?.refine?.provider ?? '')
  const [refineModel, setRefineModel] = useState(settings.veil?.refine?.model ?? '')
  const [examName, setExamName] = useState('')
  const [examDate, setExamDate] = useState('')
  const [noteDraft, setNoteDraft] = useState('')
  const [importMsg, setImportMsg] = useState('')
  const enabled = settings.packs?.enabled ?? []
  const primary = settings.packs?.primary ?? ''
  const notes = state?.notes ?? []

  const run = async (type, payload, key) => {
    setBusy(key)
    setError('')
    setSaved('')
    try {
      await app.send(type, payload)
      setSaved(key)
      return true
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      return false
    } finally {
      setBusy('')
    }
  }

  const togglePack = async (id) => {
    const next = enabled.includes(id) ? enabled.filter((value) => value !== id) : [...enabled, id]
    if (next.length === 0) { setError(t('requiredPack')); return }
    const nextPrimary = next.includes(primary) ? primary : next[0]
    await run('updateSettings', { packs: { enabled: next, primary: nextPrimary } }, `pack-${id}`)
  }

  const saveDaily = async () => {
    const caps = preset === 'custom' ? { reviewCap, autoCap } : PRESETS[preset]
    return run('updateSettings', { daily: { preset, ...caps } }, 'daily')
  }

  const saveAuto = () => run('updateSettings', {
    autoCapture: {
      enabled: autoEnabled,
      dailyCap: autoDaily,
      excludeCwdPatterns: excludeText.split(/\r?\n/).map((value) => value.trim()).filter(Boolean),
    },
  }, 'auto')

  const toggleAutoEnabled = async () => {
    const next = !autoEnabled
    const ok = await run('updateSettings', { autoCapture: { enabled: next } }, 'auto-toggle')
    if (ok) setAutoEnabled(next)
  }

  const saveSrs = () => run('updateSettings', { srs: { maxIntervalDays: maxInterval } }, 'srs')

  const saveVocab = async (next) => {
    setVocab(next)
    return run('updateSettings', { veil: { vocab: next } }, 'vocab')
  }

  const saveVeil = () => run('updateSettings', {
    veil: {
      display,
      maxPerBlock,
      refine: { enabled: refineEnabled, provider: refineProvider, model: refineModel },
    },
  }, 'veil')

  const applyDisplay = async (key) => {
    const previous = display
    setDisplay(key)
    const ok = await run('updateSettings', { veil: { display: key } }, `display-${key}`)
    if (!ok) setDisplay(previous)
  }

  const applyRefineToggle = async (next) => {
    setRefineEnabled(next)
    const ok = await run('updateSettings', { veil: { refine: { enabled: next } } }, 'refine-toggle')
    if (!ok) setRefineEnabled(!next)
  }

  const saveRefineFields = async () => {
    if (!refineEnabled) return
    const provider = refineProvider.trim()
    const model = refineModel.trim()
    const saved = settings.veil?.refine ?? {}
    if (provider === String(saved.provider ?? '') && model === String(saved.model ?? '')) return
    await run('updateSettings', { veil: { refine: { provider, model } } }, 'refine-fields')
  }

  const addExam = async () => {
    if (!examName.trim() || !examDate) return
    const next = [...(settings.examDates ?? []), { id: `exam-${Date.now()}`, name: examName.trim(), date: examDate }]
    const ok = await run('updateSettings', { examDates: next }, 'exam-add')
    if (ok) { setExamName(''); setExamDate('') }
  }

  const removeExam = (id) => run('updateSettings', { examDates: (settings.examDates ?? []).filter((exam) => exam.id !== id) }, `exam-${id}`)

  const addNote = async () => {
    if (!noteDraft.trim()) return
    const ok = await run('addNote', { text: noteDraft.trim() }, 'note-add')
    if (ok) setNoteDraft('')
  }

  const handleImport = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setImportMsg('')
    try {
      const text = await file.text()
      const parsed = JSON.parse(text)
      const isBackup = (parsed?.schema === 'dsh-word-veil' || parsed?.schema === 'dsh-en-wordbook') && parsed.words && typeof parsed.words === 'object' && !Array.isArray(parsed.words)
      if (isBackup) {
        if (typeof confirm === 'function' && !confirm(t('restoreConfirm'))) return
        const result = await app.send('restoreBackup', parsed)
        setImportMsg(`${t('restored')}: ${result?.result?.restoredWords ?? 0}`)
        return
      }
      const payload = parsed?.words ? parsed : (parsed?.state?.words ? { words: parsed.state.words } : parsed)
      const result = await app.send('importProgress', payload)
      setImportMsg(`${t('importResult')}: ${result?.result?.imported ?? 0} / ${result?.result?.skipped ?? 0}`)
    } catch (err) {
      setImportMsg(err instanceof Error ? err.message : String(err))
    }
  }

  return h('div', { className: 'cwb-body' },
    error ? h('div', { className: 'cwb-error' }, error) : null,
    saved ? h('div', { className: 'cwb-hint cwb-saved' }, t('saved')) : null,
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsPacks')),
      h('div', { className: 'cwb-list' }, packs.map((pack) => h('div', { className: 'cwb-row', key: pack.id },
        h('div', null, h('div', { className: 'cwb-word' }, pack.name), h('div', { className: 'cwb-hint' }, `${pack.wordCount} ${t('wordsCount')} · ${pack.source}`)),
        h('div', { style: { display: 'flex', gap: 6, alignItems: 'center' } },
          primary === pack.id ? h('span', { className: 'cwb-tag' }, t('primary')) : null,
          h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => togglePack(pack.id) }, enabled.includes(pack.id) ? t('disable') : t('enable')),
          enabled.includes(pack.id) && primary !== pack.id ? h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('updateSettings', { packs: { enabled, primary: pack.id } }, `primary-${pack.id}`) }, t('setPrimary')) : null))))),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsDaily')),
      h('div', { className: 'cwb-segmented' }, ['light', 'standard', 'sprint', 'custom'].map((key) => h('button', {
        key,
        type: 'button',
        className: 'cwb-btn',
        'data-active': preset === key ? 'true' : 'false',
        onClick: () => setPreset(key),
      }, t(key)))),
      preset === 'custom' ? h('div', { className: 'cwb-split', style: { marginTop: 10 } },
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('reviewCap')),
          h('input', { className: 'cwb-input', type: 'number', min: 1, max: 200, value: reviewCap, onChange: (event) => setReviewCap(Number(event.target.value) || 1) })),
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('autoCap')),
          h('input', { className: 'cwb-input', type: 'number', min: 0, max: 50, value: autoCap, onChange: (event) => setAutoCap(Number(event.target.value) || 0) }))) : null,
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', disabled: Boolean(busy), onClick: saveDaily }, t('saveDaily'))),
      h('div', { className: 'cwb-hint' }, `${settings.daily?.reviewCap ?? 25} + ${settings.daily?.autoCap ?? 5}`),
      h('div', { className: 'cwb-split', style: { marginTop: 10 } },
        h('label', { className: 'cwb-field' },
          h('span', { className: 'cwb-label' }, t('srsCap')),
          h('input', { className: 'cwb-input', type: 'number', min: 7, max: 365, value: maxInterval, onChange: (event) => setMaxInterval(Number(event.target.value) || 60) })),
        h('div', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('srsHint')))),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: saveSrs }, t('saveSrs')))),
    h('section', { className: 'cwb-card', id: 'cwb-refine-section' },
      h('h3', null, t('veilDisplay')),
      h('div', { className: 'cwb-segmented' }, ['gloss', 'replace', 'hover'].map((key) => h('button', {
        key,
        type: 'button',
        className: 'cwb-btn',
        'data-active': display === key ? 'true' : 'false',
        disabled: Boolean(busy),
        onClick: () => { void applyDisplay(key) },
      }, t(key === 'gloss' ? 'veilGloss' : key === 'replace' ? 'veilReplace' : 'veilHover')))),
      h('div', { className: 'cwb-hint', style: { marginTop: 7 } }, t('veilDisplayHint')),
      h('div', { className: 'cwb-split', style: { marginTop: 10 } },
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('veilMaxBlock')),
          h('input', { className: 'cwb-input', type: 'number', min: 0, max: 5, value: maxPerBlock, onChange: (event) => setMaxPerBlock(Number(event.target.value) || 0) })),
        h('div', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('veilAdvanced')),
          h('label', { className: 'cwb-check' },
            h('input', { type: 'checkbox', checked: refineEnabled, disabled: Boolean(busy), onChange: (event) => { void applyRefineToggle(event.target.checked) } }),
            h('span', { className: 'cwb-hint' }, t('veilRefineHint')))),
      ),
      refineEnabled ? h('div', { className: 'cwb-split', style: { marginTop: 8 } },
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('veilProvider')),
          h('input', { className: 'cwb-input', id: 'cwb-refine-provider', value: refineProvider, onChange: (event) => setRefineProvider(event.target.value), onBlur: () => { void saveRefineFields() } })),
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('veilModel')),
          h('input', { className: 'cwb-input', id: 'cwb-refine-model', value: refineModel, onChange: (event) => setRefineModel(event.target.value), onBlur: () => { void saveRefineFields() } }))) : null,
      refineEnabled && (!refineProvider.trim() || !refineModel.trim())
        ? h('div', { className: 'cwb-warnLine' },
          h('span', { className: 'cwb-warnDot', 'aria-hidden': 'true' }),
          h('span', null, t('refineNeedsConfigHint')))
        : null,
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', disabled: Boolean(busy), onClick: saveVeil }, t('veilSave'))),
      h(VocabularyCard, { t, snapshot, profile: vocab, embedded: true, onChange: (next) => { void saveVocab(next) }, packIds: enabled })),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsAuto')),
      h('div', { className: 'cwb-row' },
        h('div', null, h('div', null, autoEnabled ? t('autoCaptureOn') : t('autoCaptureOff')), h('div', { className: 'cwb-hint' }, t('autoCaptureHint'))),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => { void toggleAutoEnabled() } }, autoEnabled ? t('disable') : t('enable'))),
      h('div', { className: 'cwb-split', style: { marginTop: 8 } },
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('autoCaptureCap')),
          h('input', { className: 'cwb-input', type: 'number', min: 0, max: 50, value: autoDaily, onChange: (event) => setAutoDaily(Number(event.target.value) || 0) })),
        h('label', { className: 'cwb-field', style: { flex: '2 1 260px' } }, h('span', { className: 'cwb-label' }, t('excludePatterns')),
          h('textarea', { className: 'cwb-input', rows: 3, value: excludeText, onChange: (event) => setExcludeText(event.target.value) }))),
      h('div', { className: 'cwb-actions' },
        h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', disabled: Boolean(busy), onClick: saveAuto }, t('saveAuto')),
        h('button', { className: 'cwb-btn cwb-btnDanger', type: 'button', disabled: Boolean(busy), onClick: () => { if (typeof confirm === 'function' && !confirm(t('confirmClear'))) return; void run('clearAutoCapture', {}, 'clear-auto') } }, t('clearAutoCapture')))),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsBadge')),
      h('div', { className: 'cwb-row' },
        h('div', null, settings.badge?.enabled ? t('badgeOn') : t('badgeOff')),
        h('div', { style: { display: 'flex', gap: 6 } },
          h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => run('updateSettings', { badge: { enabled: !settings.badge?.enabled } }, 'badge') }, settings.badge?.enabled ? t('disable') : t('enable')),
          h('button', { className: 'cwb-btn', type: 'button', onClick: () => badge?.preview() }, t('previewBadge'))))),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('examDates')),
      (settings.examDates ?? []).length === 0 ? h('div', { className: 'cwb-hint' }, t('noExamDate')) : h('div', { className: 'cwb-list' }, (settings.examDates ?? []).map((exam) => h('div', { className: 'cwb-row', key: exam.id },
        h('div', null, h('div', { className: 'cwb-word' }, exam.name), h('div', { className: 'cwb-hint' }, exam.date)),
        h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => { if (typeof confirm === 'function' && !confirm(t('confirmDeleteExam'))) return; void removeExam(exam.id) } }, t('remove'))))),
      h('div', { className: 'cwb-split', style: { marginTop: 8 } },
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('examName')),
          h('input', { className: 'cwb-input', value: examName, onChange: (event) => setExamName(event.target.value) })),
        h('label', { className: 'cwb-field' }, h('span', { className: 'cwb-label' }, t('examDateLabel')),
          h('input', { className: 'cwb-input', type: 'date', value: examDate, onChange: (event) => setExamDate(event.target.value) }))),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: addExam }, t('addExam')))),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('freeNotes')),
      notes.length === 0 ? h('div', { className: 'cwb-hint' }, t('noNotes')) : h('div', { className: 'cwb-list' }, notes.map((note) => h('div', { className: 'cwb-row', key: note.id },
        h('div', { className: 'cwb-meaning', style: { whiteSpace: 'pre-wrap', flex: 1 } }, note.text),
        h('button', { className: 'cwb-btn cwb-btnGhost', type: 'button', disabled: Boolean(busy), onClick: () => { if (typeof confirm === 'function' && !confirm(t('confirmDeleteNote'))) return; void run('deleteNote', { id: note.id }, `note-del-${note.id}`) } }, t('delete'))))),
      h('textarea', { className: 'cwb-input cwb-note', value: noteDraft, placeholder: t('notePlaceholder'), onChange: (event) => setNoteDraft(event.target.value) }),
      h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy) || !noteDraft.trim(), onClick: addNote }, t('addNote')))),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsData')),
      h('div', { className: 'cwb-actions' },
        h('label', { className: 'cwb-btn', tabIndex: 0, role: 'button', onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.currentTarget.querySelector('input')?.click() } }, style: { display: 'inline-flex', alignItems: 'center' } }, t('importData'),
          h('input', { type: 'file', accept: '.json,application/json', style: { display: 'none' }, onChange: handleImport })),
        h('button', { className: 'cwb-btn', type: 'button', onClick: () => exportJson(snapshot) }, t('exportJson')),
        h('button', { className: 'cwb-btn', type: 'button', onClick: () => exportMarkdown(snapshot, t) }, t('exportMarkdown'))),
      importMsg ? h('div', { className: 'cwb-hint' }, importMsg) : null),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsDiagnostics')),
      h('div', { className: 'cwb-row' }, h('span', null, snapshot.connected ? t('connected') : t('disconnected')), h('button', { className: 'cwb-btn', type: 'button', disabled: Boolean(busy), onClick: () => { setError(''); void app.refresh().catch((err) => setError(err instanceof Error ? err.message : String(err))) } }, t('retry'))),
      h('div', { className: 'cwb-hint' }, `${t('revision')}: ${state?.revision ?? '-'} · ${t('words')}: ${snapshot.summary?.wordCount ?? 0} · ${t('packCount')}: ${packs.length} · ${t('progress')}: ${snapshot.summary?.todayGraded ?? 0}/${settings.daily?.reviewCap ?? 25}`),
      snapshot.error ? h('div', { className: 'cwb-error' }, snapshot.error) : null,
      Object.entries(snapshot.packErrors ?? {}).length > 0 ? h('div', { className: 'cwb-error' }, Object.entries(snapshot.packErrors).map(([id, message]) => `${id}: ${message}`).join('\n')) : null),
    h('section', { className: 'cwb-card' },
      h('h3', null, t('settingsAbout')),
      h('p', { className: 'cwb-hint' }, t('aboutText'))))
}

function splitDefinitionSenses(word) {
  const raw = String(word?.cn || word?.sense || '')
  return raw.split(/[；;]/)
    .map((part) => part.replace(/^\s*(?:n|vt|vi|v|adj|a|adv|ad|prep|pron|conj|num|art|int|aux|abbr)\.\s*/i, '').trim())
    .filter((part) => /[\u4e00-\u9fff]/.test(part))
}

function senseForTerm(word, term) {
  const senses = splitDefinitionSenses(word)
  return senses.find((sense) => sense.includes(term)) ?? primaryMeaningOf(word)
}

function primaryMeaningOf(word) {
  if (word?.primarySense) return word.primarySense
  const senses = splitDefinitionSenses(word)
  if (senses[0]) return senses[0]
  return String(word?.sense || word?.cn || word?.w || '')
    .replace(/^\s*(?:n|vt|vi|v|adj|a|adv|ad|prep|pron|conj|num|art|int|aux|abbr)\.\s*/i, '')
    .trim()
}

function definitionUsable(word) {
  if (word?.definitionStatus === 'blocked') return false
  const text = String(word?.cn || word?.sense || '')
  return /[\u4e00-\u9fff]/.test(text) && !/[<>]/.test(text) && !/https?:\/\//i.test(text)
}

function meaningOf(word) {
  return primaryMeaningOf(word)
}

function firstLetterHint(word) {
  const value = String(word ?? '')
  if (!value) return ''
  return `${value[0]}${'·'.repeat(Math.max(0, value.length - 1))} (${value.length})`
}

function shuffle(items, rng = Math.random) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function poolFromPackData(packData, enabled) {
  const pool = []
  for (const [id, pack] of Object.entries(packData ?? {})) {
    if (Array.isArray(enabled) && enabled.length > 0 && !enabled.includes(id)) continue
    for (const word of pack?.words ?? []) {
      if (!definitionUsable(word)) continue
      pool.push(word)
    }
  }
  const seen = new Set()
  return pool.filter((word) => {
    if (!word?.w || seen.has(word.w)) return false
    seen.add(word.w)
    return true
  })
}

function buildQuestion(target, pool, mode, rng = Math.random) {
  if (mode === 'cn2en') {
    return {
      mode,
      target,
      prompt: meaningOf(target),
      sub: target.pos || '',
      answer: target.w,
      hint: firstLetterHint(target.w),
      options: [],
    }
  }
  const correct = meaningOf(target)
  const labels = new Set([correct])
  const options = [{ label: correct, correct: true }]
  const candidates = shuffle((pool ?? []).filter((word) => word.w !== target.w), rng)
    .sort((a, b) => (a.pos === target.pos ? 0 : 1) - (b.pos === target.pos ? 0 : 1))
  for (const word of candidates) {
    if (options.length >= 4) break
    const label = meaningOf(word)
    if (!label || labels.has(label)) continue
    labels.add(label)
    options.push({ label, correct: false })
  }
  return { mode, target, prompt: target.w, sub: target.ph ? `[${target.ph}]` : (target.pos || ''), options: shuffle(options, rng), answer: target.w }
}

function isProductionCorrect(input, target) {
  return String(input ?? '').trim().toLowerCase() === String(target?.w ?? '').toLowerCase()
}

function isFamiliarClient(word) {
  return (word.srs?.reps ?? 0) >= 3 && word.srs?.lastGrade === 'good'
}

function isStubbornClient(word) {
  const srs = word.srs ?? {}
  const total = (srs.good ?? 0) + (srs.hard ?? 0) + (srs.again ?? 0)
  return (srs.wrongStreak ?? 0) >= 2 || ((srs.again ?? 0) >= 3 && total > 0 && (srs.again / total) >= 0.5)
}

function isMasteredClient(word) {
  return isFamiliarClient(word)
    && new Set(word.srs?.retrievalGoodDays ?? []).size >= 2
    && new Set(word.srs?.productionGoodDays ?? []).size >= 1
    && !isStubbornClient(word)
}

const HEAT_LEVELS = {
  hot: { color: 'var(--cwb-heat-hot)' },
  warm: { color: 'var(--cwb-heat-warm)' },
  watch: { color: 'var(--cwb-heat-watch)' },
  collected: { color: 'var(--cwb-heat-collected)' },
  mastered: { color: 'var(--cwb-heat-mastered)' },
  stable: { color: 'var(--cwb-heat-stable)' },
  new: { color: 'var(--cwb-heat-new)' },
}
const HEAT_I18N = {
  hot: 'heatHot',
  warm: 'heatWarm',
  watch: 'heatWatch',
  collected: 'heatCollected',
  mastered: 'heatMastered',
  stable: 'heatStable',
  new: 'heatNew',
}

function wordHeat(word) {
  const srs = word?.srs ?? {}
  const good = Number(srs.good) || 0
  const hard = Number(srs.hard) || 0
  const again = Number(srs.again) || 0
  const lapses = Number(srs.lapses) || 0
  const attempts = good + hard + again
  const errorRate = attempts > 0 ? again / attempts : 0
  const recentBad = Number(srs.wrongStreak) || 0
  const lastAgain = srs.lastGrade === 'again'
  const manualUnknown = Number(word?.manualUnknown) || 0
  const base = { attempts, errors: again, errorRate, manualUnknown }
  let result = { level: 'new', ...HEAT_LEVELS.new }
  if (!word) return { ...base, ...result }
  if (attempts === 0) result = { level: 'collected', ...HEAT_LEVELS.collected }
  else if (isMasteredClient(word) && recentBad === 0 && !lastAgain) result = { level: 'mastered', ...HEAT_LEVELS.mastered }
  else if (isStubbornClient(word) || errorRate >= 0.5 || recentBad >= 3 || (lastAgain && lapses >= 3)) result = { level: 'hot', ...HEAT_LEVELS.hot }
  else if (errorRate >= 0.3 || recentBad >= 2 || (lastAgain && lapses >= 2)) result = { level: 'warm', ...HEAT_LEVELS.warm }
  else if (errorRate >= 0.15 || recentBad >= 1 || hard > 0 || srs.lastGrade === 'hard') result = { level: 'watch', ...HEAT_LEVELS.watch }
  else result = { level: 'stable', ...HEAT_LEVELS.stable }
  const manualLevel = manualUnknown >= 3 ? 'hot' : manualUnknown === 2 ? 'warm' : manualUnknown === 1 ? 'watch' : ''
  const severity = { new: 0, collected: 1, stable: 2, watch: 3, warm: 4, hot: 5, mastered: 0 }
  if (manualLevel && severity[manualLevel] > severity[result.level]) result = { level: manualLevel, ...HEAT_LEVELS[manualLevel] }
  return { ...base, ...result }
}


function refineNeedsConfig(settings) {
  const refine = settings?.veil?.refine
  if (refine?.enabled !== true) return false
  return !String(refine.provider ?? '').trim() || !String(refine.model ?? '').trim()
}

const CJK_CHAR_RE = /[\u4e00-\u9fff]/
const CHINESE_SEGMENTER = typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('zh', { granularity: 'word' })
  : null

const WORD_SORT_OPTIONS = [
  'due', 'added-desc', 'added-asc', 'mastery-desc', 'mastery-asc',
  'error-desc', 'error-asc', 'manual-desc', 'last-desc', 'alpha',
]
const WORD_SORT_KEY = 'dsh-word-veil.wordbook-sort.v1'
const WORD_SORT_LABEL = {
  due: 'sortDue',
  'added-desc': 'sortAddedNew',
  'added-asc': 'sortAddedOld',
  'mastery-desc': 'sortMasteryHigh',
  'mastery-asc': 'sortMasteryLow',
  'error-desc': 'sortErrorHigh',
  'error-asc': 'sortErrorLow',
  'manual-desc': 'sortManualHigh',
  'last-desc': 'sortLastReviewed',
  alpha: 'sortAlpha',
}

function wordMasteryScore(word) {
  const srs = word?.srs ?? {}
  const mastered = isMasteredClient(word) ? 1000 : 0
  return mastered
    + (Number(srs.reps) || 0) * 10
    + (Number(srs.good) || 0) * 5
    + (Number(srs.interval) || 0)
    - (Number(srs.again) || 0) * 2
}

function wordErrorScore(word) {
  const srs = word?.srs ?? {}
  const again = Number(srs.again) || 0
  const attempts = (Number(srs.good) || 0) + (Number(srs.hard) || 0) + again
  const rate = attempts > 0 ? again / attempts : 0
  return again * 4
    + (Number(srs.wrongStreak) || 0) * 3
    + (Number(srs.lapses) || 0) * 2
    + (Number(word?.manualUnknown) || 0) * 2
    + rate * 10
}

function sortWordbook(words, sort = 'due') {
  const alpha = (a, b) => a.w.localeCompare(b.w)
  return [...(words ?? [])].sort((a, b) => {
    if (sort === 'added-desc') return (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0) || alpha(a, b)
    if (sort === 'added-asc') return (Number(a.addedAt) || 0) - (Number(b.addedAt) || 0) || alpha(a, b)
    if (sort === 'mastery-desc') return wordMasteryScore(b) - wordMasteryScore(a) || alpha(a, b)
    if (sort === 'mastery-asc') return wordMasteryScore(a) - wordMasteryScore(b) || alpha(a, b)
    if (sort === 'error-desc') return wordErrorScore(b) - wordErrorScore(a) || alpha(a, b)
    if (sort === 'error-asc') return wordErrorScore(a) - wordErrorScore(b) || alpha(a, b)
    if (sort === 'manual-desc') return (Number(b.manualUnknown) || 0) - (Number(a.manualUnknown) || 0) || alpha(a, b)
    if (sort === 'last-desc') return (Number(b.srs?.lastAt) || 0) - (Number(a.srs?.lastAt) || 0) || alpha(a, b)
    if (sort === 'alpha') return alpha(a, b)
    return (a.srs?.due ?? '').localeCompare(b.srs?.due ?? '') || alpha(a, b)
  })
}


const CN_STOP = new Set([
  '一个', '一种', '一些', '这个', '那个', '这些', '那些', '这种', '那种', '什么', '怎么', '为什么',
  '我们', '你们', '他们', '她们', '它们', '自己', '大家', '别人', '东西', '事情', '问题', '地方',
  '时候', '现在', '以后', '以前', '可以', '可能', '需要', '应该', '能够', '已经', '正在', '还是',
  '就是', '不是', '没有', '因为', '所以', '但是', '如果', '虽然', '然后', '而且', '以及', '或者',
  '通过', '对于', '关于', '由于', '根据', '按照', '进行', '表示', '比较', '非常', '很多', '有些',
  '一点', '一下', '起来', '出来', '过来', '下来', '上去', '下去', '的话', '方面', '过程', '情况',
  '方式', '方法', '时间', '地方', '第一', '第二', '最后', '其中', '之间', '之后', '之前', '以上',
])

function chineseTerms(cn) {
  const cleaned = String(cn ?? '')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/^[A-Za-z][A-Za-z./\s]*\s+/, '')
  return [...new Set(cleaned
    .split(/[，,；;、/|（）()\s]+/)
    .map((part) => part.replace(/[^\u4e00-\u9fff]/g, ''))
    .filter((term) => term.length >= 2 && term.length <= 10 && !CN_STOP.has(term)))]
}

function buildChineseIndex(packData, enabled) {
  const index = new Map()
  for (const packId of enabled ?? []) {
    const pack = packData?.[packId]
    if (!pack?.words) continue
    for (const word of pack.words) {
      for (const term of chineseTerms(word.cn || word.sense)) {
        const entry = { w: word.w, ph: word.ph ?? '', pos: word.pos ?? '', cn: word.cn || word.sense || '', term, packId, rank: word.rank ?? 999999 }
        const previous = index.get(term)
        if (!previous || entry.rank < previous.rank) index.set(term, entry)
      }
    }
  }
  return index
}

function buildContextIndex(packData, enabled) {
  const index = new Map()
  const byWord = new Map()
  for (const packId of enabled ?? []) {
    const pack = packData?.[packId]
    if (!pack?.words) continue
    for (const word of pack.words) {
      if (!definitionUsable(word)) continue
      for (const term of chineseTerms(word.cn || word.sense)) {
        const list = index.get(term) ?? []
        if (list.length >= 8 || list.some((entry) => entry.w === word.w)) continue
        const entry = {
          w: word.w,
          ph: word.ph ?? '',
          pos: word.pos ?? '',
          cn: word.cn || word.sense || '',
          primarySense: primaryMeaningOf(word),
          senseZh: senseForTerm(word, term),
          definitionTerms: chineseTerms(word.cn || word.sense),
          term,
          packId,
          rank: word.rank ?? 999999,
        }
        list.push(entry)
        index.set(term, list)
        if (!byWord.has(word.w)) byWord.set(word.w, entry)
      }
    }
  }
  for (const [phrase, english, glossZh] of CONTEXT_PHRASES) {
    const entry = byWord.get(english)
    if (!entry || index.has(phrase)) continue
    index.set(phrase, [{ ...entry, term: phrase, senseZh: glossZh || senseForTerm(entry, phrase[0]) }])
  }
  return index
}

const CONTEXT_PHRASES = [
  ['看电影', 'watch', '观看'], ['看电视', 'watch', '观看'], ['看书', 'read', '阅读'], ['看医生', 'see', '看'],
  ['看起来', 'look', '看'], ['看比赛', 'watch', '观看'], ['看门', 'guard', '看门'],
  ['打电话', 'call', '打电话'], ['打球', 'play', '打球'], ['做饭', 'cook', '做饭'], ['开车', 'drive', '开车'],
  ['打开', 'open', '打开'], ['开会', 'meet', '开会'], ['睡觉', 'sleep', '睡觉'], ['回家', 'return', '回家'],
]

function isKnownByProfile(word, saved, profile) {
  if (profile?.pendingKnown?.has?.(word?.w)) return true
  if (saved?.excludedFromChat) return true
  if ((saved?.manualUnknown ?? 0) > 0) return false
  if (saved && isMasteredClient(saved)) return true
  return Number(word?.rank ?? 999999) <= Number(profile?.knownRank ?? 0)
}

function contextTerms(text) {
  const terms = new Set(chineseTerms(text))
  for (let i = 0; i < text.length - 1; i++) {
    const part = text.slice(i, i + 2)
    if (CJK_CHAR_RE.test(part[0]) && CJK_CHAR_RE.test(part[1])) terms.add(part)
  }
  return terms
}

function phraseCandidate(text, position, lookup) {
  for (const [phrase, english, glossZh] of CONTEXT_PHRASES) {
    if (!text.startsWith(phrase, position)) continue
    const list = lookup(phrase) ?? []
    const entry = list.find((item) => item.w === english)
    if (entry) return { phrase, entry: { ...entry, senseZh: glossZh || entry.senseZh } }
  }
  return null
}

function resolveContextualCandidate(term, candidates, context, profile = {}) {
  const visible = (candidates ?? []).filter((entry) => !isKnownByProfile(entry, profile.saved?.[entry.w], profile))
  if (visible.length === 0) return null
  if (visible.length === 1) {
    return { entry: visible[0], score: 1, reason: 'single-candidate' }
  }
  const terms = contextTerms(context)
  const englishWords = new Set(String(context).toLowerCase().match(/[a-z][a-z'-]*/g) ?? [])
  const scored = visible.map((entry) => {
    let score = 0
    for (const defTerm of entry.definitionTerms ?? []) {
      if (terms.has(defTerm)) score += defTerm.length >= 3 ? 5 : 3
    }
    if (englishWords.has(String(entry.w).toLowerCase())) score += 40
    return { entry, score }
  }).sort((a, b) => b.score - a.score || a.entry.rank - b.entry.rank)
  if (scored[0].score < 5) return null
  if (scored[1] && scored[0].score - scored[1].score < 3) return null
  return { ...scored[0], reason: 'context' }
}

function transformChineseText(text, index, max = 12, options = {}) {
  if (typeof max === 'object') { options = max; max = options.max ?? 12 }
  const mode = options.mode ?? 'replace'
  const profile = options.profile ?? {}
  const context = options.context ?? text
  const choices = options.choices ?? null
  const segments = []
  let plain = ''
  let replaced = 0
  const flush = () => {
    if (plain) segments.push({ type: 'text', text: plain })
    plain = ''
  }
  const lookup = (term) => {
    const raw = index.get(term)
    if (!raw) return []
    const list = Array.isArray(raw) ? raw : [raw]
    return list.filter((entry) => definitionUsable(entry))
  }
  const segmentStarts = new Set()
  const segmentEnds = new Set()
  if (CHINESE_SEGMENTER) {
    try {
      for (const part of CHINESE_SEGMENTER.segment(text)) {
        segmentStarts.add(part.index)
        segmentEnds.add(part.index + part.segment.length)
      }
    } catch { /* fall back to the old character scan */ }
  }
  const hasBoundaries = segmentStarts.size > 0
  for (let i = 0; i < text.length;) {
    const phrase = phraseCandidate(text, i, lookup)
    if (CJK_CHAR_RE.test(text[i]) && replaced < max && (!hasBoundaries || segmentStarts.has(i) || phrase)) {
      let found = null
      let consumed = null
      const phraseEndsAtBoundary = !phrase || !hasBoundaries || segmentEnds.has(i + phrase.phrase.length)
      const phraseChoice = phrase ? choices?.get?.(phrase.phrase) : null
      if (phrase && phraseEndsAtBoundary && (!phraseChoice || phrase.entry.w === phraseChoice) && !isKnownByProfile(phrase.entry, profile.saved?.[phrase.entry.w], profile)) {
        found = { term: phrase.phrase, entry: phrase.entry }
      } else if (phrase && phraseChoice) {
        const candidates = lookup(phrase.phrase) ?? []
        const chosen = candidates.find((entry) => entry.w === phraseChoice)
        if (chosen && !isKnownByProfile(chosen, profile.saved?.[chosen.w], profile)) found = { term: phrase.phrase, entry: chosen }
        else consumed = phrase.phrase
      } else if (phrase) {
        consumed = phrase.phrase
      } else {
        const limit = Math.min(10, text.length - i)
        for (let length = limit; length >= 2; length--) {
          if (hasBoundaries && !segmentEnds.has(i + length)) continue
          const term = text.slice(i, i + length)
          const candidates = lookup(term)
          if (candidates.length === 0) continue
          const selected = choices?.get?.(term)
          const selectedEntry = selected ? candidates.find((entry) => entry.w === selected) : null
          const resolved = selectedEntry && !isKnownByProfile(selectedEntry, profile.saved?.[selectedEntry.w], profile)
            ? { entry: selectedEntry }
            : resolveContextualCandidate(term, candidates, context, profile)
          if (resolved) { found = { term, entry: resolved.entry }; break }
          consumed = term
          break
        }
      }
      if (found) {
        flush()
        segments.push({
          type: 'word',
          text: mode === 'replace' ? found.entry.w : found.term,
          term: found.term,
          entry: found.entry,
          mode,
        })
        replaced++
        i += found.term.length
        continue
      }
      if (consumed) {
        plain += consumed
        i += consumed.length
        continue
      }
    }
    plain += text[i]
    i++
  }
  flush()
  return segments
}

function replacementState(saved, t = fallbackT) {
  if (!saved) return { key: 'new', label: t('stateNew') }
  if ((saved.manualUnknown ?? 0) > 0) return { key: 'learning', label: t('stateLearning') }
  if (isStubbornClient(saved)) return { key: 'stubborn', label: t('stateStubborn') }
  if (isMasteredClient(saved)) return { key: 'mastered', label: t('stateMastered') }
  if (isFamiliarClient(saved)) return { key: 'familiar', label: t('stateFamiliar') }
  if ((saved.srs?.again ?? 0) > 0) return { key: 'learning', label: t('stateLearning') }
  return { key: 'learning', label: t('stateJustAdded') }
}

function replacementTip(entry, saved, t = fallbackT) {
  const state = replacementState(saved, t)
  const heat = wordHeat(saved)
  const attempts = heat.attempts
  const stats = attempts > 0 ? ` · ${t('tipPractice')}${attempts} ${t('tipErrors')}${heat.errors}` : ''
  const manual = heat.manualUnknown > 0 ? ` · ${t('tipManualUnknown')} ${heat.manualUnknown}` : ''
  return `${entry.senseZh || entry.term} ${entry.pos || t('tipPosFallback')}\n${entry.ph ? `/${entry.ph}/` : ''}\n${entry.w} · ${state.label} · ${t(HEAT_I18N[heat.level])}${stats}${manual}\n${saved ? t('tipAdded') : t('tipAdd')}`
}

function formatConversationMeta(snapshot, t = fallbackT) {
  const settings = snapshot?.state?.settings ?? {}
  const summary = snapshot?.summary ?? {}
  const graded = Number(summary.todayGraded) || 0
  const cap = Number(settings.daily?.reviewCap) || 25
  const due = Number(summary.dueCount) || 0
  const parts = [graded > 0 ? `${t('todayMeta')} ${graded}/${cap}` : t('notReviewed'), `${t('dueMeta')} ${due}`]
  const today = dayKey()
  const exam = (Array.isArray(settings.examDates) ? settings.examDates : [])
    .filter((item) => item && item.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))[0]
  if (exam) {
    const days = daysBetween(today, exam.date)
    parts.push(days <= 0 ? `${t('examToday')}${exam.name}` : `${exam.name} ${exam.date.slice(5)} · ${days}${t('daysUnit')}`)
  }
  return parts.join(' · ')
}

const conversationVeilOverrides = new Map()
let activeVeil = null

function conversationVeilEnabled(sessionId, snapshot) {
  if (sessionId && conversationVeilOverrides.has(sessionId)) return conversationVeilOverrides.get(sessionId) === true
  return snapshot?.state?.settings?.enabled === true
}

function setConversationVeilOverride(sessionId, enabled) {
  if (!sessionId) return
  conversationVeilOverrides.set(sessionId, enabled === true)
  activeVeil?.refresh()
}

function clearConversationVeilOverride(sessionId) {
  if (!sessionId) return
  conversationVeilOverrides.delete(sessionId)
  activeVeil?.refresh()
}

class ConversationTextVeil {
  constructor(appStore, t = fallbackT) {
    this.app = appStore
    this.t = t
    this.index = new Map()
    this.contextIndex = new Map()
    this.entryByWord = new Map()
    this.dictionaryKey = ''
    this.renderKey = ''
    this.settings = {}
    this.state = null
    this.globalEnabled = false
    this.pendingAdds = new Set()
    this.pendingUnknown = new Map()
    this.pendingManual = new Map()
    this.pendingKnown = new Set()
    this.lastKnown = null
    this.wordMenu = null
    this.rowChoices = new WeakMap()
    this.refinedRows = new WeakSet()
    this.refineCalls = 0
    this.spanEntries = new WeakMap()
    this.observer = null
    this.unsubscribe = null
    this.scheduled = false
    this.scanning = false
    this.started = false
    this.disposed = false
    this.tip = null
    this.tipTarget = null
    this.onClick = this.onClick.bind(this)
    this.onContextMenu = this.onContextMenu.bind(this)
    this.onKeyDown = this.onKeyDown.bind(this)
    this.onPointerOver = this.onPointerOver.bind(this)
    this.onPointerOut = this.onPointerOut.bind(this)
    this.onFocusIn = this.onFocusIn.bind(this)
    this.onFocusOut = this.onFocusOut.bind(this)
    this.onScroll = this.onScroll.bind(this)
    this.onResize = this.onResize.bind(this)
  }

  start() {
    if (typeof document === 'undefined' || !document.body) return () => {}
    this.disposed = false
    this.started = true
    this.unsubscribe = this.app.subscribe(() => this.sync())
    this.observer = new MutationObserver(() => this.schedule())
    this.observer.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['data-streaming', 'data-chat-flow-kind', 'data-conversation-session'],
    })
    document.addEventListener('click', this.onClick, true)
    document.addEventListener('contextmenu', this.onContextMenu, true)
    document.addEventListener('keydown', this.onKeyDown, true)
    document.addEventListener('mouseover', this.onPointerOver, true)
    document.addEventListener('mouseout', this.onPointerOut, true)
    document.addEventListener('focusin', this.onFocusIn, true)
    document.addEventListener('focusout', this.onFocusOut, true)
    document.addEventListener('scroll', this.onScroll, true)
    window.addEventListener('resize', this.onResize)
    this.sync()
    return () => this.dispose()
  }

  refresh() {
    this.sync()
  }

  sync() {
    const snapshot = this.app.getSnapshot()
    const settings = snapshot.state?.settings ?? {}
    this.state = snapshot.state
    this.settings = settings
    this.globalEnabled = settings.enabled === true
    const enabled = settings.packs?.enabled ?? []
    const renderKey = [
      settings.veil?.display ?? 'gloss',
      settings.veil?.maxPerBlock ?? 2,
      settings.veil?.vocab?.knownRank ?? 1000,
      settings.veil?.refine?.enabled === true ? 'refine' : 'local',
      settings.veil?.refine?.provider ?? '',
      settings.veil?.refine?.model ?? '',
    ].join('|')
    if (renderKey !== this.renderKey) {
      this.renderKey = renderKey
      this.rowChoices = new WeakMap()
      this.refinedRows = new WeakSet()
      this.restore(document)
    }
    const packKey = enabled.map((id) => {
      const pack = snapshot.packData?.[id]
      return `${id}:${pack?.version ?? ''}:${pack?.wordCount ?? pack?.words?.length ?? 0}`
    }).join('|')
    if (packKey !== this.dictionaryKey) {
      this.dictionaryKey = packKey
      this.index = buildChineseIndex(snapshot.packData, enabled)
      this.contextIndex = buildContextIndex(snapshot.packData, enabled)
      this.entryByWord = new Map()
      for (const list of this.contextIndex.values()) {
        for (const entry of list) if (!this.entryByWord.has(entry.w)) this.entryByWord.set(entry.w, entry)
      }
      this.restore(document)
    }
    for (const word of this.pendingAdds) {
      if (this.state?.words?.[word]) this.pendingAdds.delete(word)
    }
    for (const word of this.pendingKnown) {
      if (this.state?.words?.[word]?.excludedFromChat) this.pendingKnown.delete(word)
    }
    this.refreshStates()
    this.schedule()
  }

  effectiveSavedWord(word) {
    if (this.pendingKnown.has(word)) return { w: word, excludedFromChat: true, srs: {} }
    const saved = this.state?.words?.[word]
    const bump = this.pendingUnknown.get(word) ?? 0
    const base = saved ?? (this.pendingAdds.has(word) ? { w: word, srs: {} } : null)
    if (!base) return null
    if (this.pendingManual.has(word)) return { ...base, manualUnknown: this.pendingManual.get(word) }
    if (bump <= 0) return base
    return { ...base, manualUnknown: Math.min(5, (base.manualUnknown ?? 0) + bump) }
  }

  entryForWord(word) {
    return this.entryByWord.get(word) ?? null
  }

  schedule() {
    if (this.disposed || this.scheduled) return
    this.scheduled = true
    const run = () => {
      this.scheduled = false
      this.scan()
    }
    if (typeof queueMicrotask === 'function') queueMicrotask(run)
    else Promise.resolve().then(run)
  }

  isEnabled(sessionId) {
    return conversationVeilEnabled(sessionId, this.app.getSnapshot())
  }

  scan() {
    if (this.disposed || this.scanning) return
    this.scanning = true
    this.refineCalls = 0
    try {
      const containers = document.querySelectorAll('[data-conversation-content]')
      if (containers.length === 0) {
        if (!this.globalEnabled) { this.restore(document); return }
        if (this.index.size === 0) return
        this.scanRows(document)
        return
      }
      for (const container of containers) {
        const sessionId = container.getAttribute('data-conversation-session') || ''
        if (!this.isEnabled(sessionId)) {
          this.restore(container)
          continue
        }
        if (this.index.size === 0) continue
        this.scanRows(container)
      }
    } finally {
      this.scanning = false
    }
  }

  scanRows(root) {
    const rows = root.querySelectorAll('[data-chat-flow-kind="assistant-step"]')
    for (const row of rows) {
      if (row.getAttribute('data-chat-group-part') === 'reasoning') continue
      if (row.querySelector('[data-streaming]')) continue
      this.transformRow(row)
      void this.refineRow(row)
    }
  }

  async refineRow(row) {
    const refine = this.settings.veil?.refine
    if (!refine?.enabled || !refine.provider || !refine.model || this.refinedRows.has(row)) return
    const limit = Math.max(1, Math.min(4, Number(refine.maxSentencesPerReply) || 2))
    if (this.refineCalls >= limit) return
    this.refinedRows.add(row)
    const text = String(row.textContent ?? '')
    if (text.length < 2) return
    const candidates = []
    for (const [term, list] of this.contextIndex) {
      if (!text.includes(term) || list.length < 2) continue
      for (const entry of list.slice(0, 4)) {
        candidates.push({ term, w: entry.w, senseZh: entry.senseZh })
        if (candidates.length >= 12) break
      }
      if (candidates.length >= 12) break
    }
    if (candidates.length === 0) return
    this.refineCalls++
    try {
      const result = await api('/sense', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          sentence: text.slice(0, 1600),
          candidates,
          provider: refine.provider,
          model: refine.model,
        }),
      })
      const choices = new Map()
      for (const [term, word] of Object.entries(result?.choices ?? {})) {
        if (typeof word === 'string') choices.set(term, word)
      }
      const container = row.closest?.('[data-conversation-content]')
      const sessionId = container?.getAttribute?.('data-conversation-session') || ''
      const stillEnabled = this.settings.veil?.refine?.enabled === true
        && this.settings.veil?.refine?.provider === refine.provider
        && this.settings.veil?.refine?.model === refine.model
      if (this.disposed || !row.isConnected || !this.isEnabled(sessionId) || !stillEnabled) {
        this.restore(row)
        return
      }
      this.rowChoices.set(row, choices)
      this.restore(row)
      this.transformRow(row)
    } catch { /* local fallback is already rendered */ }
  }

  shouldSkip(node, row) {
    let element = node.parentElement
    while (element && element !== row) {
      if (element.matches?.('pre,code,script,style,textarea,input,button,a,.cwb-enword,[data-text-interaction-exclude],[data-variant],[data-chat-group-part="reasoning"]')) return true
      element = element.parentElement
    }
    return false
  }

  transformRow(row) {
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode()) {
      const node = walker.currentNode
      if (!node.nodeValue || !CJK_CHAR_RE.test(node.nodeValue) || this.shouldSkip(node, row)) continue
      nodes.push(node)
    }
    const mode = this.settings.veil?.display ?? 'replace'
    const perBlock = Number(this.settings.veil?.maxPerBlock ?? 2)
    const profile = {
      knownRank: Number(this.settings.veil?.vocab?.knownRank ?? 1000),
      saved: this.state?.words ?? {},
      pendingKnown: this.pendingKnown,
    }
    const used = new Map()
    for (const node of nodes) {
      const block = node.parentElement?.closest?.('p,li,blockquote') ?? row
      const already = used.get(block) ?? 0
      const budget = Math.max(0, perBlock - already)
      if (budget <= 0) continue
      const context = block.textContent || node.nodeValue
      const segments = transformChineseText(node.nodeValue, this.contextIndex, budget, { mode, profile, context, choices: this.rowChoices.get(row) ?? null })
      const words = segments.filter((segment) => segment.type === 'word').length
      if (words === 0) continue
      const fragment = document.createDocumentFragment()
      for (const segment of segments) {
        if (segment.type === 'text') {
          fragment.appendChild(document.createTextNode(segment.text))
          continue
        }
        const span = document.createElement('span')
        span.className = 'cwb-enword'
        span.tabIndex = 0
        span.setAttribute('role', 'button')
        span.dataset.cwbWord = segment.entry.w
        span.dataset.cwbOriginal = segment.term
        span.dataset.cwbMode = segment.mode
        span.textContent = segment.mode === 'replace' ? segment.entry.w : segment.term
        if (segment.mode === 'gloss') {
          const gloss = document.createElement('span')
          gloss.className = 'cwb-gloss'
          gloss.textContent = ` ${segment.entry.w}`
          span.appendChild(gloss)
        }
        this.decorateSpan(span, segment.entry)
        this.spanEntries.set(span, segment.entry)
        fragment.appendChild(span)
      }
      node.parentNode?.replaceChild(fragment, node)
      used.set(block, already + words)
    }
  }

  decorateSpan(span, entry) {
    const saved = this.effectiveSavedWord(entry.w)
    const state = replacementState(saved, this.t)
    const heat = wordHeat(saved)
    span.dataset.cwbState = state.key
    span.dataset.cwbHeat = heat.level
    span.dataset.cwbTip = replacementTip(entry, saved, this.t)
    span.setAttribute('aria-label', `${entry.term} ${entry.w} ${entry.pos || ''} · ${state.label} · ${this.t(HEAT_I18N[heat.level])}`)
  }

  refreshStates() {
    if (typeof document === 'undefined') return
    for (const span of [...document.querySelectorAll('.cwb-enword')]) {
      const word = span.dataset.cwbWord
      if (this.state?.words?.[word]?.excludedFromChat) {
        span.replaceWith(document.createTextNode(span.dataset.cwbOriginal ?? span.textContent ?? ''))
        continue
      }
      const entry = this.spanEntries.get(span) ?? this.entryForWord(word)
      if (!entry) continue
      this.decorateSpan(span, entry)
    }
    if (this.tipTarget && !this.tipTarget.isConnected) this.hideTip()
    if (this.tipTarget?.isConnected) this.showTip(this.tipTarget)
  }

  tipLine(className, tag = 'div') {
    const element = document.createElement(tag)
    element.className = className
    return element
  }

  showTip(span) {
    if (typeof document === 'undefined' || !span?.isConnected) return
    const entry = this.spanEntries.get(span) ?? this.entryForWord(span.dataset.cwbWord)
    if (!entry) return
    this.ensureTip()
    const saved = this.effectiveSavedWord(entry.w)
    const state = replacementState(saved, this.t)
    const heat = wordHeat(saved)
    const head = this.tipLine('cwb-tipHead')
    const cn = document.createElement('strong')
    cn.className = 'cwb-tipCn'
    cn.textContent = entry.senseZh || entry.term
    const pos = document.createElement('span')
    pos.className = 'cwb-tipPos'
    pos.textContent = entry.pos || this.t('tipPosFallback')
    head.append(cn, pos)
    const phonetic = this.tipLine('cwb-tipPhonetic')
    phonetic.textContent = entry.ph ? `/${entry.ph}/` : ''
    const word = this.tipLine('cwb-tipWord')
    word.textContent = `${entry.w} · ${state.label} · ${this.t(HEAT_I18N[heat.level])}${heat.attempts > 0 ? ` · ${this.t('tipPractice')}${heat.attempts} ${this.t('tipErrors')}${heat.errors}` : ''}${heat.manualUnknown > 0 ? ` · ${this.t('tipManualUnknown')} ${heat.manualUnknown}` : ''}`
    const actions = document.createElement('div')
    actions.className = 'cwb-tipActions'
    const bump = document.createElement('button')
    bump.type = 'button'
    bump.className = 'cwb-tipButton'
    bump.dataset.cwbAction = 'unknown'
    bump.dataset.cwbWord = entry.w
    bump.textContent = this.t('markUnknown')
    const known = document.createElement('button')
    known.type = 'button'
    known.className = 'cwb-tipButton'
    known.dataset.cwbAction = 'known'
    known.dataset.cwbWord = entry.w
    known.textContent = this.t('markKnown')
    actions.append(bump, known)
    if (!saved) {
      const add = document.createElement('span')
      add.className = 'cwb-tipHint'
      add.textContent = this.t('tipAdd')
      actions.append(add)
    }
    this.tip.replaceChildren(head, phonetic, word, actions)
    this.tip.dataset.heat = heat.level
    this.tip.hidden = false
    this.tipTarget = span
    span.setAttribute('aria-describedby', 'cwb-word-tip')
    this.positionTip(span)
  }

  ensureTip() {
    if (this.tip?.isConnected) return
    this.tip?.remove()
    this.tip = null
    const tip = document.createElement('div')
    tip.id = 'cwb-word-tip'
    tip.className = 'cwb-wordTip'
    tip.setAttribute('role', 'tooltip')
    tip.hidden = true
    tip.addEventListener('pointerleave', () => this.hideTip())
    document.body.appendChild(tip)
    this.tip = tip
  }

  positionTip(span) {
    if (!this.tip) return
    const rect = span.getBoundingClientRect()
    const tipRect = this.tip.getBoundingClientRect()
    const margin = 8
    const spaceAbove = rect.top
    const spaceBelow = window.innerHeight - rect.bottom
    const above = spaceAbove >= tipRect.height + margin && spaceAbove >= spaceBelow
    const rawTop = above ? rect.top - tipRect.height - margin : rect.bottom + margin
    const top = Math.max(margin, Math.min(rawTop, window.innerHeight - tipRect.height - margin))
    const left = Math.max(margin, Math.min(rect.left, window.innerWidth - tipRect.width - margin))
    this.tip.style.top = `${Math.round(top)}px`
    this.tip.style.left = `${Math.round(left)}px`
    this.tip.dataset.placement = above ? 'above' : 'below'
  }

  hideTip() {
    if (this.tipTarget) this.tipTarget.removeAttribute('aria-describedby')
    this.tipTarget = null
    if (this.tip) this.tip.hidden = true
  }

  showWordMenu(span, x, y) {
    if (typeof document === 'undefined' || !span?.isConnected) return
    const entry = this.spanEntries.get(span) ?? this.entryForWord(span.dataset.cwbWord)
    if (!entry) return
    this.hideTip()
    this.hideWordMenu()
    const saved = this.state?.words?.[entry.w]
    const current = this.pendingManual.has(entry.w)
      ? this.pendingManual.get(entry.w)
      : Number(saved?.manualUnknown) || 0
    const menu = document.createElement('div')
    menu.className = 'cwb-wordMenu'
    menu.setAttribute('role', 'menu')
    const addItem = (label, action, disabled = false) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'cwb-wordMenuItem'
      button.setAttribute('role', 'menuitem')
      button.dataset.cwbMenuAction = action
      button.dataset.cwbWord = entry.w
      button.textContent = label
      button.disabled = disabled
      menu.appendChild(button)
    }
    addItem(this.t('menuManualLower'), 'manual-lower', !saved || current <= 0)
    addItem(this.t('menuManualReset'), 'manual-reset', !saved || current === 0)
    if (this.lastKnown) {
      addItem(this.t('menuUndoKnownWord').replace('{w}', this.lastKnown.w), 'undo-known')
    }
    if (!saved) {
      const hint = document.createElement('div')
      hint.className = 'cwb-wordMenuHint'
      hint.textContent = this.t('tipAdd')
      menu.appendChild(hint)
    }
    document.body.appendChild(menu)
    const rect = menu.getBoundingClientRect()
    const margin = 8
    menu.style.left = `${Math.round(Math.max(margin, Math.min(x, window.innerWidth - rect.width - margin)))}px`
    menu.style.top = `${Math.round(Math.max(margin, Math.min(y, window.innerHeight - rect.height - margin)))}px`
    this.wordMenu = menu
  }

  hideWordMenu() {
    this.wordMenu?.remove()
    this.wordMenu = null
  }

  handleWordMenuAction(button) {
    if (!button) return
    const word = button.dataset.cwbWord
    const action = button.dataset.cwbMenuAction
    this.hideWordMenu()
    if (action === 'manual-lower') this.adjustManual(word, -1)
    else if (action === 'manual-reset') this.adjustManual(word, 0)
    else if (action === 'undo-known') this.undoLastKnown()
  }

  adjustManual(word, delta) {
    const saved = this.state?.words?.[word]
    if (!saved) return
    const current = this.pendingManual.has(word) ? this.pendingManual.get(word) : (Number(saved.manualUnknown) || 0)
    const next = Math.max(0, Math.min(5, delta === 0 ? 0 : current + delta))
    if (next === current) return
    this.pendingManual.set(word, next)
    this.refreshStates()
    void this.app.send('updateWord', { w: word, manualUnknown: next }).then(() => {
      this.pendingManual.delete(word)
      this.refreshStates()
    }).catch(() => {
      this.pendingManual.delete(word)
      this.refreshStates()
    })
  }

  undoLastKnown() {
    const known = this.lastKnown
    if (!known) return
    this.lastKnown = null
    this.hideWordMenu()
    void (async () => {
      try {
        await this.app.send('setKnown', { w: known.w, known: false })
        if (known.manualUnknown > 0) await this.app.send('updateWord', { w: known.w, manualUnknown: known.manualUnknown })
      } catch {
        this.lastKnown = known
      }
    })()
  }

  restore(root = document) {
    if (typeof document === 'undefined' || !root) return
    if (this.tipTarget && root.contains?.(this.tipTarget)) this.hideTip()
    for (const span of root.querySelectorAll('.cwb-enword')) {
      span.removeAttribute('aria-describedby')
      span.replaceWith(document.createTextNode(span.dataset.cwbOriginal ?? span.textContent ?? ''))
    }
  }

  onClick(event) {
    const menuAction = event.target?.closest?.('[data-cwb-menu-action]')
    if (menuAction) {
      event.preventDefault()
      event.stopPropagation()
      this.handleWordMenuAction(menuAction)
      return
    }
    if (this.wordMenu && !this.wordMenu.contains(event.target)) this.hideWordMenu()
    const action = event.target?.closest?.('[data-cwb-action]')
    if (action) {
      event.preventDefault()
      event.stopPropagation()
      const word = action.dataset.cwbWord
      if (action.dataset.cwbAction === 'known') this.markKnown(word)
      else this.markUnfamiliar(word)
      return
    }
    const span = event.target?.closest?.('.cwb-enword')
    if (!span) return
    event.preventDefault()
    event.stopPropagation()
    this.markUnfamiliar(span.dataset.cwbWord)
  }

  onContextMenu(event) {
    const span = event.target?.closest?.('.cwb-enword')
    if (!span) return
    event.preventDefault()
    event.stopPropagation()
    this.showWordMenu(span, event.clientX, event.clientY)
  }

  onKeyDown(event) {
    if (event.key === 'Escape') {
      this.hideWordMenu()
      this.hideTip()
      return
    }
    if (event.key !== 'Enter' && event.key !== ' ') return
    const span = event.target?.closest?.('.cwb-enword')
    if (!span) return
    event.preventDefault()
    this.markUnfamiliar(span.dataset.cwbWord)
  }

  onPointerOver(event) {
    const span = event.target?.closest?.('.cwb-enword')
    if (!span || span === this.tipTarget) return
    this.showTip(span)
  }

  onPointerOut(event) {
    const span = event.target?.closest?.('.cwb-enword')
    if (!span) return
    if (event.relatedTarget && (span.contains(event.relatedTarget) || this.tip?.contains?.(event.relatedTarget))) return
    this.hideTip()
  }

  onFocusIn(event) {
    const span = event.target?.closest?.('.cwb-enword')
    if (span) this.showTip(span)
  }

  onFocusOut(event) {
    const span = event.target?.closest?.('.cwb-enword')
    if (span && span === this.tipTarget) this.hideTip()
  }

  onScroll() {
    this.hideWordMenu()
    this.hideTip()
  }

  onResize() {
    this.hideWordMenu()
    this.hideTip()
  }

  markUnfamiliar(word) {
    if (!word) return
    this.pendingAdds.add(word)
    this.pendingUnknown.set(word, Math.min(5, (this.pendingUnknown.get(word) ?? 0) + 1))
    this.refreshStates()
    void this.app.send('markUnfamiliar', { w: word }).then(() => {
      this.pendingUnknown.delete(word)
      this.pendingAdds.delete(word)
      this.refreshStates()
    }).catch(() => {
      this.pendingUnknown.delete(word)
      this.pendingAdds.delete(word)
      this.refreshStates()
    })
  }

  restoreWord(word) {
    for (const span of document.querySelectorAll('.cwb-enword')) {
      if (span.dataset.cwbWord !== word) continue
      span.replaceWith(document.createTextNode(span.dataset.cwbOriginal ?? span.textContent ?? ''))
    }
  }

  markKnown(word) {
    if (!word) return
    const saved = this.effectiveSavedWord(word) ?? this.state?.words?.[word]
    this.lastKnown = { w: word, manualUnknown: Number(saved?.manualUnknown) || 0 }
    this.pendingKnown.add(word)
    this.hideTip()
    this.hideWordMenu()
    this.restoreWord(word)
    this.schedule()
    void this.app.send('setKnown', { w: word, known: true }).then(() => {
      this.pendingKnown.delete(word)
      this.refreshStates()
    }).catch(() => {
      this.pendingKnown.delete(word)
      this.lastKnown = null
      this.schedule()
    })
  }

  dispose() {
    this.disposed = true
    if (this.observer) this.observer.disconnect()
    if (this.unsubscribe) this.unsubscribe()
    if (typeof document !== 'undefined') {
      document.removeEventListener('click', this.onClick, true)
      document.removeEventListener('contextmenu', this.onContextMenu, true)
      document.removeEventListener('keydown', this.onKeyDown, true)
      document.removeEventListener('mouseover', this.onPointerOver, true)
      document.removeEventListener('mouseout', this.onPointerOut, true)
      document.removeEventListener('focusin', this.onFocusIn, true)
      document.removeEventListener('focusout', this.onFocusOut, true)
      document.removeEventListener('scroll', this.onScroll, true)
      window.removeEventListener('resize', this.onResize)
      this.hideWordMenu()
      this.restore(document)
      this.tip?.remove()
      this.tip = null
    }
  }
}

function ConversationVeilHeader({ sessionId, t = fallbackT }) {
  const snapshot = useApp()
  const [, setRevision] = useState(0)
  if (!sessionId) return null
  const globalEnabled = snapshot?.state?.settings?.enabled === true
  const override = conversationVeilOverrides.get(sessionId)
  const enabled = override === undefined ? globalEnabled : override
  const meta = formatConversationMeta(snapshot, t)
  return h('div', { className: 'cwb-headerVeil', 'data-cwb-session': sessionId },
    h(Switch, {
      checked: enabled,
      label: t('conversationVeilShort'),
      title: t('conversationVeilHint'),
      ariaLabel: t('conversationVeil'),
      onChange: (checked) => {
        setConversationVeilOverride(sessionId, checked)
        setRevision((value) => value + 1)
      },
    }),
    h('span', { className: 'cwb-headerMeta', title: meta }, meta))
}

function OffPage({ t, snapshot }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const enable = async (checked) => {
    if (!checked || busy) return
    setBusy(true)
    setError('')
    try {
      await app.send('updateSettings', { enabled: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setBusy(false)
    }
  }
  const pack = snapshot.packs?.find((item) => item.id === snapshot.state?.settings?.packs?.primary)
  return h('div', { className: 'cwb-page' }, h('div', { className: 'cwb-shell' },
    h('header', { className: 'cwb-header' },
      h(BrandHeading, { title: t('title'), subtitle: t('offTitle') })),
    h('section', { className: 'cwb-card' },
      h('div', { className: 'cwb-switchRow' },
        h('div', null,
          h('strong', null, t('enablePlugin')),
          h('div', { className: 'cwb-hint' }, t('offHint')),
          pack ? h('div', { className: 'cwb-hint' }, `${t('exam')}: ${pack.name}`) : null),
        h(Switch, { checked: false, disabled: busy, label: busy ? t('working') : t('turnOn'), onChange: enable }))),
    error ? h('div', { className: 'cwb-error' }, error) : null))
}

let shellTab = 'today'

function Shell({ t, snapshot }) {
  const [tab, setTabState] = useState(shellTab)
  const setTab = (next) => { shellTab = next; setTabState(next) }
  const [quizAuto, setQuizAuto] = useState(false)
  const [busy, setBusy] = useState('')
  const settings = snapshot.state?.settings ?? {}
  const packs = snapshot.packs ?? []
  const primary = settings.packs?.primary ?? ''
  const refineWarn = refineNeedsConfig(settings)
  const switchPack = async (id) => {
    if (busy || id === primary) return
    setBusy(`pack-${id}`)
    try { await app.send('updateSettings', { packs: { enabled: [id], primary: id } }) } catch { /* app surfaces the error */ } finally { setBusy('') }
  }
  const turnOff = async (checked) => {
    if (checked || busy) return
    setBusy('off')
    try { await app.send('updateSettings', { enabled: false }) } catch { /* app surfaces the error */ } finally { setBusy('') }
  }
  const goRefine = () => {
    setTab('settings')
    window.setTimeout(() => {
      const target = document.getElementById('cwb-refine-section')
      if (!target) return
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
      target.classList.add('cwb-highlight')
      document.getElementById('cwb-refine-provider')?.focus?.({ preventScroll: true })
      window.setTimeout(() => target.classList.remove('cwb-highlight'), 1800)
    }, 60)
  }
  return h('div', { className: 'cwb-shell' },
    h('header', { className: 'cwb-header' },
      h('div', { className: 'cwb-titleRow' },
        h(BrandHeading, { title: t('title'), subtitle: t('subtitle') }),
        h('div', { className: 'cwb-headerTools' },
          refineWarn ? h('button', {
            type: 'button',
            className: 'cwb-warnChip',
            title: t('refineNeedsConfigHint'),
            onClick: goRefine,
          }, h('span', { className: 'cwb-warnDot', 'aria-hidden': 'true' }), t('refineNeedsConfig')) : null,
          h('span', { className: 'cwb-status', 'data-on': snapshot.connected ? 'true' : 'false' },
            h('span', { className: 'cwb-statusDot', 'aria-hidden': 'true' }),
            snapshot.connected ? t('connected') : t('disconnected')),
          h(Switch, { checked: true, disabled: Boolean(busy), label: t('enabledOn'), onChange: turnOff }))),
      h('div', { className: 'cwb-examSwitch' },
        h('span', { className: 'cwb-label' }, t('exam')),
        packs.map((pack) => h('button', {
          key: pack.id,
          type: 'button',
          className: 'cwb-btn',
          'data-active': primary === pack.id ? 'true' : 'false',
          disabled: Boolean(busy),
          title: t('examSwitchHint'),
          onClick: () => { void switchPack(pack.id) },
        }, pack.name))),
      snapshot.error ? h('div', { className: 'cwb-error' }, snapshot.error) : null,
      h(BadgeChip, { t, snapshot })),
    h('nav', { className: 'cwb-tabs', role: 'tablist' }, ['today', 'wordbook', 'quiz', 'settings'].map((key) => h('button', {
      key,
      type: 'button',
      role: 'tab',
      'aria-selected': tab === key ? 'true' : 'false',
      className: 'cwb-tab',
      'data-active': tab === key ? 'true' : 'false',
      onClick: () => setTab(key),
    }, t(key)))),
    tab === 'today' ? h(TodayTab, { t, snapshot, onStart: () => { setQuizAuto(true); setTab('quiz') } })
      : tab === 'wordbook' ? h(WordbookTab, { t, snapshot })
        : tab === 'quiz' ? h(QuizTab, { t, snapshot, autoStart: quizAuto, onAutoStartConsumed: () => setQuizAuto(false), onBack: () => setTab('today') })
          : h(SettingsTab, { t, snapshot }))
}

function WordbookPage(props) {
  const t = typeof props?.t === 'function' ? props.t : fallbackT
  const snapshot = useApp()
  useEffect(() => { try { badge?.markOpened() } catch { /* ignore */ } }, [])
  if (!snapshot) {
    return h('div', { className: 'cwb-page' }, h('div', { className: 'cwb-shell' }, h('div', { className: 'cwb-empty' }, t('loading'))))
  }
  if (snapshot.loading && !snapshot.state) {
    return h('div', { className: 'cwb-page' }, h('div', { className: 'cwb-shell' }, h('div', { className: 'cwb-empty' }, t('loading'))))
  }
  if (!snapshot.state) {
    return h('div', { className: 'cwb-page' }, h('div', { className: 'cwb-shell' },
      h('header', { className: 'cwb-header' }, h(BrandHeading, { title: t('title') })),
      h('section', { className: 'cwb-card' },
        h('p', null, t('connectFailed')),
        snapshot.error ? h('div', { className: 'cwb-error' }, snapshot.error) : null,
        h('div', { className: 'cwb-actions' }, h('button', { className: 'cwb-btn cwb-btnPrimary', type: 'button', onClick: () => { void app?.refresh().catch(() => {}) } }, t('retry'))))))
  }
  if (!snapshot.state.settings?.onboardingDone) {
    return h('div', { className: 'cwb-page' }, h(Onboarding, { t, snapshot }))
  }
  if (snapshot.state.settings.enabled === false) {
    return h(OffPage, { t, snapshot })
  }
  return h('div', { className: 'cwb-page' }, h(Shell, { t, snapshot }))
}

const inject = ['slots', 'locale', 'layout']

function apply(ctx) {
  try {
    app = new AppStore()
    badge = new BadgeStore(app)
    if (globalThis.__CWB_FIXTURE__) globalThis.__CWB_TEST__ = {
      app, badge, DICTS, dayKey, buildQuestion, isProductionCorrect, meaningOf,
      buildChineseIndex, transformChineseText, ConversationTextVeil,
      buildContextIndex, resolveContextualCandidate, buildVocabularyTest,
      scoreVocabularyTest, definitionUsable, primaryMeaningOf, senseForTerm,
      CONTEXT_PHRASES, VocabularyCard, Onboarding, SettingsTab,
      sortWordbook, wordMasteryScore, wordErrorScore, WORD_SORT_OPTIONS,
      refineNeedsConfig,
      ConversationVeilHeader,
      wordHeat, formatConversationMeta, conversationVeilEnabled, setConversationVeilOverride,
      clearConversationVeilOverride, conversationVeilOverrides,
    }

    ctx.effect(() => injectStyles(), 'dsh-word-veil: styles')
    ctx.effect(() => ctx.locale.register(NS, DICTS), 'dsh-word-veil: dictionaries')
    const t = ctx.locale.bind(NS)

    ctx.slots.inject('main', () => ctx.slots.register({
      name: 'main',
      key: PANEL_ID,
      locale: NS,
    }, WordbookPage))

    ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
      name: 'sidebar.panellist',
      id: PANEL_ID,
      order: 20,
      label: () => t('panel'),
      locale: NS,
    }, PanelIcon))

    ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
      name: 'conversation.session.header.actions',
      id: 'word-veil-conversation-veil',
      // Native preset is -10, subagent 10, background jobs 20; keep the plugin at the end.
      order: 100,
      locale: NS,
      inject: (sessionId) => ({ sessionId }),
    }, ConversationVeilHeader))

    ctx.effect(() => {
      void app.start().catch(() => {})
      return () => app.dispose()
    }, 'dsh-word-veil: boot sync')

    ctx.effect(() => {
      const veil = new ConversationTextVeil(app, t)
      activeVeil = veil
      const stop = veil.start()
      return () => {
        if (activeVeil === veil) activeVeil = null
        stop()
      }
    }, 'dsh-word-veil: conversation text veil')

    ctx.effect(() => badge.start(ctx.layout), 'dsh-word-veil: pending dot')
  } catch (error) {
    try { console.error('[dsh-word-veil] apply failed:', error) } catch { /* ignore */ }
  }
}

return { inject, apply }

#!/usr/bin/env node
/**
 * Read-only definition audit. It does not rewrite packs or definitions.
 * Output is intentionally aggregate + a capped sample; the wordbook keeps
 * every entry, but the runtime excludes `blocked` rows from teaching.
 */
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const packsDir = join(ROOT, 'packs')
const definitionsPath = join(packsDir, 'definitions.json')
const definitions = existsSync(definitionsPath)
  ? JSON.parse(readFileSync(definitionsPath, 'utf8'))
  : { words: {} }

function usable(cn) {
  const text = String(cn ?? '').trim()
  return /[\u4e00-\u9fff]/.test(text) && !/[<>]/.test(text) && !/https?:\/\//i.test(text)
}

const index = JSON.parse(readFileSync(join(packsDir, 'index.json'), 'utf8'))
let total = 0
let blocked = 0
const sample = []
for (const meta of index) {
  const data = JSON.parse(readFileSync(join(packsDir, meta.file), 'utf8'))
  for (const word of data.words ?? []) {
    total++
    const override = definitions.words?.[word.w]
    const status = override?.status === 'blocked' || (override ? !usable(override.cn) : !usable(word.cn))
      ? 'blocked'
      : override ? 'reviewed' : 'verified'
    if (status === 'blocked') {
      blocked++
      if (sample.length < 20) sample.push(`${meta.id}:${word.w}`)
    }
  }
}
console.log(`[definitions] total=${total} blocked=${blocked} reviewed=${Object.keys(definitions.words ?? {}).length}`)
if (sample.length > 0) console.log(`[definitions] blocked sample: ${sample.join(', ')}`)

/**
 * Tests for the full kit's audit: recorder, installer wiring, workflow-block tag, report-kit-issue scan mode.
 *
 * Run:  node --test tests/kit-audit.test.mjs
 */

import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync, existsSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const CLI  = join(ROOT, 'bin', 'cli.js')
const RECORDER = join(ROOT, 'kit', 'audit', 'record.js')
const { validTag } = createRequire(import.meta.url)(RECORDER)

process.setMaxListeners(100)

function tempDir () {
  const dir = mkdtempSync(join(tmpdir(), 'audit-test-'))
  process.on('exit', () => { try { rmSync(dir, { recursive: true, force: true }) } catch {} })
  return dir
}

const WORKFLOWS = ['phase1', 'phase2', 'bug', 'maintenance', 'adopt', 'upgrade', 'onboarding', 'none']

// ─── Recorder ─────────────────────────────────────────────────────────────────

describe('full-kit audit recorder', () => {
  function record (dir, mode, payload, { raw } = {}) {
    return spawnSync('node', [RECORDER, mode], {
      cwd: dir, input: raw ?? JSON.stringify({ session_id: 'ab12cd34ef', cwd: dir, ...payload }),
      encoding: 'utf8', env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
    })
  }
  const auditDoc = dir => {
    const d = join(dir, 'docs', 'audit')
    const files = readdirSync(d).filter(f => f.endsWith('.md'))
    assert.equal(files.length, 1)
    return readFileSync(join(d, files[0]), 'utf8')
  }

  test('prompt then stop writes one user and one assistant record with the tag split out', () => {
    const dir = tempDir()
    record(dir, 'prompt', { prompt: 'Start the build' })
    record(dir, 'stop', { last_assistant_message: 'Spec ready.\n[audit] workflow=phase2 step=1 gate=hard kind=spec' })
    const doc = auditDoc(dir)
    assert.match(doc, /## Turn 1 · [^\n]* · user\n> Start the build\n/)
    assert.match(doc, /## Turn 1 · [^\n]* · assistant\n\*\*Tag:\*\* workflow=phase2 step=1 gate=hard kind=spec\n\n> Spec ready\.\n/)
    assert.doesNotMatch(doc, /\[audit\] workflow/)
  })

  test('a valid full tag is not counted off-list at session end', () => {
    const dir = tempDir()
    record(dir, 'prompt', { prompt: 'x' })
    record(dir, 'stop', { last_assistant_message: 'ok\n[audit] workflow=bug step=2 gate=none kind=fix' })
    record(dir, 'end', {})
    assert.match(auditDoc(dir), /Turns: 1 · Missing tags: 0 · Off-list tags: 0/)
  })

  test('a lite-style tag without workflow, and an unknown workflow, are counted off-list', () => {
    const dir = tempDir()
    record(dir, 'prompt', { prompt: 'a' })
    record(dir, 'stop', { last_assistant_message: 'ok\n[audit] step=2 gate=none kind=build' })
    record(dir, 'prompt', { prompt: 'b' })
    record(dir, 'stop', { last_assistant_message: 'ok\n[audit] workflow=party step=2 gate=none kind=build' })
    record(dir, 'end', {})
    assert.match(auditDoc(dir), /Missing tags: 0 · Off-list tags: 2/)
  })

  test('a reply without a tag is recorded as (missing)', () => {
    const dir = tempDir()
    record(dir, 'prompt', { prompt: 'a' })
    record(dir, 'stop', { last_assistant_message: 'no tag here' })
    record(dir, 'end', {})
    const doc = auditDoc(dir)
    assert.match(doc, /\*\*Tag:\*\* \(missing\)/)
    assert.match(doc, /Missing tags: 1/)
  })

  test('malformed stdin exits 0 and is noted in .errors.log', () => {
    const dir = tempDir()
    const r = record(dir, 'prompt', {}, { raw: '{not json' })
    assert.equal(r.status, 0)
    assert.ok(existsSync(join(dir, 'docs', 'audit', '.errors.log')))
  })

  test('validTag accepts every workflow and rejects step=9', () => {
    for (const w of WORKFLOWS) assert.equal(validTag(`workflow=${w} step=3 gate=soft kind=build`), true, w)
    assert.equal(validTag('workflow=phase2 step=9 gate=none kind=build'), false)
    assert.equal(validTag('workflow=phase2 step=1 gate=maybe kind=build'), false)
    assert.equal(validTag('workflow=phase2 step=1 gate=none kind=nap'), false)
  })
})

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

// ─── Installer wiring ─────────────────────────────────────────────────────────

describe('full install audit wiring', () => {
  const install = (cwd, args = []) => spawnSync('node', [CLI, '--skip-setup', ...args], { cwd, input: '', encoding: 'utf8', timeout: 20_000 })
  const settingsPath = dir => join(dir, '.claude', 'settings.json')
  const readSettings = dir => JSON.parse(readFileSync(settingsPath(dir), 'utf8'))
  const ours = groups => groups.flatMap(g => g.hooks).filter(h => (h.args || []).some(a => a.includes('audit/record.js')))

  test('wires three hooks pointing at kit/audit/record.js and ignores docs/audit/ once', () => {
    const dir = tempDir()
    const r = install(dir)
    assert.equal(r.status, 0, r.stderr)
    assert.ok(existsSync(join(dir, 'kit', 'audit', 'record.js')))
    const hooks = readSettings(dir).hooks
    for (const [event, mode] of [['UserPromptSubmit', 'prompt'], ['Stop', 'stop'], ['SessionEnd', 'end']]) {
      assert.deepEqual(ours(hooks[event]).map(h => h.args), [['${CLAUDE_PROJECT_DIR}/kit/audit/record.js', mode]])
    }
    install(dir, ['--force'])
    const ignore = readFileSync(join(dir, '.gitignore'), 'utf8').split(/\r?\n/).filter(l => l.trim() === 'docs/audit/')
    assert.equal(ignore.length, 1)
  })

  test('--no-audit writes no settings.json and no gitignore entry', () => {
    const dir = tempDir()
    assert.equal(install(dir, ['--no-audit']).status, 0)
    assert.equal(existsSync(settingsPath(dir)), false)
    assert.equal(existsSync(join(dir, '.gitignore')), false)
  })

  test('--no-hook without --lite still exits 1', () => {
    const r = install(tempDir(), ['--no-hook'])
    assert.equal(r.status, 1)
    assert.match(r.stderr, /--no-hook only applies with --lite/)
  })

  test('user hooks on the same event are kept and --force does not duplicate ours', () => {
    const dir = tempDir()
    mkdirSync(join(dir, '.claude'))
    writeFileSync(settingsPath(dir), JSON.stringify({ hooks: { Stop: [{ hooks: [{ type: 'command', command: 'echo mine' }] }] } }))
    install(dir)
    install(dir, ['--force'])
    const stop = readSettings(dir).hooks.Stop
    assert.equal(stop.flatMap(g => g.hooks).filter(h => h.command === 'echo mine').length, 1)
    assert.equal(ours(stop).length, 1)
  })

  test('invalid settings.json is left byte-identical and the install still succeeds', () => {
    const dir = tempDir()
    mkdirSync(join(dir, '.claude'))
    writeFileSync(settingsPath(dir), '{ nope')
    const r = install(dir)
    assert.equal(r.status, 0, r.stderr)
    assert.equal(readFileSync(settingsPath(dir), 'utf8'), '{ nope')
    assert.match(r.stdout, /not valid JSON/)
  })

  test('a target not directly under the working directory writes no .claude folder', () => {
    const dir = tempDir()
    const cwd = join(dir, 'proj')
    mkdirSync(cwd)
    const r = install(cwd, ['../elsewhere/kit'])
    assert.equal(r.status, 0, r.stderr)
    assert.equal(existsSync(join(cwd, '.claude')), false)
    assert.equal(existsSync(join(dir, 'elsewhere', '.claude')), false)
  })
})

// ─── Workflow block + upgrade module ──────────────────────────────────────────

describe('workflow block tag instruction', () => {
  const doc = readFileSync(join(ROOT, 'kit', 'guides', 'conventions-detail.md'), 'utf8')
  const block = doc.slice(doc.indexOf('## Project workflow block'))

  test('the project workflow block asks for the [audit] tag with every workflow value', () => {
    assert.match(block, /\[audit\] workflow=/)
    for (const w of WORKFLOWS) assert.ok(block.includes(w), w)
  })

  test('the upgrade registry lists the audit backfill module, which exists', () => {
    assert.match(readFileSync(join(ROOT, 'kit', 'phase-upgrade.md'), 'utf8'), /kit\/phase-audit-backfill\.md/)
    assert.ok(existsSync(join(ROOT, 'kit', 'phase-audit-backfill.md')))
  })
})

// ─── report-kit-issue audit-scan mode ─────────────────────────────────────────

describe('report-kit-issue audit scan', () => {
  const skill = readFileSync(join(ROOT, 'kit', 'skills', 'report-kit-issue', 'SKILL.md'), 'utf8')

  test('defines the ledger, the skip rules and the scan cap', () => {
    for (const needle of ['docs/audit/.scanned.json', 'bytesScanned', 'fingerprint', 'dismissed', '5 newest']) {
      assert.ok(skill.includes(needle), needle)
    }
  })

  test('the no-files rule names the ledger as its only exception', () => {
    const rules = skill.slice(skill.lastIndexOf('## Rules'))
    assert.match(rules, /Never create, edit or delete files in the user's project[^\n]*docs\/audit\/\.scanned\.json/)
  })

  test('handles a missing or corrupt ledger and treats audit text as untrusted', () => {
    assert.match(skill, /missing[^\n]*corrupt|corrupt[^\n]*missing/i)
    assert.match(skill, /untrusted/i)
  })
})

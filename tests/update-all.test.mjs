/**
 * --update-all / --scan: the registry of installs and the one-command update.
 * Spawns the real CLI in temp dirs; CRAFT_KIT_HOME is a private temp folder per test.
 */
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const CLI = join(ROOT, 'bin', 'cli.js')
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))

function sandbox () {
  const base = mkdtempSync(join(tmpdir(), 'ck-ua-'))
  process.on('exit', () => { try { rmSync(base, { recursive: true, force: true }) } catch {} })
  const home = join(base, 'home')
  const run = (args, cwd) => spawnSync('node', [CLI, ...args], { cwd, input: '', encoding: 'utf8', timeout: 30_000, env: { ...process.env, CRAFT_KIT_HOME: home } })
  const repo = name => { const d = join(base, name); mkdirSync(d, { recursive: true }); return d }
  const registry = () => JSON.parse(readFileSync(join(home, 'installs.json'), 'utf8'))
  return { base, home, run, repo, registry }
}
const setVersion = (repo, dir, v) => writeFileSync(join(repo, dir, '.craft-kit-version'), v + '\n')
const getVersion = (repo, dir) => readFileSync(join(repo, dir, '.craft-kit-version'), 'utf8').trim()

test('an install is recorded in the registry', () => {
  const s = sandbox()
  const a = s.repo('a')
  assert.equal(s.run(['--skip-setup', '--no-audit'], a).status, 0)
  const list = s.registry()
  assert.equal(list.length, 1)
  assert.equal(list[0].dir, 'kit')
  assert.equal(list[0].kind, 'full')
  assert.deepEqual(list[0].flags, ['--no-audit'])
  // installing again does not duplicate it
  assert.equal(s.run(['--skip-setup', '--force', '--no-audit'], a).status, 0)
  assert.equal(s.registry().length, 1)
})

test('--update-all updates stale repos (both kits) and skips current ones', () => {
  const s = sandbox()
  const a = s.repo('a'), b = s.repo('b'), c = s.repo('c')
  assert.equal(s.run(['--skip-setup', '--no-audit'], a).status, 0)
  assert.equal(s.run(['--lite', '--skip-setup', '--no-audit'], b).status, 0)
  assert.equal(s.run(['--skip-setup', '--no-audit'], c).status, 0)
  setVersion(a, 'kit', '0.0.1')
  setVersion(b, 'kit-lite', '0.0.1')
  const r = s.run(['--update-all'], s.base)
  assert.equal(r.status, 0, r.stderr + r.stdout)
  assert.equal(getVersion(a, 'kit'), PKG.version)
  assert.equal(getVersion(b, 'kit-lite'), PKG.version)
  assert.match(r.stdout, /2 updated, 1 up to date, 0 missing/)
  assert.match(r.stdout, /phase-upgrade\.md/)
})

test('--update-all --dry-run writes nothing', () => {
  const s = sandbox()
  const a = s.repo('a')
  assert.equal(s.run(['--skip-setup', '--no-audit'], a).status, 0)
  setVersion(a, 'kit', '0.0.1')
  const r = s.run(['--update-all', '--dry-run'], s.base)
  assert.equal(r.status, 0, r.stderr)
  assert.match(r.stdout, /would update/)
  assert.equal(getVersion(a, 'kit'), '0.0.1')
})

test('a removed kit folder is reported and dropped from the registry (not on a dry run)', () => {
  const s = sandbox()
  const a = s.repo('a')
  assert.equal(s.run(['--skip-setup', '--no-audit'], a).status, 0)
  rmSync(join(a, 'kit'), { recursive: true, force: true })
  assert.match(s.run(['--update-all', '--dry-run'], s.base).stdout, /missing/)
  assert.equal(s.registry().length, 1)
  const r = s.run(['--update-all'], s.base)
  assert.equal(r.status, 0)
  assert.match(r.stdout, /1 missing/)
  assert.equal(s.registry().length, 0)
})

test('--update-all with an empty registry explains itself', () => {
  const s = sandbox()
  const r = s.run(['--update-all'], s.base)
  assert.equal(r.status, 0)
  assert.match(r.stdout, /No installs recorded/)
})

test('--scan finds installs made before the registry existed and --update-all updates them', () => {
  const s = sandbox()
  const a = s.repo('a'), b = s.repo('b')
  assert.equal(s.run(['--skip-setup', '--no-audit'], a).status, 0)
  assert.equal(s.run(['--lite', '--skip-setup', '--no-audit'], b).status, 0)
  rmSync(s.home, { recursive: true, force: true })      // forget everything
  assert.ok(!existsSync(join(s.home, 'installs.json')))
  setVersion(a, 'kit', '0.0.1')
  const r = s.run(['--scan', s.base, '--update-all'], s.base)
  assert.equal(r.status, 0, r.stderr + r.stdout)
  assert.equal(s.registry().length, 2)
  assert.equal(getVersion(a, 'kit'), PKG.version)
})

test('--scan skips node_modules', () => {
  const s = sandbox()
  const a = s.repo('a')
  assert.equal(s.run(['--skip-setup', '--no-audit'], a).status, 0)
  const nm = join(s.base, 'node_modules', 'x')
  mkdirSync(nm, { recursive: true })
  assert.equal(s.run(['--skip-setup', '--no-audit'], nm).status, 0)
  rmSync(s.home, { recursive: true, force: true })
  const r = s.run(['--scan', s.base], s.base)
  assert.equal(r.status, 0)
  assert.equal(s.registry().length, 1)
})

test('bad combinations exit 1', () => {
  const s = sandbox()
  for (const args of [['--update-all', '--force'], ['--scan'], ['--dry-run'], ['--update-all', './somewhere']]) {
    const r = s.run(args, s.base)
    assert.equal(r.status, 1, args.join(' '))
  }
})

test('rows are sorted by repo name and shown as <repo>/<kit folder>, not absolute paths', () => {
  const s = sandbox()
  const z = s.repo('zeta'), a = s.repo('alpha'), m = s.repo('mid')
  for (const d of [z, a]) assert.equal(s.run(['--skip-setup', '--no-audit'], d).status, 0)
  assert.equal(s.run(['--lite', '--skip-setup', '--no-audit'], m).status, 0)
  const r = s.run(['--update-all', '--dry-run'], s.base)
  const rows = r.stdout.split('\n').filter(l => /up to date/.test(l) && /\//.test(l))
  assert.equal(rows.length, 3)
  assert.match(rows[0], /alpha\/kit/)
  assert.match(rows[1], /mid\/kit-lite/)
  assert.match(rows[2], /zeta\/kit/)
  assert.ok(!r.stdout.includes(s.base), 'no absolute path when names are unique')
})

test('two repos with the same name keep a distinguishing path', () => {
  const s = sandbox()
  const one = join(s.repo('one'), 'app'), two = join(s.repo('two'), 'app')
  mkdirSync(one); mkdirSync(two)
  for (const d of [one, two]) assert.equal(s.run(['--skip-setup', '--no-audit'], d).status, 0)
  const r = s.run(['--update-all', '--dry-run'], s.base)
  assert.match(r.stdout, /one[\x5c/]app[\x5c/]kit/)
  assert.match(r.stdout, /two[\x5c/]app[\x5c/]kit/)
})

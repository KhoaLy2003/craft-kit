/**
 * Tests for bin/cli.js
 *
 * Run:  node --test tests/cli.test.mjs
 *
 * Strategy: spawn the CLI as a subprocess via spawnSync. Passing `input: ''`
 * gives the child a piped (non-TTY) stdin, which selects the non-interactive
 * path — all instructions printed, no prompts, no network.
 *
 * The last block is a repo-wide link check over kit/ markdown, not a CLI test.
 */

import { test, describe } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import {
  mkdtempSync, mkdirSync, writeFileSync, readFileSync,
  rmSync, existsSync, readdirSync, lstatSync, realpathSync, symlinkSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname, basename, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import './isolate-home.mjs'

// ─── Paths ────────────────────────────────────────────────────────────────────

const ROOT = fileURLToPath(new URL('..', import.meta.url))
const CLI  = join(ROOT, 'bin', 'cli.js')
const KIT  = join(ROOT, 'kit')
const PKG  = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'))

const META_FILES = ['.craft-kit-version', '.craft-kit-manifest.json', '.craft-kit-skills.json']

process.setMaxListeners(100) // one 'exit' cleanup handler per tempDir()

// ─── Helpers ──────────────────────────────────────────────────────────────────

function run(args = [], { cwd = tempDir() } = {}) {
  return spawnSync('node', [CLI, ...args], {
    cwd,
    input: '',        // piped stdin → isTTY === false → non-interactive path
    encoding: 'utf8',
    timeout: 15_000,
  })
}

function tempDir() {
  const dir = mkdtempSync(join(tmpdir(), 'pdk-test-'))
  process.on('exit', () => {
    try { rmSync(dir, { recursive: true, force: true }) } catch {}
  })
  return dir
}

/** Install into a fresh temp location and return the target path. */
function install(...flags) {
  const cwd = tempDir()
  const target = join(cwd, 'kit')
  const res = run([target, '--skip-setup', ...flags], { cwd })
  assert.equal(res.status, 0, res.stderr)
  return target
}

/** All files under dir as sorted forward-slash relative paths. */
function walk(dir, base = dir) {
  const out = []
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(abs, base))
    else out.push(relative(base, abs).split(sep).join('/'))
  }
  return out.sort()
}

const readManifest = target => JSON.parse(readFileSync(join(target, '.craft-kit-manifest.json'), 'utf8'))
const writeManifest = (target, list) => writeFileSync(join(target, '.craft-kit-manifest.json'), JSON.stringify(list))

// ─── Flags ────────────────────────────────────────────────────────────────────

describe('flags', () => {
  test('--help and -h exit 0 and document every flag', () => {
    for (const flag of ['--help', '-h']) {
      const { status, stdout } = run([flag])
      assert.equal(status, 0)
      assert.match(stdout, /Usage/)
      for (const f of ['--force', '--skip-setup', '--version', '--help']) assert.match(stdout, new RegExp(f))
    }
  })

  test('--version and -v print the package.json version', () => {
    for (const flag of ['--version', '-v']) {
      const { status, stdout } = run([flag])
      assert.equal(status, 0)
      assert.equal(stdout.trim(), PKG.version)
    }
  })

  test('an unknown flag exits 1, names the flag, shows usage, and installs nothing', () => {
    const cwd = tempDir()
    const { status, stderr } = run(['--bogus', '--skip-setup'], { cwd })
    assert.equal(status, 1)
    assert.match(stderr, /--bogus/)
    assert.match(stderr, /Usage/)
    assert.ok(!existsSync(join(cwd, 'kit')))
  })
})

// ─── Fresh install ────────────────────────────────────────────────────────────

describe('fresh install', () => {
  test('installs the orchestration files, steps and templates', () => {
    const target = install()
    for (const f of ['phase-1-bootstrap.md', 'phase-2.md', 'phase-bug-fix.md', 'orchestrator-conventions.md']) {
      assert.ok(existsSync(join(target, f)), `missing ${f}`)
    }
    assert.ok(existsSync(join(target, 'templates')))
    assert.ok(existsSync(join(target, 'steps')))
  })

  test('defaults to ./kit when no target-dir is given', () => {
    const cwd = tempDir()
    assert.equal(run(['--skip-setup'], { cwd }).status, 0)
    assert.ok(existsSync(join(cwd, 'kit', 'phase-1-bootstrap.md')))
  })

  test('excludes resource/ and CHANGELOG.md; installed files match the kit source exactly', () => {
    const target = install()
    const expected = walk(KIT).filter(f => f !== 'CHANGELOG.md' && !f.startsWith('resource/') && !f.startsWith('skills/'))
    assert.deepEqual(walk(target).filter(f => !META_FILES.includes(f)), expected)
    assert.ok(!existsSync(join(target, 'resource')))
    assert.ok(!existsSync(join(target, 'CHANGELOG.md')))
  })

  test('writes the version stamp and a sorted manifest of installed kit files', () => {
    const target = install()
    assert.equal(readFileSync(join(target, '.craft-kit-version'), 'utf8').trim(), PKG.version)
    const manifest = readManifest(target)
    assert.deepEqual(manifest, [...manifest].sort())
    assert.deepEqual(manifest, walk(target).filter(f => !META_FILES.includes(f)))
  })
})

// ─── Non-empty target / --force ──────────────────────────────────────────────

describe('non-empty target', () => {
  test('exits 1 and points at --force when the target is non-empty', () => {
    const target = tempDir()
    writeFileSync(join(target, 'existing.txt'), 'content')
    const { status, stderr } = run([target])
    assert.equal(status, 1)
    assert.match(stderr, /--force/)
  })

  test('--force installs into a non-empty target and keeps unrelated files', () => {
    const target = tempDir()
    writeFileSync(join(target, 'existing.txt'), 'content')
    assert.equal(run([target, '--force', '--skip-setup']).status, 0)
    assert.ok(existsSync(join(target, 'phase-1-bootstrap.md')))
    assert.ok(existsSync(join(target, 'existing.txt')))
  })

  test('--force removes stale kit files listed in the old manifest, prunes emptied dirs, keeps user files', () => {
    const target = install()
    // Simulate an older install that shipped files the current kit no longer has.
    mkdirSync(join(target, 'retired'), { recursive: true })
    writeFileSync(join(target, 'retired', 'old-step.md'), 'old')
    writeFileSync(join(target, 'old-phase.md'), 'old')
    writeManifest(target, [...readManifest(target), 'retired/old-step.md', 'old-phase.md'].sort())
    // User content that was never part of the kit.
    writeFileSync(join(target, 'my-notes.md'), 'mine')
    mkdirSync(join(target, 'retired2'), { recursive: true })
    writeFileSync(join(target, 'retired2', 'old-step.md'), 'old')
    writeFileSync(join(target, 'retired2', 'mine.md'), 'mine')
    writeManifest(target, [...readManifest(target), 'retired2/old-step.md'].sort())

    assert.equal(run([target, '--force', '--skip-setup']).status, 0)

    assert.ok(!existsSync(join(target, 'old-phase.md')))
    assert.ok(!existsSync(join(target, 'retired')), 'emptied directory is pruned')
    assert.ok(!existsSync(join(target, 'retired2', 'old-step.md')))
    assert.ok(existsSync(join(target, 'retired2', 'mine.md')), 'directory with user files survives')
    assert.ok(existsSync(join(target, 'my-notes.md')))
    const after = readManifest(target)
    for (const gone of ['old-phase.md', 'retired/old-step.md', 'retired2/old-step.md']) {
      assert.ok(!after.includes(gone), `${gone} should leave the manifest`)
    }
  })

  test('--force never deletes outside the target even if the manifest says so', () => {
    const base = tempDir()
    const target = join(base, 'kit')
    assert.equal(run([target, '--skip-setup']).status, 0)
    writeFileSync(join(base, 'outside.md'), 'precious')
    writeManifest(target, [...readManifest(target), '../outside.md'])
    assert.equal(run([target, '--force', '--skip-setup']).status, 0)
    assert.ok(existsSync(join(base, 'outside.md')))
  })

  test('--force without a previous manifest warns that renamed files may linger', () => {
    const target = install()
    rmSync(join(target, '.craft-kit-manifest.json'))
    const { status, stdout } = run([target, '--force', '--skip-setup'])
    assert.equal(status, 0)
    assert.match(stdout, /linger/)
    assert.ok(existsSync(join(target, '.craft-kit-manifest.json')), 'manifest is recreated')
  })

  test('a file as target fails cleanly: non-zero exit, clear message, no stack trace', () => {
    const file = join(tempDir(), 'not-a-dir')
    writeFileSync(file, 'i am a file')
    const { status, stderr } = run([file, '--skip-setup'])
    assert.notEqual(status, 0)
    assert.match(stderr, /file/i)
    assert.doesNotMatch(stderr, /node:internal|\n\s+at /)
  })
})

// ─── Post-install output ──────────────────────────────────────────────────────

describe('kit skills', () => {
  const skillSrc = (name) => readFileSync(join(KIT, 'skills', name, 'SKILL.md'), 'utf8')
  // Install from the project root so both agents can discover the skills.
  function installIn() {
    const base = tempDir()
    const target = join(base, 'kit')
    const res = run([target, '--skip-setup'], { cwd: base })
    assert.equal(res.status, 0, res.stderr)
    return { target, project: base }
  }

  test('fresh install copies skills into .agents/skills and links Claude Code to the same files', () => {
    const { target, project } = installIn()
    for (const name of ['craft-kit-cleanup', 'report-kit-issue']) {
      const dest = join(project, '.agents', 'skills', name)
      const link = join(project, '.claude', 'skills', name)
      assert.equal(readFileSync(join(dest, 'SKILL.md'), 'utf8'), skillSrc(name))
      assert.ok(lstatSync(link).isSymbolicLink())
      assert.equal(realpathSync(link), realpathSync(dest))
    }
    const list = JSON.parse(readFileSync(join(target, '.craft-kit-skills.json'), 'utf8'))
    assert.deepEqual(list, [
      '.agents/skills/craft-kit-cleanup/SKILL.md',
      '.agents/skills/craft-kit-cleanup/full.md',
      '.agents/skills/craft-kit-cleanup/lite.md',
      '.agents/skills/report-kit-issue/SKILL.md',
      '.claude/skills/craft-kit-cleanup',
      '.claude/skills/report-kit-issue',
    ])
    // Cleanup moves and deletes documents, so only the user may start it.
    assert.match(skillSrc('craft-kit-cleanup'), /^disable-model-invocation: true$/m)
  })

  test('--force migrates manifest-owned Claude copies and keeps files the user added', () => {
    const project = tempDir()
    const target = join(project, 'kit')
    mkdirSync(target)
    const legacyPaths = [
      '.claude/skills/report-kit-issue/SKILL.md',
      '.claude/skills/craft-kit-cleanup/SKILL.md',
    ]
    for (const file of [...legacyPaths, '.claude/skills/craft-kit-cleanup/custom.md']) {
      const dest = join(project, file)
      mkdirSync(dirname(dest), { recursive: true })
      writeFileSync(dest, file)
    }
    writeFileSync(join(target, '.craft-kit-skills.json'), JSON.stringify(legacyPaths))
    for (let attempt = 0; attempt < 2; attempt++) {
      const res = run([target, '--skip-setup', '--force'], { cwd: project })
      assert.equal(res.status, 0, res.stderr)
      const migrated = join(project, '.claude', 'skills', 'report-kit-issue')
      assert.ok(lstatSync(migrated).isSymbolicLink())
      assert.equal(readFileSync(join(migrated, 'SKILL.md'), 'utf8'), skillSrc('report-kit-issue'))
      const custom = join(project, '.claude', 'skills', 'craft-kit-cleanup', 'custom.md')
      assert.equal(readFileSync(custom, 'utf8'), '.claude/skills/craft-kit-cleanup/custom.md')
      assert.equal(readFileSync(join(dirname(custom), 'SKILL.md'), 'utf8'), skillSrc('craft-kit-cleanup'))
    }
  })

  test('skills are not copied into the kit folder and are not in the kit manifest', () => {
    const { target } = installIn()
    assert.equal(existsSync(join(target, 'skills')), false)
    assert.ok(!readManifest(target).some(f => f.startsWith('skills/')))
  })

  test('--force removes a skill the old skills manifest lists but this kit no longer ships, keeps user skills', () => {
    const { target, project } = installIn()
    const stale = join(project, '.claude', 'skills', 'old-skill', 'SKILL.md')
    const mine  = join(project, '.claude', 'skills', 'my-own', 'SKILL.md')
    mkdirSync(dirname(stale), { recursive: true }); writeFileSync(stale, 'old')
    mkdirSync(dirname(mine), { recursive: true }); writeFileSync(mine, 'mine')
    const list = JSON.parse(readFileSync(join(target, '.craft-kit-skills.json'), 'utf8'))
    writeFileSync(join(target, '.craft-kit-skills.json'), JSON.stringify([...list, '.claude/skills/old-skill/SKILL.md']))
    const res = run([target, '--skip-setup', '--force'], { cwd: project })
    assert.equal(res.status, 0, res.stderr)
    assert.equal(existsSync(stale), false, 'stale skill removed')
    assert.equal(existsSync(join(project, '.claude', 'skills', 'old-skill')), false, 'emptied skill folder pruned')
    assert.equal(existsSync(mine), true, 'user skill kept')
    assert.equal(existsSync(join(project, '.claude', 'skills', 'report-kit-issue', 'SKILL.md')), true, 'current skill kept')
  })

  test('--force removes retired canonical skills and their links without following linked directories', () => {
    const { target, project } = installIn()
    const retired = join(project, '.agents', 'skills', 'retired')
    const link = join(project, '.claude', 'skills', 'retired')
    const current = join(project, '.agents', 'skills', 'craft-kit-cleanup', 'custom.md')
    mkdirSync(retired)
    writeFileSync(join(retired, 'SKILL.md'), 'retired')
    writeFileSync(current, 'keep')
    symlinkSync(retired, link, process.platform === 'win32' ? 'junction' : 'dir')
    const manifest = join(target, '.craft-kit-skills.json')
    const list = JSON.parse(readFileSync(manifest, 'utf8'))
    writeFileSync(manifest, JSON.stringify([...list,
      '.agents/skills/retired/SKILL.md', '.claude/skills/retired', '.claude/skills/craft-kit-cleanup/custom.md',
    ]))
    const res = run([target, '--skip-setup', '--force'], { cwd: project })
    assert.equal(res.status, 0, res.stderr)
    assert.equal(existsSync(retired), false)
    assert.equal(lstatSync(link, { throwIfNoEntry: false }), undefined)
    assert.equal(readFileSync(current, 'utf8'), 'keep')
  })

  test('--force never deletes outside the project root even if the skills manifest says so', () => {
    const { target, project } = installIn()
    const outside = join(project, '..', 'escape-skill.md')
    writeFileSync(outside, 'keep')
    writeFileSync(join(target, '.craft-kit-skills.json'), JSON.stringify(['../escape-skill.md']))
    const res = run([target, '--skip-setup', '--force'], { cwd: project })
    assert.equal(res.status, 0, res.stderr)
    assert.equal(existsSync(outside), true)
  })

  test('--force only removes manifest entries under skill directories, never other project files', () => {
    const { target, project } = installIn()
    const doc = join(project, 'docs', 'spec.md')
    mkdirSync(dirname(doc), { recursive: true }); writeFileSync(doc, 'keep')
    writeFileSync(join(target, '.craft-kit-skills.json'), JSON.stringify([
      'docs/spec.md', '.claude/settings.json', '.agents/skills/../../docs/spec.md',
      '.claude/skills/report-kit-issue/../../../docs/spec.md',
    ]))
    const res = run([target, '--skip-setup', '--force'], { cwd: project })
    assert.equal(res.status, 0, res.stderr)
    assert.equal(existsSync(doc), true)
  })

  test('a target outside the working directory gets no skills: nothing is written next to it', () => {
    const base = tempDir()
    const target = join(base, 'kit')
    const res = run([target, '--skip-setup'], { cwd: tempDir() })
    assert.equal(res.status, 0, res.stderr)
    assert.equal(existsSync(join(base, '.claude')), false)
    assert.equal(existsSync(join(base, '.agents')), false)
    assert.equal(existsSync(join(target, '.craft-kit-skills.json')), false)
  })
})

describe('--skip-setup', () => {
  test('prints the quick start and none of the setup instructions', () => {
    const { status, stdout } = run([tempDir(), '--skip-setup'])
    assert.equal(status, 0)
    assert.match(stdout, /Quick start/)
    assert.doesNotMatch(stdout, /\/plugin install superpowers|taste-skill|VoltAgent/)
  })
})

describe('docs backfill hint', () => {
  const HINT = 'Existing project detected'
  const project = docs => {
    const base = tempDir()
    if (docs.length) mkdirSync(join(base, 'docs'))
    for (const d of docs) writeFileSync(join(base, 'docs', d), '')
    return base
  }

  test('architecture.md without data-model/flows prints the backfill command', () => {
    const base = project(['architecture.md'])
    const { status, stdout } = run([join(base, 'kit'), '--skip-setup'], { cwd: base })
    assert.equal(status, 0)
    assert.ok(stdout.includes(HINT))
    assert.match(stdout, /Run the project upgrade using kit\/phase-upgrade\.md/)
  })

  test('roadmap.md without backlog.json is reported as missing docs/backlog.json', () => {
    const base = project(['roadmap.md', 'architecture.md', 'data-model.md', 'flows.md'])
    const { stdout } = run([join(base, 'kit'), '--skip-setup'], { cwd: base })
    assert.ok(stdout.includes(HINT))
    assert.ok(stdout.includes('missing docs/backlog.json'))
  })

  test('only one of the two docs present still prints the hint', () => {
    const base = project(['architecture.md', 'flows.md'])
    const { stdout } = run([join(base, 'kit'), '--skip-setup'], { cwd: base })
    assert.ok(stdout.includes(HINT))
  })

  test('architecture.md without api.md prints the hint naming docs/api.md', () => {
    const base = project(['architecture.md', 'data-model.md', 'flows.md'])
    const { stdout } = run([join(base, 'kit'), '--skip-setup'], { cwd: base })
    assert.ok(stdout.includes(HINT))
    assert.ok(stdout.includes('docs/api.md'))
  })

  test('all docs present: no hint, also on --force reinstall', () => {
    const base = project(['architecture.md', 'data-model.md', 'flows.md', 'api.md'])
    const target = join(base, 'kit')
    assert.ok(!run([target, '--skip-setup'], { cwd: base }).stdout.includes(HINT))
    assert.ok(!run([target, '--skip-setup', '--force'], { cwd: base }).stdout.includes(HINT))
  })

  test('no docs/ folder (new project): no hint', () => {
    const base = project([])
    const { stdout } = run([join(base, 'kit'), '--skip-setup'], { cwd: base })
    assert.ok(!stdout.includes(HINT))
  })
})

describe('non-TTY output (piped stdin prints all setup instructions)', () => {
  test('prints Superpowers, design-taste-frontend and review-skill instructions, then the quick start', () => {
    const { status, stdout } = run([tempDir()])
    assert.equal(status, 0)
    assert.match(stdout, /obra\/superpowers/)
    assert.match(stdout, /\/plugin install superpowers/)
    assert.match(stdout, /npx skills add .*Leonxlnx\/taste-skill.*design-taste-frontend/)
    assert.match(stdout, /npx skills add .*tt-a1i\/archify.*--skill "archify"/)
    assert.match(stdout, /npx skills add .*addyosmani\/agent-skills.*--skill "code-review-and-quality"/)
    assert.doesNotMatch(stdout, /VoltAgent|Required:/)
    assert.match(stdout, /Quick start/)
  })

  test('prints an install command for each of the four review skills', () => {
    const { stdout } = run([tempDir()])
    for (const name of ['code-review-and-quality', 'code-simplification', 'security-and-hardening', 'performance-optimization']) {
      assert.match(stdout, new RegExp(`npx skills add .*addyosmani/agent-skills.*--skill "${name}"`))
    }
  })
})

describe('quick start paths', () => {
  test('use the installed directory, not a hardcoded "kit/" prefix', () => {
    const base = tempDir()
    const { stdout } = run([join(base, 'my-kit'), '--skip-setup'], { cwd: base })
    for (const f of ['phase-1-bootstrap.md', 'phase-2.md', 'phase-bug-fix.md']) {
      assert.match(stdout, new RegExp(`my-kit[/\\\\]${f.replace('.', '\\.')}`))
    }
    assert.doesNotMatch(stdout, /kit[/\\]my-kit/)
  })

  test('default install reports "kit" as the relative path', () => {
    const { stdout } = run(['--skip-setup'], { cwd: tempDir() })
    assert.match(stdout, /kit[/\\]phase-1-bootstrap\.md/)
  })

  test('lead with START.md under the installed directory name, and install the file', () => {
    const base = tempDir()
    const target = join(base, 'ck-smoke')
    const { stdout } = run([target, '--skip-setup'], { cwd: base })
    assert.match(stdout, /Start using ck-smoke[/\\]START\.md/)
    assert.ok(existsSync(join(target, 'START.md')))
    assert.ok(stdout.indexOf('START.md') < stdout.indexOf('phase-1-bootstrap.md'))
  })

  test('print the Adopt path for a codebase with no kit documents', () => {
    const base = tempDir()
    const { stdout } = run([join(base, 'my-kit'), '--skip-setup'], { cwd: base })
    assert.match(stdout, /Run Adopt using my-kit[/\\]phase-adopt\.md/)
    assert.ok(existsSync(join(base, 'my-kit', 'phase-adopt.md')))
    assert.ok(existsSync(join(base, 'my-kit', 'templates', 'adopt-survey.md')))
  })
})

// ─── Kit link integrity ──────────────────────────────────────────────────────
//
// Every kit file path an orchestrator tells an agent to read must exist. Only
// backticked spans and markdown-link targets ending in .md are checked, and
// only when they look like kit paths (kit/, steps/, templates/, guides/,
// resource/ prefixes, or bare phase-*.md / well-known kit root names).
// Skipped: paths with < > * or docs/ (project artifacts and placeholders),
// CHANGELOG.md (history names deleted files) and resource/ (dev-only).

describe('kit link integrity', () => {
  const KIT_REF = /^(?:\.{1,2}\/)*(?:kit\/)?(?:(?:steps|templates|guides|resource)\/[\w./-]+\.md|(?:phase-[\w-]+|orchestrator-conventions|session-logging|stack-catalog|task-agent-rubric)\.md)$/
  const PROJECT_ARTIFACT = /^phase-\d-session\.md$/

  const kitFiles = walk(KIT).filter(f => f.endsWith('.md'))
  const scanned = [
    ...kitFiles.filter(f => f !== 'CHANGELOG.md' && !f.startsWith('resource/')).map(f => join(KIT, f)),
    join(ROOT, 'README.md'),
  ]
  const basenames = new Set(kitFiles.map(f => basename(f)))

  function refsIn(text) {
    const refs = []
    text.split(/\r?\n/).forEach((line, i) => {
      const found = [
        ...[...line.matchAll(/`([^`\s]+)`/g)].map(m => m[1]),
        ...[...line.matchAll(/\]\(([^)\s]+)\)/g)].map(m => m[1].replace(/#.*$/, '')),
      ]
      for (const ref of found) {
        if (/[<>*]|docs\//.test(ref) || /^[a-z]+:/i.test(ref) || !KIT_REF.test(ref)) continue
        if (PROJECT_ARTIFACT.test(basename(ref))) continue
        refs.push({ ref, line: i + 1 })
      }
    })
    return refs
  }

  function resolves(ref, fromFile) {
    const clean = ref.replace(/^(?:\.\/)+/, '')
    if ([KIT, dirname(fromFile), ROOT].some(base => existsSync(join(base, clean)))) return true
    // A bare name (no directory) may name a file anywhere in the kit, e.g. phase-1-kickoff.md.
    return !clean.includes('/') && basenames.has(clean)
  }

  test('every referenced kit file exists', () => {
    const broken = []
    let checked = 0
    for (const file of scanned) {
      for (const { ref, line } of refsIn(readFileSync(file, 'utf8'))) {
        checked++
        if (!resolves(ref, file)) broken.push(`${relative(ROOT, file)}:${line} → ${ref}`)
      }
    }
    assert.ok(checked > 20, `scanner found only ${checked} references — the patterns are probably broken`)
    assert.deepEqual(broken, [], `Broken kit references:\n  ${broken.join('\n  ')}`)
  })

  test('installed kit files name no website path, no kit changelog, and carry no website HTML', () => {
    const offenders = []
    for (const file of scanned.filter(f => f !== join(ROOT, 'README.md'))) {
      readFileSync(file, 'utf8').split(/\r?\n/).forEach((text, i) => {
        if (/docs-site\/|kit\/CHANGELOG\.md|<iframe|<div style/.test(text)) offenders.push(`${relative(ROOT, file)}:${i + 1}`)
      })
    }
    assert.deepEqual(offenders, [], `Installed kit files point at files or markup the install does not ship:\n  ${offenders.join('\n  ')}`)
  })
})

// ─── Release and verification contracts ──────────────────────────────────────

describe('release and verification contracts', () => {
  test('package.json version equals the first released version in kit/CHANGELOG.md', () => {
    const changelog = readFileSync(join(KIT, 'CHANGELOG.md'), 'utf8')
    const first = changelog.match(/^## \[(\d+\.\d+\.\d+)\]/m)
    assert.ok(first, 'no released version heading found in kit/CHANGELOG.md')
    assert.equal(PKG.version, first[1])
  })

  test('constitution template has a Verification Commands section', () => {
    assert.match(readFileSync(join(KIT, 'templates', '07-constitution.md'), 'utf8'), /^## Verification Commands\s*$/m)
  })

  test('phase-upgrade registry has row #4 pointing to an existing module', () => {
    const upgrade = readFileSync(join(KIT, 'phase-upgrade.md'), 'utf8')
    const row = upgrade.split(/\r?\n/).find(l => /^\|\s*4\s*\|/.test(l))
    assert.ok(row, 'registry row #4 not found')
    const module = row.match(/`(kit\/[^`]+\.md)`/)
    assert.ok(module, 'row #4 names no module file')
    assert.ok(existsSync(join(ROOT, module[1])), `${module[1]} does not exist`)
  })

  test('an existing constitution without Verification Commands is reported in the upgrade hint', () => {
    const base = tempDir()
    mkdirSync(join(base, 'docs'))
    writeFileSync(join(base, 'docs', 'constitution.md'), '# constitution\n')
    const { stdout } = run([join(base, 'kit'), '--skip-setup'], { cwd: base })
    assert.ok(stdout.includes('Verification Commands section in docs/constitution.md'))
    writeFileSync(join(base, 'docs', 'constitution.md'), '# constitution\n\n## Verification Commands\n')
    assert.ok(!run([join(base, 'kit'), '--skip-setup', '--force'], { cwd: base }).stdout.includes('Existing project detected'))
  })
})

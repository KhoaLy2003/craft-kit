#!/usr/bin/env node

'use strict'

const fs        = require('fs')
const path      = require('path')
const readline  = require('readline')
const { spawnSync } = require('child_process')

const PKG = require('../package.json')
const lite = require('./lite')
const registry = require('./registry')

// ─── ANSI helpers (stripped automatically when stdout is not a TTY) ───────────

const TTY = Boolean(process.stdout.isTTY)
const esc = TTY ? (c, s) => `\x1b[${c}m${s}\x1b[0m` : (_, s) => s

const bold    = s => esc('1',    s)
const dim     = s => esc('2',    s)
const cyan    = s => esc('36',   s)
const yellow  = s => esc('33',   s)
const red     = s => esc('31',   s)
const bCyan   = s => esc('1;36', s)
const bGreen  = s => esc('1;32', s)
const bYellow = s => esc('1;33', s)

const SYM = {
  check : bGreen('✔'),
  cross : red('✖'),
  arrow : cyan('›'),
  dot   : dim('·'),
}

const HR = dim('─'.repeat(52))

// ─── Dependency sources ───────────────────────────────────────────────────────
//
// Superpowers skills (8):  https://github.com/obra/superpowers
//   → installed as a plugin inside your AI harness; not a shell command.
//
// Skills (2 via npx): design-taste-frontend https://github.com/Leonxlnx/taste-skill
//                     archify (diagram generation) https://github.com/tt-a1i/archify
//   → installed via `npx skills add` (cross-harness).
//
// Skills (4 via npx): code-review-and-quality, code-simplification, security-and-hardening,
//                     performance-optimization — https://github.com/addyosmani/agent-skills
//   → installed via `npx skills add` (cross-harness).

const TASTE_SKILL_REPO = 'https://github.com/Leonxlnx/taste-skill'
const TASTE_SKILL_NAME = 'design-taste-frontend'
const TASTE_SKILL_CMD  = `npx skills add ${TASTE_SKILL_REPO} --skill "${TASTE_SKILL_NAME}" --yes`
const ARCHIFY_SKILL_REPO = 'https://github.com/tt-a1i/archify'
const ARCHIFY_SKILL_NAME = 'archify'
const ARCHIFY_SKILL_CMD  = `npx skills add ${ARCHIFY_SKILL_REPO} --skill "${ARCHIFY_SKILL_NAME}" --yes`
const REVIEW_SKILLS_REPO = 'https://github.com/addyosmani/agent-skills'
const REVIEW_SKILL_NAMES = ['code-review-and-quality', 'code-simplification', 'security-and-hardening', 'performance-optimization']
const REVIEW_SKILLS_CMD  = REVIEW_SKILL_NAMES.map(n => `npx skills add ${REVIEW_SKILLS_REPO} --skill "${n}" --yes`).join('\n    ')

const VERSION_FILE  = '.craft-kit-version'
const MANIFEST_FILE = '.craft-kit-manifest.json'
const KNOWN_FLAGS   = new Set(['--force', '--skip-setup', '--lite', '--no-hook', '--no-audit', '--codex', '--no-codex', '--update-all', '--scan', '--dry-run', '--help', '-h', '--version', '-v'])

// ─── Helpers ──────────────────────────────────────────────────────────────────

function die (msg) {
  console.error(`\n  ${SYM.cross}  ${msg}\n`)
  process.exit(1)
}

const readKitFile = (target, name) => { try { return fs.readFileSync(path.join(target, name), 'utf8') } catch { return null } }

function installSkill (repo, name) {
  // shell: true is required on Windows (npx resolves to npx.cmd).
  // On Unix it triggers DEP0190 because args are concatenated, not escaped.
  const result = spawnSync(
    'npx',
    ['skills', 'add', repo, '--skill', name, '--yes'],
    { stdio: 'inherit', shell: process.platform === 'win32' }
  )
  return result.status === 0
}

// Prompt for one optional `npx skills add` install; `yes` is the Y/n prompt from interactiveSetup.
async function offerSkill (yes, { question, display, repo, names, cmd }) {
  if (await yes(question)) {
    console.log('')
    const results = names.map(n => installSkill(repo, n))
    if (results.every(Boolean)) {
      console.log(`\n  ${SYM.check}  ${bGreen(display)} installed.\n`)
    } else {
      console.log(`\n  ${SYM.cross}  Install failed. Run manually:\n     ${dim(cmd)}\n`)
    }
  } else {
    console.log(`\n  Skipped. Run when ready:\n    ${dim(cmd)}\n`)
  }
}


// ─── Kit files, manifest, stale cleanup ──────────────────────────────────────

// Everything under kit/ except resource/ (dev-only), skills/ (installed separately) and the top-level CHANGELOG.md.
function listKitFiles (dir, base = dir) {
  const files = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name)
    const rel = path.relative(base, abs).split(path.sep).join('/')
    if (rel === 'resource' || rel === 'skills' || rel === 'CHANGELOG.md') continue
    if (entry.isDirectory()) files.push(...listKitFiles(abs, base))
    else if (entry.isFile()) files.push(rel)
  }
  return files.sort()
}

function readManifest (target) {
  try {
    const list = JSON.parse(readKitFile(target, MANIFEST_FILE))
    return Array.isArray(list) ? list.filter(f => typeof f === 'string') : null
  } catch { return null }
}

// Delete a previously installed file and prune directories it leaves empty.
// Manifest entries that resolve outside the target are ignored.
function removeStale (target, relFile) {
  const abs = path.resolve(target, relFile)
  const r = path.relative(target, abs)
  if (!r || r === '..' || r.startsWith('..' + path.sep) || path.isAbsolute(r)) return false
  try { fs.rmSync(abs, { force: true }) } catch { return false }
  for (let d = path.dirname(abs); d !== target; d = path.dirname(d)) {
    try { fs.rmdirSync(d) } catch { break }   // throws while the directory is non-empty
  }
  return true
}

// Paths in the skills manifest include files and the Claude Code directory links.
const SKILLS_MANIFEST_FILE = '.craft-kit-skills.json'
const SKILLS_DEST          = '.agents/skills'
const CLAUDE_SKILLS_DEST   = '.claude/skills'

function skillPath (root, relativePath) {
  const parts = relativePath.split('/')
  if (parts.some(part => !part || /[\\:]|[. ]$/.test(part))) return null
  let dir = root
  for (const part of parts.slice(0, -1)) {
    dir = path.join(dir, part)
    const entry = fs.lstatSync(dir, { throwIfNoEntry: false })
    if (entry && !entry.isDirectory()) return null
  }
  return path.join(dir, parts.at(-1))
}

function isSkillLink (link, dest) {
  return fs.lstatSync(link, { throwIfNoEntry: false })?.isSymbolicLink() &&
    path.relative(dest, path.resolve(path.dirname(link), fs.readlinkSync(link))) === ''
}

function installKitSkills (src, projectRoot, previous) {
  const skillsDir = path.join(src, 'skills')
  const files = fs.existsSync(skillsDir) ? listKitFiles(skillsDir) : []
  const names = [...new Set(files.map(file => file.split('/')[0]))]
  const installed = new Set(files.map(file => `${SKILLS_DEST}/${file}`))
  for (const file of files) {
    const rel = `${SKILLS_DEST}/${file}`
    const dest = skillPath(projectRoot, rel)
    if (!dest || fs.lstatSync(dest, { throwIfNoEntry: false })?.isSymbolicLink()) {
      throw new Error(`Cannot safely write kit skill at ${rel}`)
    }
    fs.mkdirSync(path.dirname(dest), { recursive: true })
    fs.copyFileSync(path.join(skillsDir, file), dest)
  }

  let removed = 0
  for (const rel of previous) {
    if (installed.has(rel)) continue
    const inClaude = rel.startsWith(CLAUDE_SKILLS_DEST + '/')
    if (!inClaude && !rel.startsWith(SKILLS_DEST + '/')) continue
    const abs = skillPath(projectRoot, rel)
    if (!abs) continue
    const entry = fs.lstatSync(abs, { throwIfNoEntry: false })
    if (inClaude && rel.split('/').length === 3) {
      const name = path.basename(abs)
      if (!names.includes(name) && isSkillLink(abs, path.join(projectRoot, SKILLS_DEST, name)) && removeStale(projectRoot, rel)) removed++
    } else if (entry?.isFile() && removeStale(projectRoot, rel)) {
      removed++
    }
  }

  for (const name of names) {
    const rel = `${CLAUDE_SKILLS_DEST}/${name}`
    const link = skillPath(projectRoot, rel)
    const dest = path.join(projectRoot, SKILLS_DEST, name)
    if (link && !fs.lstatSync(link, { throwIfNoEntry: false })) {
      fs.mkdirSync(path.dirname(link), { recursive: true })
      try {
        const windows = process.platform === 'win32'
        fs.symlinkSync(windows ? dest : path.relative(path.dirname(link), dest), link, windows ? 'junction' : 'dir')
      } catch (err) {
        if (err.code !== 'EEXIST') throw err
      }
    }
    if (link && isSkillLink(link, dest)) {
      installed.add(rel)
    } else {
      // A legacy skill may share its folder with user files. Restore only the kit files
      // previously tracked there, while leaving unrelated Claude skill folders intact.
      const legacy = files.filter(file => file.startsWith(name + '/') && previous.includes(`${CLAUDE_SKILLS_DEST}/${file}`))
      if (link && fs.lstatSync(link, { throwIfNoEntry: false })?.isDirectory()) {
        for (const file of legacy) {
          const legacyRel = `${CLAUDE_SKILLS_DEST}/${file}`
          const legacyDest = skillPath(projectRoot, legacyRel)
          if (!legacyDest || fs.lstatSync(legacyDest, { throwIfNoEntry: false })) continue
          fs.mkdirSync(path.dirname(legacyDest), { recursive: true })
          fs.copyFileSync(path.join(projectRoot, SKILLS_DEST, file), legacyDest, fs.constants.COPYFILE_EXCL)
          installed.add(legacyRel)
        }
      }
      console.log(`  ${yellow('!')}  Kept existing Claude skill path ${rel}; could not link it to ${SKILLS_DEST}/${name}.`)
    }
  }
  return { files: [...installed].sort(), names, removed }
}

function readJsonList (dir, name) {
  try {
    const list = JSON.parse(readKitFile(dir, name))
    return Array.isArray(list) ? list.filter(f => typeof f === 'string') : null
  } catch { return null }
}

// ─── Output blocks ────────────────────────────────────────────────────────────

function section (n, title, note = '') {
  console.log(`\n  ${HR}`)
  console.log(`  ${bold(`Step ${n} of 3`)}  ${SYM.dot}  ${bCyan(title)}${note ? '  ' + dim(note) : ''}`)
  console.log(`  ${HR}\n`)
}

const HARNESS_INSTALL = [
  ['Claude Code', cyan('/plugin install superpowers@claude-plugins-official')],
  ['Cursor',      cyan('/add-plugin superpowers')],
  ['Codex CLI',   `${cyan('/plugins')}  then search "superpowers"`],
  ['Kimi Code',   `${cyan('/plugins')}  then Marketplace > Superpowers`],
  ['OpenCode',    `Ask your agent to fetch and follow:\n                 ${dim('https://raw.githubusercontent.com/obra/superpowers/main/.opencode/INSTALL.md')}`],
]

function printSuperpowers () {
  section(1, 'Superpowers', '(installed inside your AI session)')
  console.log(`  Superpowers — https://github.com/obra/superpowers`)
  console.log(`  Install from INSIDE your AI coding session. Command varies by harness:\n`)
  for (const [name, how] of HARNESS_INSTALL) console.log(`    ${name.padEnd(11)}  ${SYM.arrow}  ${how}`)
  console.log(`\n  Full guide: ${dim('https://github.com/obra/superpowers#installation')}`)
}

function printBanner (version) {
  // Generated with: npx figlet-cli "CRAFT-KIT" (Standard font)
  const art = [
    '   ____ ____      _    _____ _____     _  _____ _____ ',
    '  / ___|  _ \\    / \\  |  ___|_   _|   | |/ /_ _|_   _|',
    ' | |   | |_) |  / _ \\ | |_    | |_____| \' / | |  | |  ',
    ' | |___|  _ <  / ___ \\|  _|   | |_____| . \\ | |  | |  ',
    '  \\____|_| \\_\\/_/   \\_\\_|     |_|     |_|\\_\\___| |_|  ',
  ]
  console.log()
  art.forEach(row => console.log(bCyan(bold(row))))
  console.log()
  console.log(`  ${dim('AI-agent workflow kit')}  ${dim('·')}  ${dim('v' + version)}`)
  console.log()
}

function printQuickStart (rel) {
  console.log(`
  ${HR}
  ${bCyan('Quick start')}
  ${HR}

  ${SYM.dot} ${bold('Not sure where to start?')}
    Say:  ${yellow('"Start using ' + rel + '/START.md."')}

  ${SYM.dot} ${bold('New project')}
    ${cyan('1.')} Have your documents ready (requirements, notes, research, tickets; any format, no template needed), or just your idea. ${dim('Optional form: ' + rel + '/templates/phase-1-kickoff.md')}
    ${cyan('2.')} Open your AI assistant with this folder as the working directory
    ${cyan('3.')} Say:  ${yellow('"Start Phase 1 using ' + rel + '/phase-1-bootstrap.md. My documents are at <paths>, or here is my idea: ..."')}

  ${SYM.dot} ${bold('Existing project')}  ${dim('(skip Phase 1)')}
    Share  ${yellow(rel + '/phase-2.md')}  and say:  ${yellow('"Run Phase 2 using ' + rel + '/phase-2.md."')}
    If the project predates this kit version (missing docs/backlog.json, docs/data-model.md or docs/flows.md), first say:  ${yellow('"Run the project upgrade using ' + rel + '/phase-upgrade.md."')}
    If the codebase has no kit documents yet (no docs/constitution.md or docs/architecture.md), first say:  ${yellow('"Run Adopt using ' + rel + '/phase-adopt.md."')}

  ${SYM.dot} ${bold('Bug fix')}
    Share  ${yellow(rel + '/phase-bug-fix.md')}  and describe the problem

  ${SYM.dot} ${bold('Admin site')}  ${dim('(an admin feature, after Phase 2 has shipped)')}
    Share  ${yellow(rel + '/phase-maintenance.md')}  and describe the admin feature; the intake loads  ${yellow(rel + '/guides/admin-checklist.md')}

  ${SYM.dot} ${bold('Developer onboarding')}  ${dim('(any time)')}
    Share  ${yellow(rel + '/phase-onboarding.md')}  and say:  ${yellow('"Run developer onboarding using ' + rel + '/phase-onboarding.md."')}

  ${SYM.dot} ${bold('Browse project docs')}  ${dim('(any time; read-only web view of docs/, needs Node and network on first run)')}
    Run  ${yellow('node ' + rel + '/scripts/view-docs.js')}  from the project root; add  ${yellow('--build')}  for a static site

  ${SYM.dot} ${bold('Docs')}  ${dim('https://khoaly2003.github.io/craft-kit')}
  ${HR}
`)
}

// --codex: write .codex/hooks.json for the audit recorder. Returns true when the hooks were written.
function wireCodex (projectRoot, relFromRoot) {
  if (lite.wireCodexHooks(projectRoot, relFromRoot) !== 'ok') {
    console.log(`  ${yellow('!')}  .codex/hooks.json is not valid JSON; Codex audit hooks not written. Fix the file and re-run with --force.\n`)
    return false
  }
  lite.ensureGitignore(projectRoot)
  console.log(`  ${SYM.check}  Codex audit hooks  ${SYM.arrow}  .codex/hooks.json ${dim('(records to docs/audit/, git-ignored)')}`)
  console.log(`  ${dim('Codex asks you to review new hooks once: open the project in Codex, run /hooks and trust them. They load only for a trusted project.')}`)
  if (!fs.existsSync(path.join(projectRoot, '.git'))) {
    console.log(`  ${yellow('!')}  No .git in the project root: the Codex hooks find the root with git, so run  git init  first or they will not record.`)
  }
  console.log('')
  return true
}

function printLiteQuickStart (rel, wired) {
  console.log(`
  ${HR}
  ${bCyan('Quick start (lite)')}
  ${HR}

  ${SYM.dot} ${bold('Open your AI assistant in this project and just describe what you want:')}
    ${yellow('"I want to build ..."')}
    ${dim(wired.hook ? 'CLAUDE.md now points the AI at ' + rel + '/START.md automatically.' : 'No workflow block written (--no-hook). Start with: "Start using ' + rel + '/START.md."')}

  ${SYM.dot} ${bold('Conversation audit')}  ${dim(wired.audit ? (wired.codex ? '(Claude Code and Codex)' : '(Claude Code only; no Codex detected, --codex adds it)') : '')}
    ${wired.audit ? 'Recorded to ' + yellow('docs/audit/<date>-<session>.md') + ' (git-ignored).' : dim('Off (--no-audit).')}

  ${SYM.dot} ${bold('UI project?')}  ${dim('optional')}
    ${TASTE_SKILL_CMD}
  ${HR}
`)
}

function usage () {
  return `
  ${bold('craft-kit')} v${PKG.version}

  ${bold('Usage')}
    npx github:KhoaLy2003/craft-kit [target-dir] [flags]

  ${bold('Arguments')}
    target-dir    Directory to install the kit into  (default: ./kit)

  ${bold('Flags')}
    --force         Update an existing install (overwrites kit files, removes
                    kit files dropped since the last install)
    --skip-setup    Copy kit files only; skip skill/agent setup
    --lite          Install the lightweight kit (kit-lite/, default ./kit-lite) for
                    small personal projects; adds a workflow block to CLAUDE.md
                    and conversation-audit hooks to .claude/settings.json
    --no-hook       With --lite: do not write the workflow block into CLAUDE.md / AGENTS.md
                    (the AI is then not asked for audit tags either)
    --no-audit      Do not wire the audit hooks or the .gitignore entry (both kits)
    --codex         Wire the audit hooks for Codex in .codex/hooks.json even if Codex is not
                    detected. Done automatically when the project has a .codex/ folder or
                    Codex is installed (~/.codex); review the hooks once with /hooks in Codex
    --no-codex      Never write .codex/hooks.json
    --update-all    Update every install recorded on this machine (all repos, both kits)
                    with --force --skip-setup; add --dry-run to only list what would change
    --scan <dir>    Find installs under <dir> (older ones are not recorded yet) and record them;
                    combine with --update-all to update them right away
    --dry-run       With --update-all: change nothing, only report
    --version       Print version and exit
    --help          Show this message

  ${bold('Examples')}
    npx github:KhoaLy2003/craft-kit                      install to ./kit/
    npx github:KhoaLy2003/craft-kit ./my-project/kit     install to a custom path
    npx github:KhoaLy2003/craft-kit --force              update an existing install
    npx github:KhoaLy2003/craft-kit --skip-setup         kit files only, no setup prompt
    npx github:KhoaLy2003/craft-kit --scan ~/projects --update-all   find and update every repo
`
}

// ─── Interactive setup (TTY) ──────────────────────────────────────────────────

async function interactiveSetup () {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  // Ctrl+D closes readline and would leave a pending question unanswered, so the process exits
  // before the quick start prints. A closed input answers "n".
  let closed = false
  rl.on('close', () => { closed = true })
  const ask = question => new Promise(resolve => {
    if (closed) return resolve('n')
    rl.once('close', () => resolve('n'))
    rl.question(`  ${bYellow('?')}  ${question} ${dim('[Y/n]')} `, resolve)
  })
  const yes = async question => (await ask(question)).trim().toLowerCase() !== 'n'

  console.log(`  ${dim('Three quick steps to unlock the full Phase 1–2 workflow.')}`)
  printSuperpowers()

  section(2, 'Design skills', '(installed via npx)')
  await offerSkill(yes, {
    question: 'Install design-taste-frontend now via npx?',
    display: 'design-taste-frontend',
    repo: TASTE_SKILL_REPO,
    names: [TASTE_SKILL_NAME],
    cmd: TASTE_SKILL_CMD,
  })
  await offerSkill(yes, {
    question: 'Install archify (diagram generation) now via npx?',
    display: 'archify',
    repo: ARCHIFY_SKILL_REPO,
    names: [ARCHIFY_SKILL_NAME],
    cmd: ARCHIFY_SKILL_CMD,
  })

  section(3, 'Review skills', '(installed via npx)')
  await offerSkill(yes, {
    question: 'Install the 4 review skills (code-review-and-quality, code-simplification, security-and-hardening, performance-optimization) now via npx?',
    display: 'Review skills',
    repo: REVIEW_SKILLS_REPO,
    names: REVIEW_SKILL_NAMES,
    cmd: REVIEW_SKILLS_CMD,
  })
  rl.close()
}

// ─── --update-all / --scan ────────────────────────────────────────────────────

// Short labels for a list of installs: `<repo>/<kit folder>`; where two share a label, the full path with ~ for home.
function installLabels (list) {
  const short = e => `${path.basename(e.root)}/${e.dir.split(path.sep).join('/')}`
  const count = new Map()
  for (const e of list) count.set(short(e), (count.get(short(e)) || 0) + 1)
  const home = require('os').homedir()
  const labels = new Map()
  for (const e of list) {
    const full = registry.kitPath(e)
    labels.set(registry.kitPath(e), count.get(short(e)) > 1
      ? (full.startsWith(home + path.sep) ? '~' + path.sep + path.relative(home, full) : full)
      : short(e))
  }
  return { label: e => labels.get(registry.kitPath(e)), width: Math.max(0, ...[...labels.values()].map(l => l.length)) }
}
const byName = (a, b) => path.basename(a.root).localeCompare(path.basename(b.root)) || registry.kitPath(a).localeCompare(registry.kitPath(b))

function runRegistryCommands (args) {
  const updateAll = args.includes('--update-all')
  const dryRun    = args.includes('--dry-run')
  const scanAt    = args.indexOf('--scan')
  const scanDir   = scanAt >= 0 ? args[scanAt + 1] : null
  if (scanAt >= 0 && (!scanDir || scanDir.startsWith('-'))) die('--scan needs a folder to search, e.g. --scan ~/projects')
  const extra = args.filter((a, i) => a !== '--update-all' && a !== '--dry-run' && a !== '--scan' && !(scanAt >= 0 && i === scanAt + 1))
  if (extra.length) die(`${extra.join(' ')} does not combine with ${updateAll ? '--update-all' : '--scan'}. These commands take only --update-all, --scan <dir> and --dry-run.`)
  if (dryRun && !updateAll) die('--dry-run only applies with --update-all')

  console.log(`\n  ${bold('craft-kit')} v${PKG.version}\n`)
  let scanned = []
  if (scanDir) {
    const found = scanned = registry.scan(path.resolve(process.cwd(), scanDir)).sort(byName)
    if (found.length === 0) console.log(`  ${dim('No installs found under ' + scanDir + '.')}\n`)
    const names = installLabels(found)
    for (const e of found) console.log(`  ${SYM.check}  found  ${e.kind}  ${names.label(e).padEnd(names.width)}`)
    if (found.length && !dryRun) {
      if (registry.register(found)) console.log(`\n  ${dim('Recorded in ' + registry.registryFile())}\n`)
      else console.log(`\n  ${yellow('!')}  Could not write ${registry.registryFile()}.\n`)
    }
  }
  if (!updateAll) return

  const list = registry.load()
  if (dryRun) for (const e of scanned) if (!list.some(x => registry.kitPath(x) === registry.kitPath(e))) list.push(e)
  list.sort(byName)
  const names = installLabels(list)
  if (list.length === 0) {
    console.log(`  ${dim('No installs recorded yet. Install or update a repo once, or run --scan <folder> to find them.')}\n`)
    return
  }
  const gone = []
  const updated = []
  let failed = 0, current = 0
  for (const e of list) {
    const where = names.label(e).padEnd(names.width)
    const have = registry.installedVersion(e)
    if (have === undefined) {
      gone.push(e)
      console.log(`  ${yellow('!')}  missing      ${where}  ${dim('(no longer a kit install' + (dryRun ? '' : '; removed from the list') + ')')}`)
    } else if (have === PKG.version) {
      current++
      console.log(`  ${dim('=')}  up to date   ${where}  ${dim('v' + have)}`)
    } else if (dryRun) {
      updated.push(e)
      console.log(`  ${SYM.arrow}  would update ${where}  ${dim((have ? 'v' + have : 'unknown version') + ' → v' + PKG.version)}`)
    } else {
      const childArgs = [__filename, e.dir, '--force', '--skip-setup', ...(e.kind === 'lite' ? ['--lite'] : []), ...e.flags]
      const r = spawnSync(process.execPath, childArgs, { cwd: e.root, input: '', encoding: 'utf8' })
      if (r.status === 0) {
        updated.push(e)
        console.log(`  ${SYM.check}  updated      ${where}  ${dim((have ? 'v' + have : 'unknown version') + ' → v' + PKG.version)}`)
      } else {
        failed++
        const why = ((r.stderr || r.stdout || '').trim().split('\n').pop() || 'installer failed').trim()
        console.log(`  ${SYM.cross}  failed       ${where}  ${dim(why)}`)
      }
    }
  }
  if (!dryRun && gone.length) registry.prune(gone)

  console.log(`\n  ${bold(dryRun ? 'Dry run' : 'Done')}: ${updated.length} ${dryRun ? 'to update' : 'updated'}, ${current} up to date, ${gone.length} missing${failed ? ', ' + failed + ' failed' : ''}.\n`)
  const full = updated.filter(e => e.kind === 'full')
  if (!dryRun && full.length) {
    console.log(`  ${dim('Only kit files were refreshed. If a project predates this version, open it and say:')}`)
    for (const e of full) console.log(`    ${dim(names.label(e) + '  →  "Run the project upgrade using ' + e.dir.split(path.sep).join('/') + '/phase-upgrade.md."')}`)
    console.log('')
  }
  if (failed) process.exitCode = 1
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main () {
  const args = process.argv.slice(2)

  const unknown = args.filter(a => a.startsWith('-') && !KNOWN_FLAGS.has(a))
  if (unknown.length) {
    console.error(`\n  ${SYM.cross}  Unknown flag${unknown.length > 1 ? 's' : ''}: ${unknown.join(' ')}`)
    console.error(usage())
    process.exit(1)
  }
  if (args.includes('--help') || args.includes('-h')) {
    console.log(usage())
    return
  }
  if (args.includes('--version') || args.includes('-v')) {
    console.log(PKG.version)
    return
  }

  if (args.includes('--update-all') || args.includes('--scan') || args.includes('--dry-run')) return runRegistryCommands(args)

  const force     = args.includes('--force')
  const skipSetup = args.includes('--skip-setup')
  const isLite    = args.includes('--lite')
  const noHook    = args.includes('--no-hook')
  const noAudit   = args.includes('--no-audit')
  // Codex hooks: forced by --codex, otherwise written when Codex is detected; --no-codex and --no-audit win.
  const wantCodex = root => !noAudit && !args.includes('--no-codex') && (args.includes('--codex') || lite.codexDetected(root))
  if (noHook && !isLite) {
    console.error(`\n  ${SYM.cross}  --no-hook only applies with --lite`)
    console.error(usage())
    process.exit(1)
  }
  const kitDirName = isLite ? 'kit-lite' : 'kit'
  const cwd       = process.cwd()
  const targetArg = args.find(a => !a.startsWith('-'))
  const target    = targetArg ? path.resolve(cwd, targetArg) : path.join(cwd, kitDirName)
  const rel       = path.relative(cwd, target) || '.'
  const src       = path.join(__dirname, '..', kitDirName)

  if (!fs.existsSync(src)) die(`Internal error: ${kitDirName}/ directory not found in this package.`)

  // The project root: the working directory when the target is inside it (so a nested target never makes a
  // subfolder look like the project), otherwise the target's parent.
  const relToCwd    = path.relative(cwd, target)
  const projectRoot = relToCwd && !relToCwd.startsWith('..') && !path.isAbsolute(relToCwd) ? cwd : path.dirname(target)
  // Lite wires CLAUDE.md and .claude/settings.json at the project root, and its hook paths are relative to it.
  if (isLite && (target === cwd || path.dirname(target) !== projectRoot)) {
    die(`--lite needs the kit folder directly inside the project root (the current directory), e.g. ./kit-lite. Got ${rel}/. Run from the project root, or pass a folder name without subfolders.`)
  }

  // Lite ships in the same release as the full kit: one package version, one changelog.
  const kitVersion = PKG.version
  const flagHint  = isLite ? ' --lite' : ''
  const changelog = 'https://github.com/KhoaLy2003/craft-kit/blob/main/kit/CHANGELOG.md'

  // One project, one kit: the full and lite kits cannot be mixed, and --force does not override this.
  const otherKit = lite.findOtherKit(projectRoot, target, isLite ? 'lite' : 'full')
  if (otherKit) {
    const have = otherKit.kind === 'full' ? 'the full kit' : 'the lite kit'
    const want = isLite ? 'the lite kit' : 'the full kit'
    console.error(`
  ${SYM.cross}  This project already uses ${bold(have)} (${otherKit.where}).
     One project uses one kit, so installing ${want} here is blocked (--force does not override this).
     To switch, first remove ${have}: its folder, ${otherKit.kind === 'full' ? 'docs/.craft-kit.json' : 'the "craft-kit-lite" block in CLAUDE.md / AGENTS.md'} and its hooks/blocks. Or use a different project folder.
`)
    process.exit(1)
  }

  // Preflight
  let existing = []
  try {
    existing = fs.readdirSync(target)
  } catch (err) {
    if (err.code === 'ENOTDIR') die(`Cannot install into ${bold(rel)}: a file exists where a directory is needed.`)
    if (err.code !== 'ENOENT') die(`Cannot read ${bold(rel)}: ${err.message}`)
  }
  const prevVersion  = (readKitFile(target, VERSION_FILE) || '').trim() || null
  const prevManifest = readManifest(target)
  const prevSkills   = force ? (readJsonList(target, SKILLS_MANIFEST_FILE) || []) : []
  // Install project skills only when the target sits inside the working directory.
  const withSkills   = projectRoot === cwd

  if (existing.length > 0 && !force) {
    const versionLine = !prevVersion
      ? `  ${dim('Installed:')}  ${dim('unknown version')}`
      : prevVersion === kitVersion
        ? `  ${dim('Installed:')}  v${prevVersion}  ${dim('(already up to date)')}`
        : `  ${dim('Installed:')}  ${yellow('v' + prevVersion)}  ${SYM.arrow}  ${bold('v' + kitVersion)}  ${dim('(update available)')}`
    console.error(`
  ${SYM.cross}  ${bold(rel + '/')} already exists.
${versionLine}

  To upgrade:
     npx github:KhoaLy2003/craft-kit${flagHint} --force
`)
    process.exit(1)
  }

  printBanner(kitVersion)

  // Copy
  const files = listKitFiles(src)
  let skills = { files: [], names: [], removed: 0 }
  try {
    for (const file of files) {
      const dest = path.join(target, ...file.split('/'))
      fs.mkdirSync(path.dirname(dest), { recursive: true })
      fs.copyFileSync(path.join(src, ...file.split('/')), dest)
    }
    // Skills come from the full kit's kit/skills/ for both kits: the lite kit ships no skills of its own.
    if (withSkills) skills = installKitSkills(path.join(__dirname, '..', 'kit'), projectRoot, prevSkills)
  } catch (err) {
    die(`Copy failed: ${err.message}`)
  }

  // Drop kit files that earlier versions installed and this version no longer ships.
  let removed = skills.removed
  if (force && prevManifest) {
    const current = new Set(files)
    for (const file of prevManifest) {
      if (!current.has(file) && removeStale(target, file)) removed++
    }
  }
  fs.writeFileSync(path.join(target, VERSION_FILE), kitVersion + '\n', 'utf8')
  fs.writeFileSync(path.join(target, MANIFEST_FILE), JSON.stringify(files, null, 2) + '\n', 'utf8')
  // Remember this install so `--update-all` can refresh it later. Best effort: never fails the install.
  if (!registry.register([{ root: cwd, dir: rel, kind: isLite ? 'lite' : 'full', flags: args.filter(a => registry.PERSIST_FLAGS.includes(a)) }])) {
    console.log(`  ${yellow('!')}  Could not record this install in ${registry.registryFile()}; --update-all will not see it. Use --scan later.\n`)
  }
  if (withSkills) fs.writeFileSync(path.join(target, SKILLS_MANIFEST_FILE), JSON.stringify(skills.files, null, 2) + '\n', 'utf8')

  if (force && prevVersion && prevVersion !== kitVersion) {
    console.log(`  ${SYM.check}  Kit upgraded  ${SYM.arrow}  ${dim('v' + prevVersion)} ${SYM.arrow} ${bold('v' + kitVersion)}  ${dim('(' + rel + '/')}\n`)
    console.log(`  ${dim('What changed:')}  ${cyan(changelog)}\n`)
  } else {
    console.log(`  ${SYM.check}  Kit installed  ${SYM.arrow}  ${bold(rel + '/')}\n`)
  }
  if (skills.names.length > 0) {
    console.log(`  ${SYM.check}  Kit skills  ${SYM.arrow}  ${dim(SKILLS_DEST + '/')}  ${dim('(' + skills.names.join(', ') + ')')}\n`)
  }
  if (removed > 0) {
    console.log(`  ${dim(`Removed ${removed} file${removed > 1 ? 's' : ''} no longer part of the kit.`)}\n`)
  } else if (force && !prevManifest && existing.length > 0) {
    console.log(`  ${dim('No install manifest found: files renamed or removed since an older version may linger — delete the kit folder and reinstall for a clean copy.')}\n`)
  }

  // Lite: wire the project (workflow block, audit hooks, .gitignore) at the project root.
  // Hooks go first: the workflow block asks the AI for the `[audit]` tag line only when the hooks that read it were written.
  const wired = { hook: false, audit: false, codex: false }
  if (isLite) {
    const relFromRoot = path.relative(projectRoot, target)
    if (!noAudit) {
      if (lite.wireAuditHooks(projectRoot, relFromRoot) === 'ok') {
        lite.ensureGitignore(projectRoot)
        wired.audit = true
        console.log(`  ${SYM.check}  Audit hooks  ${SYM.arrow}  .claude/settings.json ${dim('(records to docs/audit/, git-ignored)')}\n`)
      } else {
        console.log(`  ${yellow('!')}  .claude/settings.json is not valid JSON; audit hooks not written, and the AI is not asked for audit tags. Fix the file and re-run with --lite --force.\n`)
      }
      if (wantCodex(projectRoot) && wireCodex(projectRoot, relFromRoot)) { wired.codex = true; wired.audit = true }
    }
    if (!noHook) {
      const written = lite.writeWorkflowBlock(projectRoot, lite.posix(relFromRoot), wired.audit)
      wired.hook = true
      if (lite.hasFullKitBlock(projectRoot)) {
        console.log(`  ${yellow('!')}  The full kit's "Workflow (craft-kit)" block is also in CLAUDE.md / AGENTS.md. Both blocks tell the AI where to start; keep the one you want for this project.\n`)
      }
      console.log(`  ${SYM.check}  Workflow block  ${SYM.arrow}  ${written.map(([f, how]) => `${f} (${how})`).join(', ')}\n`)
    } else if (wired.audit) {
      console.log(`  ${dim('--no-hook: the AI is not asked to add the [audit] tag line, so every reply is recorded with Tag: (missing).')}\n`)
    }
  }

  // Full kit: wire the same audit hooks as lite (no workflow block: Phase 1 Step 8 writes that, with the tag instruction).
  // Hooks live in the project root's .claude/, so only wire them when the target sits inside the working directory.
  if (!isLite && withSkills && !noAudit) {
    if (lite.wireAuditHooks(projectRoot, path.relative(projectRoot, target)) === 'ok') {
      lite.ensureGitignore(projectRoot)
      console.log(`  ${SYM.check}  Audit hooks  ${SYM.arrow}  .claude/settings.json ${dim('(records to docs/audit/, git-ignored)')}
`)
    } else {
      console.log(`  ${yellow('!')}  .claude/settings.json is not valid JSON; audit hooks not written. Fix the file and re-run with --force.
`)
    }
    if (wantCodex(projectRoot)) wireCodex(projectRoot, path.relative(projectRoot, target))
  }

  // Existing project missing documents the current kit expects: point at the single upgrade entry point.
  // Keep this list in step with the registry in kit/phase-upgrade.md. File-existence checks only, except the constitution's `## Verification Commands` heading.
  // Assumes the kit sits directly under the project root (default ./kit); a deeper custom target yields no hint.
  const docsDir = path.join(path.resolve(target, '..'), 'docs')
  const has = f => fs.existsSync(path.join(docsDir, f))
  const missing = []
  if (has('roadmap.md') && !has('backlog.json')) missing.push('docs/backlog.json')
  if (has('architecture.md')) {
    for (const f of ['data-model.md', 'flows.md', 'api.md']) if (!has(f)) missing.push('docs/' + f)
  }
  if (has('constitution.md')) {
    const constitution = fs.readFileSync(path.join(docsDir, 'constitution.md'), 'utf8')
    if (!/^## Verification Commands\s*$/m.test(constitution)) missing.push('the Verification Commands section in docs/constitution.md')
  }
  if (!isLite && missing.length > 0) {
    console.log(`  ${dim('Existing project detected: missing ' + missing.join(', ') + '. Run: "Run the project upgrade using ' + rel + '/phase-upgrade.md."')}\n`)
  }

  // Post-install: skills (full kit only; lite prints its own quick start)
  if (isLite) {
    printLiteQuickStart(rel, wired)
    return
  }
  if (!skipSetup) {
    if (process.stdin.isTTY) {
      await interactiveSetup()
    } else {
      // Non-interactive (CI / piped stdin): print everything, run nothing.
      printSuperpowers()
      section(2, 'Design skills')
      console.log(`  Run in your terminal:\n    ${TASTE_SKILL_CMD}`)
      console.log(`\n  Diagram generation (archify):\n    ${ARCHIFY_SKILL_CMD}`)
      section(3, 'Review skills')
      console.log(`  Run in your terminal:\n    ${REVIEW_SKILLS_CMD}`)
    }
  }
  printQuickStart(rel)
}

main().catch(err => die(err.message))

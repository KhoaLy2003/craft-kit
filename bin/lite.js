'use strict'

// Project wiring for `craft-kit --lite`: the workflow block in CLAUDE.md / AGENTS.md,
// the Claude Code audit hooks in .claude/settings.json, and the .gitignore entry.
// Every function is idempotent and only touches its own marked block or entries.

const fs   = require('fs')
const path = require('path')

const BLOCK_START = '<!-- craft-kit-lite:start -->'
const BLOCK_END   = '<!-- craft-kit-lite:end -->'
const RECORDER    = 'audit/record.js'
const HOOKS       = [['UserPromptSubmit', 'prompt'], ['Stop', 'stop'], ['SessionEnd', 'end']]

const posix = p => p.split(path.sep).join('/')

// True for a hook entry written by this kit, in the current exec form or the earlier shell-string form.
function isLiteHook (h) {
  if (!h) return false
  if (typeof h.command === 'string' && h.command.includes(RECORDER)) return true
  return Array.isArray(h.args) && h.args.some(a => typeof a === 'string' && a.includes(RECORDER))
}

function workflowBlock (rel, audit) {
  const lines = [
    BLOCK_START,
    '## Workflow (craft-kit-lite)',
    `When the user asks to build, add or fix something, first read \`${rel}/START.md\` and follow it.`,
    'Write no code before the brief, spec and plan are approved.',
  ]
  if (audit) {
    lines.push(
      'End every reply with one last line `[audit] step=<0-6> gate=<none|soft|hard> kind=<kind>` (for example `[audit] step=4 gate=none kind=build`). A hook records it.',
      '- `step`: 1-6 only for work inside that workflow step; `0` for anything else (review, status question, tweak, bug fix, writing).',
      '- `kind`, exactly one of: clarify, brief, spec, plan, build, fix, review, verify, docs, ship, status, answer.',
      '- `gate=hard` only on the reply that asks the user for approval; `none` otherwise.'
    )
  }
  lines.push(BLOCK_END)
  return lines.join('\n')
}

// Replace the marked block in `file`, append it, or create the file. Content outside the markers is untouched.
function upsertBlock (file, block) {
  let text = null
  try { text = fs.readFileSync(file, 'utf8') } catch { /* missing */ }
  if (text === null) {
    fs.writeFileSync(file, block + '\n', 'utf8')
    return 'created'
  }
  const start = text.indexOf(BLOCK_START)
  const end   = text.indexOf(BLOCK_END, start + 1)
  if (start !== -1 && end > start) {
    fs.writeFileSync(file, text.slice(0, start) + block + text.slice(end + BLOCK_END.length), 'utf8')
    return 'updated'
  }
  // A dangling marker (one half of a block, e.g. after a hand edit) would otherwise be duplicated on append.
  const cleaned = text.split(BLOCK_START).join('').split(BLOCK_END).join('')
  fs.writeFileSync(file, cleaned.replace(/\s*$/, '') + '\n\n' + block + '\n', 'utf8')
  return 'added'
}

// CLAUDE.md always (created if neither file exists); AGENTS.md only if it already exists.
function writeWorkflowBlock (projectRoot, rel, audit) {
  const block = workflowBlock(rel, audit)
  const out = []
  const claude = path.join(projectRoot, 'CLAUDE.md')
  const agents = path.join(projectRoot, 'AGENTS.md')
  out.push(['CLAUDE.md', upsertBlock(claude, block)])
  if (fs.existsSync(agents)) out.push(['AGENTS.md', upsertBlock(agents, block)])
  return out
}

// Merge our three hooks into .claude/settings.json, replacing earlier lite entries and keeping everything else.
// Exec form (`command` + `args`, no shell) so it behaves the same under sh, Git Bash and PowerShell;
// Claude Code substitutes ${CLAUDE_PROJECT_DIR} itself.
// Returns 'ok', or 'invalid' when the existing file is not valid JSON (it is then left untouched).
function wireAuditHooks (projectRoot, rel) {
  const file = path.join(projectRoot, '.claude', 'settings.json')
  let settings = {}
  if (fs.existsSync(file)) {
    try { settings = JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return 'invalid' }
    if (!settings || typeof settings !== 'object' || Array.isArray(settings)) return 'invalid'
  }
  if (!settings.hooks || typeof settings.hooks !== 'object' || Array.isArray(settings.hooks)) settings.hooks = {}

  for (const [event, mode] of HOOKS) {
    const groups = Array.isArray(settings.hooks[event]) ? settings.hooks[event] : []
    const kept = []
    for (const g of groups) {
      const inner = g && Array.isArray(g.hooks) ? g.hooks.filter(h => !isLiteHook(h)) : null
      if (inner === null) kept.push(g)
      else if (inner.length) kept.push({ ...g, hooks: inner })
    }
    kept.push({ hooks: [{ type: 'command', command: 'node', args: [`\${CLAUDE_PROJECT_DIR}/${posix(rel)}/${RECORDER}`, mode] }] })
    settings.hooks[event] = kept
  }

  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(settings, null, 2) + '\n', 'utf8')
  return 'ok'
}

// Codex: the same three hooks in .codex/hooks.json (project-level; Codex loads it only for a trusted project and
// asks the user to review it once with /hooks). Codex has no exec form, so the command is one string that is valid in
// both POSIX sh and the PowerShell Codex uses on Windows; git finds the project root whatever folder the session
// was opened in. Timeouts are seconds; SessionEnd gets 3 (Codex allows at most 3).
// Returns 'ok', or 'invalid' when the existing file is not valid JSON (it is then left untouched).
const CODEX_TIMEOUT = { UserPromptSubmit: 10, Stop: 10, SessionEnd: 3 }

function wireCodexHooks (projectRoot, rel) {
  const file = path.join(projectRoot, '.codex', 'hooks.json')
  let cfg = {}
  if (fs.existsSync(file)) {
    try { cfg = JSON.parse(fs.readFileSync(file, 'utf8')) } catch { return 'invalid' }
    if (!cfg || typeof cfg !== 'object' || Array.isArray(cfg)) return 'invalid'
  }
  if (!cfg.hooks || typeof cfg.hooks !== 'object' || Array.isArray(cfg.hooks)) cfg.hooks = {}

  for (const [event, mode] of HOOKS) {
    const groups = Array.isArray(cfg.hooks[event]) ? cfg.hooks[event] : []
    const kept = []
    for (const g of groups) {
      const inner = g && Array.isArray(g.hooks) ? g.hooks.filter(h => !isLiteHook(h)) : null
      if (inner === null) kept.push(g)
      else if (inner.length) kept.push({ ...g, hooks: inner })
    }
    kept.push({ hooks: [{ type: 'command', command: `node "$(git rev-parse --show-toplevel)/${posix(rel)}/${RECORDER}" ${mode}`, timeout: CODEX_TIMEOUT[event] }] })
    cfg.hooks[event] = kept
  }

  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n', 'utf8')
  return 'ok'
}

// Codex is in use when the project already has a .codex/ folder or Codex is installed on this machine
// ($CODEX_HOME, else ~/.codex). AGENTS.md alone is not a sign: many other tools read it.
function codexDetected (projectRoot) {
  const isDir = p => { try { return fs.statSync(p).isDirectory() } catch { return false } }
  const home = process.env.CODEX_HOME || path.join(require('os').homedir(), '.codex')
  return isDir(path.join(projectRoot, '.codex')) || isDir(home)
}

function ensureGitignore (projectRoot) {
  const file = path.join(projectRoot, '.gitignore')
  const entry = 'docs/audit/'
  let text = ''
  try { text = fs.readFileSync(file, 'utf8') } catch { /* missing */ }
  if (text.split(/\r?\n/).some(l => l.trim() === entry)) return false
  fs.writeFileSync(file, (text && !text.endsWith('\n') ? text + '\n' : text) + entry + '\n', 'utf8')
  return true
}

// True when CLAUDE.md or AGENTS.md also carries the full kit's workflow block (different kit, same project).
function hasFullKitBlock (projectRoot) {
  return ['CLAUDE.md', 'AGENTS.md'].some(f => {
    try { return /^## Workflow \(craft-kit\)\s*$/m.test(fs.readFileSync(path.join(projectRoot, f), 'utf8')) } catch { return false }
  })
}

// One project uses one kit. Returns the first sign that the OTHER kit ('full' | 'lite') is already in this
// project, or null. Only kit-specific signals count: an installed kit folder (by its manifest, any folder
// name), docs/.craft-kit.json (full kit's project record), the lite workflow block in CLAUDE.md / AGENTS.md.
function kindOfInstalledDir (dir) {
  try {
    const list = JSON.parse(fs.readFileSync(path.join(dir, '.craft-kit-manifest.json'), 'utf8'))
    if (!Array.isArray(list)) return null
    if (list.includes('step-1-setup.md') || list.includes('step-1-idea.md')) return 'lite'
    if (list.includes('phase-2.md')) return 'full'
  } catch { /* not an installed kit */ }
  return null
}

function findOtherKit (projectRoot, target, wanted) {
  const found = []
  const dirs = [target]
  try {
    for (const e of fs.readdirSync(projectRoot, { withFileTypes: true })) {
      if (e.isDirectory() && e.name !== 'node_modules' && !e.name.startsWith('.')) dirs.push(path.join(projectRoot, e.name))
    }
  } catch { /* unreadable root: nothing to find */ }
  for (const d of dirs) {
    const kind = kindOfInstalledDir(d)
    if (kind) found.push({ kind, where: (path.relative(projectRoot, d) || '.').split(path.sep).join('/') + '/' })
  }
  if (fs.existsSync(path.join(projectRoot, 'docs', '.craft-kit.json'))) found.push({ kind: 'full', where: 'docs/.craft-kit.json' })
  for (const f of ['CLAUDE.md', 'AGENTS.md']) {
    try {
      if (fs.readFileSync(path.join(projectRoot, f), 'utf8').includes(BLOCK_START)) found.push({ kind: 'lite', where: f })
    } catch { /* missing */ }
  }
  return found.find(x => x.kind !== wanted) || null
}

module.exports = { workflowBlock, writeWorkflowBlock, wireAuditHooks, wireCodexHooks, codexDetected, ensureGitignore, hasFullKitBlock, findOtherKit, posix }

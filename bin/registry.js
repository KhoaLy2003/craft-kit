'use strict'

// Registry of kit installs on this machine, so `--update-all` can refresh every repo in one go.
// Stored at ~/.craft-kit/installs.json (CRAFT_KIT_HOME overrides the folder, like the docs viewer).
// Entry: { root, dir, kind: 'full' | 'lite', flags: string[] }  — `dir` is the kit folder relative to `root`.

const fs = require('fs')
const os = require('os')
const path = require('path')

// Flags that change what an install wires; replayed when --update-all re-runs the installer.
const PERSIST_FLAGS = ['--no-audit', '--no-hook', '--no-codex', '--codex']
const MANIFEST_FILE = '.craft-kit-manifest.json'
const VERSION_FILE = '.craft-kit-version'
const SCAN_SKIP = new Set(['node_modules', '.git'])
const SCAN_MAX_DEPTH = 4

const registryFile = () => path.join(process.env.CRAFT_KIT_HOME || path.join(os.homedir(), '.craft-kit'), 'installs.json')

const isEntry = e => e && typeof e.root === 'string' && typeof e.dir === 'string' &&
  (e.kind === 'full' || e.kind === 'lite') && Array.isArray(e.flags) && e.flags.every(f => PERSIST_FLAGS.includes(f))

const kitPath = e => path.resolve(e.root, e.dir)
const keyOf = e => { const p = kitPath(e); return process.platform === 'win32' ? p.toLowerCase() : p }

function load () {
  try {
    const list = JSON.parse(fs.readFileSync(registryFile(), 'utf8'))
    return Array.isArray(list) ? list.filter(isEntry) : []
  } catch { return [] }
}

function save (list) {
  const file = registryFile()
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const tmp = file + '.tmp'
  fs.writeFileSync(tmp, JSON.stringify(list, null, 2) + '\n', 'utf8')
  fs.renameSync(tmp, file)
}

// Add or replace entries (same kit folder = same entry). Returns false when the registry cannot be written.
function register (entries) {
  try {
    const byKey = new Map(load().map(e => [keyOf(e), e]))
    for (const e of entries) byKey.set(keyOf(e), { root: e.root, dir: e.dir, kind: e.kind, flags: e.flags })
    save([...byKey.values()])
    return true
  } catch { return false }
}

// Drop the entries whose kit folder is no longer an install.
function prune (gone) {
  try {
    const drop = new Set(gone.map(keyOf))
    save(load().filter(e => !drop.has(keyOf(e))))
    return true
  } catch { return false }
}

const kindOf = files => files.includes('phase-2.md') ? 'full'
  : (files.includes('step-1-setup.md') || files.includes('step-1-idea.md')) ? 'lite' : null

function readManifestFiles (dir) {
  try {
    const list = JSON.parse(fs.readFileSync(path.join(dir, MANIFEST_FILE), 'utf8'))
    return Array.isArray(list) ? list.filter(f => typeof f === 'string') : null
  } catch { return null }
}

// Installed version of an entry: the version string, null when unknown, undefined when it is no longer an install.
function installedVersion (e) {
  const dir = kitPath(e)
  const files = readManifestFiles(dir)
  if (!files || kindOf(files) !== e.kind) return undefined
  try { return fs.readFileSync(path.join(dir, VERSION_FILE), 'utf8').trim() || null } catch { return null }
}

// Find installs under `start` (depth-limited; skips node_modules, .git and dotfolders) by their manifest.
function scan (start) {
  const found = []
  const walk = (dir, depth) => {
    let entries
    try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return }
    const files = readManifestFiles(dir)
    const kind = files && kindOf(files)
    if (kind) {
      found.push({ root: path.dirname(dir), dir: path.basename(dir), kind, flags: [] })
      return
    }
    if (depth >= SCAN_MAX_DEPTH) return
    for (const ent of entries) {
      if (!ent.isDirectory() || ent.name.startsWith('.') || SCAN_SKIP.has(ent.name)) continue
      walk(path.join(dir, ent.name), depth + 1)
    }
  }
  walk(path.resolve(start), 0)
  return found
}

module.exports = { PERSIST_FLAGS, registryFile, load, register, prune, scan, installedVersion, kitPath }

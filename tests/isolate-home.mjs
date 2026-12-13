// Side-effect import: point CRAFT_KIT_HOME at a throwaway folder so test installs never write the
// developer's real ~/.craft-kit/installs.json. Child processes inherit it.
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

if (!process.env.CRAFT_KIT_HOME) {
  const home = mkdtempSync(join(tmpdir(), 'ck-home-'))
  process.env.CRAFT_KIT_HOME = home
  process.on('exit', () => { try { rmSync(home, { recursive: true, force: true }) } catch {} })
}

import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
const root = path.resolve(import.meta.dirname, '..')
const dsh = process.env.DSH_BIN || 'dsh'
const profile = 'e2e-finsources'
const home = mkdtempSync(path.join(tmpdir(), 'dsh-finsources-e2e-'))
const env = { ...process.env, DSH_HOME: home }
const run = (args, cwd = root) => {
  const r = spawnSync(dsh, args, { cwd, env, encoding: 'utf8' })
  if (r.status !== 0) throw new Error(`dsh ${args.join(' ')} failed: ${(r.stderr || r.stdout || '').slice(0, 1000)}`)
  return r.stdout
}
try {
  run(['plugin', '--profile', profile, 'add', 'dsh-finops-suite@0.2.2'])
  run(['plugin', '--profile', profile, 'add', 'dsh-cua-industry-sop@0.2.2'])
  run(['plugin', '--profile', profile, 'add', root])
  const config = run(['--profile', profile, '--dump-config'])
  for (const id of ['dsh-fin-sources', 'dsh-einvoice', 'dsh-bankrec', 'dsh-ap-three-way', 'dsh-travel-recon', 'cua-industry-sop']) {
    if (!config.includes(`id: ${id}`)) throw new Error(`missing plugin row: ${id}`)
  }
  console.log('PASS profile install (finance sources + CUA SOP rows)')
} finally {
  rmSync(home, { recursive: true, force: true })
}

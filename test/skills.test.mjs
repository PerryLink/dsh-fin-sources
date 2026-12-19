import assert from 'node:assert/strict'
import test from 'node:test'
import { apply, loadSkills, parseSkill } from '../index.js'

test('loads the finance-sources skill', () => {
  const skills = loadSkills()
  assert.deepEqual(skills.map(skill => skill.name), ['finance-sources'])
  const [skill] = skills
  assert.ok(skill.description.length > 20)
  assert.ok(skill.whenToUse.length > 10)
  assert.match(skill.content, /未运行/u)
  assert.ok(skill.content.includes('不写库'))
  assert.ok(skill.content.includes('bankrec_ingest'))
})

test('rejects malformed frontmatter', () => {
  assert.throws(() => parseSkill('no frontmatter', '/x'), /frontmatter/u)
  assert.throws(() => parseSkill('---\nname: Bad_Name\ndescription: x\n---\nbody', '/x'), /skill name/u)
  assert.throws(() => parseSkill('---\nname: dup\nname: dup\ndescription: x\n---\nbody', '/x'), /duplicate/u)
  assert.throws(() => parseSkill('---\nname: bad\nnot a pair\ndescription: x\n---\nbody', '/x'), /key: value/u)
})

test('registers the skill and honours enabled', () => {
  const registered = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: skill => { registered.push(skill); return () => {} } }
      : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.equal(registered.length, 1)
  assert.equal(registered[0].name, 'finance-sources')
  assert.equal(registered[0].metadata.provider, 'dsh-fin-sources')

  registered.length = 0
  apply(ctx, { enabled: false })
  assert.equal(registered.length, 0)
})

test('registers the /finance-sources discovery command', () => {
  const commands = []
  const ctx = {
    get: name => name === 'skills'
      ? { register: () => () => {} }
      : name === 'commands'
        ? { register: command => { commands.push(command); return () => {} } }
        : undefined,
    effect: fn => fn(),
  }
  apply(ctx, {})
  assert.deepEqual(commands.map(command => command.name), ['finance-sources'])
  const sent = []
  const result = commands[0].handler({ agent: { steer: message => sent.push(message) }, rawInput: '导入银行流水' })
  assert.equal(result.kind, 'success')
  assert.match(result.text, /已交给/u)
  assert.equal(sent.length, 1)
  assert.equal(sent[0].role, 'user')
  assert.match(sent[0].content[0].text, /finance-sources/u)
  assert.match(sent[0].content[0].text, /导入银行流水/u)
})

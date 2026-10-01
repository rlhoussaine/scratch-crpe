import * as Blockly from 'blockly/core'
import { describe, expect, it } from 'vitest'
import { program } from '../engine/verify.js'
import { exercises } from '../exercises/index.js'
import { registerBlocks } from './blocks.js'
import { fromWorkspace, toBlocklyState } from './convert.js'

registerBlocks()

const stripIds = (value) => JSON.parse(JSON.stringify(value, (k, v) => (k === 'id' ? undefined : v)))

function roundTrip(code) {
  const ast = program(code)
  const ws = new Blockly.Workspace()
  Blockly.serialization.workspaces.load(toBlocklyState(ast), ws)
  const back = fromWorkspace(ws)
  ws.dispose()
  return { ast, back }
}

const codes = exercises.flatMap((ex) => [
  ...ex.programmes.map((p) => [`${ex.id} ${p.titre}`, p.code]),
  ...ex.questions.filter((q) => q.atelier).flatMap((q) => [
    [`${ex.id} Q${q.num} départ`, q.atelier.depart],
    ...(q.atelier.solution ? [[`${ex.id} Q${q.num} solution`, q.atelier.solution]] : []),
  ]),
])

describe('AST ⇄ Blockly', () => {
  // les programmes qui appellent un bloc défini ailleurs ne s'analysent pas seuls
  const autonomes = codes.filter(([, code]) => {
    try { program(code); return true } catch { return false }
  })

  it.each(autonomes)('%s', (_name, code) => {
    const { ast, back } = roundTrip(code)
    expect(stripIds(back)).toEqual(stripIds(ast))
  })

  it('une case vide devient un trou, une lettre un trou nommé', () => {
    const { back } = roundTrip('quand le drapeau est cliqué\navancer de [ ] pas\ntourner ↻ de [A] degrés')
    expect(back.scripts[0].body.map((i) => i.args[0])).toEqual([{ t: 'trou', label: '' }, { t: 'trou', label: 'A' }])
  })
})

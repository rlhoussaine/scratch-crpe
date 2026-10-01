/**
 * Conversion entre l'AST des programmes et le format de sérialisation JSON
 * de Blockly (dans les deux sens).
 */
import { collectVariables } from '../lang/ast.js'
import { formatNumber } from '../lang/format.js'
import { TEXT_INPUTS } from './blocks.js'

/** Instruction AST → type de bloc et noms des entrées. */
const STATEMENT_BLOCKS = {
  avancer: ['sb_avancer', ['N']],
  tourner_droite: ['sb_tourner_droite', ['N']],
  tourner_gauche: ['sb_tourner_gauche', ['N']],
  aller_xy: ['sb_aller_xy', ['X', 'Y']],
  orienter: ['sb_orienter', ['N']],
  ajouter_x: ['sb_ajouter_x', ['N']],
  ajouter_y: ['sb_ajouter_y', ['N']],
  dire: ['sb_dire', ['T']],
  dire_pendant: ['sb_dire_pendant', ['T', 'S']],
  cacher: ['sb_cacher', []],
  montrer: ['sb_montrer', []],
  effacer: ['sb_effacer', []],
  stylo_ecriture: ['sb_stylo_ecriture', []],
  stylo_relever: ['sb_stylo_relever', []],
  taille_stylo: ['sb_taille_stylo', ['N']],
  demander: ['sb_demander', ['T']],
  mettre_var: ['sb_mettre', ['E']],
  ajouter_var: ['sb_ajouter', ['E']],
  repeter: ['sb_repeter', ['N']],
  appel: ['sb_appel', []],
}

const BLOCK_STATEMENTS = Object.fromEntries(
  Object.entries(STATEMENT_BLOCKS).map(([kind, [type, inputs]]) => [type, [kind, inputs]]),
)

const OPERATORS = { '+': 'sb_add', '-': 'sb_sub', '*': 'sb_mul', '/': 'sb_div' }
const OPERATOR_OF = Object.fromEntries(Object.entries(OPERATORS).map(([op, type]) => [type, op]))

export const variableId = (name) => `var:${name}`

// ------------------------------------------------------------ AST → Blockly

function shadowFor(isText, value = '') {
  return { type: isText ? 'sb_text' : 'sb_num', fields: { V: value } }
}

function inputFor(expr, isText) {
  switch (expr.t) {
    case 'num': return { shadow: shadowFor(isText, formatNumber(expr.v)) }
    case 'text': return { shadow: shadowFor(isText, expr.v) }
    case 'trou': return { shadow: shadowFor(isText, expr.label) }
    default: return { shadow: shadowFor(isText), block: exprBlock(expr) }
  }
}

function exprBlock(expr) {
  switch (expr.t) {
    case 'var': return { type: 'sb_var', fields: { VAR: { id: variableId(expr.name) } } }
    case 'reponse': return { type: 'sb_reponse' }
    case 'racine': return { type: 'sb_racine', inputs: { A: inputFor(expr.a, false) } }
    case 'regrouper':
      return { type: 'sb_regrouper', inputs: { A: inputFor(expr.a, true), B: inputFor(expr.b, true) } }
    case 'op':
      return { type: OPERATORS[expr.op], inputs: { A: inputFor(expr.a, false), B: inputFor(expr.b, false) } }
    default:
      throw new Error(`Expression non convertible : ${expr.t}`)
  }
}

function statementBlock(ins) {
  const [type, names] = STATEMENT_BLOCKS[ins.kind]
  const textInputs = TEXT_INPUTS[type] ?? []
  const block = { type }
  if (names.length) {
    block.inputs = Object.fromEntries(names.map((n, i) => [n, inputFor(ins.args[i], textInputs.includes(n))]))
  }
  if (ins.variable) block.fields = { VAR: { id: variableId(ins.variable) } }
  if (ins.kind === 'appel') block.fields = { NAME: ins.name }
  if (ins.kind === 'repeter' && ins.body.length) {
    block.inputs.DO = { block: chain(ins.body) }
  }
  return block
}

function chain(list) {
  let head = null
  for (let i = list.length - 1; i >= 0; i--) {
    const block = statementBlock(list[i])
    if (head) block.next = { block: head }
    head = block
  }
  return head
}

function hatBlock(hat) {
  if (hat.kind === 'drapeau') return { type: 'sb_drapeau' }
  if (hat.kind === 'touche') return { type: 'sb_touche', fields: { KEY: hat.key } }
  return { type: 'sb_definir', fields: { NAME: hat.name } }
}

/** Programme AST → état sérialisé d'un espace de travail Blockly. */
export function toBlocklyState(program) {
  const blocks = []
  for (const script of program.scripts) {
    const body = chain(script.body)
    let top = body
    if (script.hat) {
      top = hatBlock(script.hat)
      if (body) top.next = { block: body }
    }
    if (top) blocks.push(top)
  }
  return {
    blocks: { languageVersion: 0, blocks },
    variables: collectVariables(program).map((name) => ({ name, id: variableId(name) })),
  }
}

// ------------------------------------------------------------ Blockly → AST

function valueExpr(block) {
  const raw = String(block.getFieldValue('V') ?? '')
  if (block.type === 'sb_text') return { t: 'text', v: raw }
  const v = raw.trim()
  if (v === '') return { t: 'trou', label: '' }
  const n = Number(v.replace(',', '.'))
  return Number.isNaN(n) ? { t: 'trou', label: v } : { t: 'num', v: n }
}

function inputExpr(block, name) {
  const target = block.getInputTargetBlock(name)
  if (!target) return { t: 'trou', label: '' }
  if (target.type === 'sb_num' || target.type === 'sb_text') return valueExpr(target)
  if (target.type === 'sb_var') return { t: 'var', name: target.getField('VAR').getVariable()?.name ?? '' }
  if (target.type === 'sb_reponse') return { t: 'reponse' }
  if (target.type === 'sb_racine') return { t: 'racine', a: inputExpr(target, 'A') }
  if (target.type === 'sb_regrouper') return { t: 'regrouper', a: inputExpr(target, 'A'), b: inputExpr(target, 'B') }
  if (OPERATOR_OF[target.type]) {
    return { t: 'op', op: OPERATOR_OF[target.type], a: inputExpr(target, 'A'), b: inputExpr(target, 'B') }
  }
  return { t: 'trou', label: '?' }
}

function statementFrom(block) {
  const entry = BLOCK_STATEMENTS[block.type]
  if (!entry) return null
  const [kind, names] = entry
  const ins = { kind, args: names.map((n) => inputExpr(block, n)), id: block.id }
  if (kind === 'mettre_var' || kind === 'ajouter_var') ins.variable = block.getField('VAR').getVariable()?.name ?? ''
  if (kind === 'appel') ins.name = block.getFieldValue('NAME')
  if (kind === 'repeter') ins.body = chainFrom(block.getInputTargetBlock('DO'))
  return ins
}

function chainFrom(first) {
  const list = []
  for (let b = first; b; b = b.getNextBlock()) {
    const ins = statementFrom(b)
    if (ins) list.push(ins)
  }
  return list
}

/** Espace de travail Blockly → programme AST (les instructions portent l'id du bloc). */
export function fromWorkspace(workspace) {
  const scripts = []
  for (const top of workspace.getTopBlocks(true)) {
    if (top.isShadow() || top.outputConnection) continue
    let hat = null
    let first = top
    if (top.type === 'sb_drapeau') hat = { kind: 'drapeau' }
    else if (top.type === 'sb_touche') hat = { kind: 'touche', key: top.getFieldValue('KEY') }
    else if (top.type === 'sb_definir') hat = { kind: 'definir', name: top.getFieldValue('NAME').trim() }
    if (hat) first = top.getNextBlock()
    scripts.push({ hat, body: chainFrom(first), id: top.id })
  }
  return { scripts }
}

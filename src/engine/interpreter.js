import { formatNumber } from '../lang/format.js'
import { Stage } from './stage.js'

const MAX_STEPS = 200_000
const MAX_DEPTH = 200

export class ScratchError extends Error {
  constructor(message, node) {
    super(message)
    this.node = node
  }
}

/** Conversion en nombre à la façon de Scratch (texte non numérique → 0). */
export function toNumber(v) {
  if (typeof v === 'number') return Number.isNaN(v) ? 0 : v
  if (typeof v === 'boolean') return v ? 1 : 0
  const s = String(v ?? '').trim().replace(',', '.')
  if (s === '') return 0
  const n = Number(s)
  return Number.isNaN(n) ? 0 : n
}

/** Conversion en texte à la façon de Scratch. */
export function toText(v) {
  return typeof v === 'number' ? formatNumber(v) : String(v ?? '')
}

function evaluate(expr, stage, node) {
  switch (expr.t) {
    case 'num': return expr.v
    case 'text': return expr.v
    case 'var': return stage.variables[expr.name] ?? 0
    case 'reponse': return stage.answer
    case 'trou':
      throw new ScratchError(
        expr.label ? `Complète la case « ${expr.label} » avec une valeur.` : 'Une case est restée vide : complète-la.',
        node,
      )
    case 'racine': return Math.sqrt(toNumber(evaluate(expr.a, stage, node)))
    case 'regrouper': return toText(evaluate(expr.a, stage, node)) + toText(evaluate(expr.b, stage, node))
    case 'op': {
      const a = toNumber(evaluate(expr.a, stage, node))
      const b = toNumber(evaluate(expr.b, stage, node))
      switch (expr.op) {
        case '+': return a + b
        case '-': return a - b
        case '*': return a * b
        case '/': return a / b
        default: throw new ScratchError(`Opération inconnue ${expr.op}`, node)
      }
    }
    default:
      throw new ScratchError('Expression invalide', node)
  }
}

const num = (ins, i, stage) => toNumber(evaluate(ins.args[i], stage, ins))

/**
 * Exécute un programme sous forme de générateur.
 * Chaque instruction produit `{ node }` avant son exécution ; `demander`
 * produit `{ node, ask }` et attend la réponse via `next(réponse)` ;
 * `dire … pendant` produit `{ node, pause }`.
 *
 * @param {object} program  AST
 * @param {Stage} stage
 * @param {{kind: string, key?: string}} trigger  événement déclencheur
 */
export function* execute(program, stage, trigger = { kind: 'drapeau' }) {
  const definitions = new Map()
  for (const s of program.scripts) {
    if (s.hat?.kind === 'definir') definitions.set(s.hat.name, s.body)
  }
  let steps = 0

  function* runList(list, depth) {
    for (const ins of list) {
      if (++steps > MAX_STEPS) throw new ScratchError('Programme trop long : boucle infinie ?', ins)
      yield* runOne(ins, depth)
    }
  }

  function* runOne(ins, depth) {
    switch (ins.kind) {
      case 'repeter': {
        yield { node: ins }
        const times = Math.round(num(ins, 0, stage))
        for (let i = 0; i < times; i++) {
          // chaque tour compte : une boucle vide très longue ne doit pas figer la page
          if (++steps > MAX_STEPS) throw new ScratchError('Programme trop long : boucle infinie ?', ins)
          yield* runList(ins.body ?? [], depth)
        }
        return
      }
      case 'appel': {
        yield { node: ins }
        const body = definitions.get(ins.name)
        if (!body) throw new ScratchError(`Le bloc « ${ins.name} » n'est pas défini.`, ins)
        if (depth > MAX_DEPTH) throw new ScratchError('Trop d\'appels imbriqués.', ins)
        yield* runList(body, depth + 1)
        return
      }
      case 'demander': {
        const question = toText(evaluate(ins.args[0], stage, ins))
        stage.bubble = { text: question, kind: 'ask' }
        const answer = yield { node: ins, ask: question }
        if (answer === undefined) throw new ScratchError('Aucune réponse fournie.', ins)
        stage.bubble = null
        stage.answer = answer
        return
      }
      case 'dire_pendant': {
        stage.say(toText(evaluate(ins.args[0], stage, ins)))
        yield { node: ins, pause: num(ins, 1, stage) }
        stage.bubble = null
        return
      }
      default:
        break
    }

    yield { node: ins }
    switch (ins.kind) {
      case 'avancer': stage.forward(num(ins, 0, stage)); break
      case 'tourner_droite': stage.turn(num(ins, 0, stage)); break
      case 'tourner_gauche': stage.turn(-num(ins, 0, stage)); break
      case 'aller_xy': stage.moveTo(num(ins, 0, stage), num(ins, 1, stage)); break
      case 'orienter': stage.pointTo(num(ins, 0, stage)); break
      case 'ajouter_x': stage.moveTo(stage.x + num(ins, 0, stage), stage.y); break
      case 'ajouter_y': stage.moveTo(stage.x, stage.y + num(ins, 0, stage)); break
      case 'dire': stage.say(toText(evaluate(ins.args[0], stage, ins))); break
      case 'cacher': stage.visible = false; break
      case 'montrer': stage.visible = true; break
      case 'effacer': stage.segments = []; break
      case 'stylo_ecriture': stage.penDown = true; break
      case 'stylo_relever': stage.penDown = false; break
      case 'taille_stylo': stage.penSize = Math.max(1, num(ins, 0, stage)); break
      case 'mettre_var': stage.variables[ins.variable] = evaluate(ins.args[0], stage, ins); break
      case 'ajouter_var':
        stage.variables[ins.variable] = toNumber(stage.variables[ins.variable] ?? 0) + num(ins, 0, stage)
        break
      default:
        throw new ScratchError(`Bloc inconnu : ${ins.kind}`, ins)
    }
  }

  const matches = (hat) =>
    hat && hat.kind === trigger.kind && (trigger.kind !== 'touche' || hat.key === trigger.key)

  for (const script of program.scripts) {
    if (matches(script.hat)) yield* runList(script.body, 0)
  }
}

/** Déclencheurs disponibles dans un programme (drapeau, touches). */
export function triggersOf(program) {
  const out = []
  for (const s of program.scripts) {
    if (s.hat?.kind === 'drapeau' && !out.some((t) => t.kind === 'drapeau')) out.push({ kind: 'drapeau' })
    if (s.hat?.kind === 'touche' && !out.some((t) => t.key === s.hat.key)) out.push({ kind: 'touche', key: s.hat.key })
  }
  return out
}

/**
 * Exécution synchrone complète (tests, miniatures, vérifications).
 * @returns {{ stage: Stage, said: string[], asked: string[], error: ScratchError|null }}
 */
export function runToEnd(program, { initial, answers = [], trigger } = {}) {
  const stage = new Stage(initial)
  const asked = []
  const queue = [...answers]
  const gen = execute(program, stage, trigger ?? { kind: 'drapeau' })
  let error = null
  try {
    let input
    for (;;) {
      const { value, done } = gen.next(input)
      if (done) break
      input = undefined
      if (value.ask !== undefined) {
        asked.push(value.ask)
        if (queue.length) input = String(queue.shift())
      }
    }
  } catch (e) {
    if (!(e instanceof ScratchError)) throw e
    error = e
  }
  return { stage, said: stage.said, asked, error }
}

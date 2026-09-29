import { INSTRUCTIONS } from './ast.js'

/** Formate un nombre comme l'affiche Scratch, sans bruit flottant. */
export function formatNumber(n) {
  if (typeof n !== 'number') return String(n)
  if (!Number.isFinite(n)) return n > 0 ? 'Infinity' : n < 0 ? '-Infinity' : 'NaN'
  if (Number.isInteger(n)) return String(n)
  return String(Number(n.toPrecision(12)))
}

/** Expression → texte (parenthèses autour des opérations imbriquées). */
export function formatExpr(e, nested = false) {
  switch (e.t) {
    case 'num': return formatNumber(e.v)
    case 'text': return `"${e.v}"`
    case 'var': return e.name
    case 'reponse': return 'réponse'
    case 'trou': return `[${e.label}]`
    case 'racine': return `racine(${formatExpr(e.a)})`
    case 'regrouper': return `regrouper(${formatExpr(e.a)}, ${formatExpr(e.b)})`
    case 'op': {
      const s = `${formatExpr(e.a, true)} ${e.op} ${formatExpr(e.b, true)}`
      return nested ? `(${s})` : s
    }
    default: return '?'
  }
}

function formatHat(hat) {
  if (hat.kind === 'drapeau') return 'quand le drapeau est cliqué'
  if (hat.kind === 'touche') return `quand la touche ${hat.key} est pressée`
  return `définir ${hat.name}`
}

function formatInstruction(ins) {
  const tpl = INSTRUCTIONS[ins.kind]?.text ?? ins.kind
  return tpl
    .replace('{name}', ins.name ?? '')
    .replace('{var}', ins.variable ?? '')
    .replace(/\{(\d)\}/g, (_, i) => formatExpr(ins.args[Number(i)]))
}

/** Programme → texte Scratch-FR (inverse de parseProgram). */
export function formatProgram(program) {
  const out = []
  const walk = (list, depth) => {
    for (const ins of list) {
      out.push('  '.repeat(depth) + formatInstruction(ins))
      if (ins.body) walk(ins.body, depth + 1)
    }
  }
  program.scripts.forEach((script, i) => {
    if (i > 0) out.push('')
    if (script.hat) out.push(formatHat(script.hat))
    walk(script.body, 0)
  })
  return out.join('\n')
}

import { INSTRUCTIONS } from '../lang/ast.js'
import { formatNumber } from '../lang/format.js'

/** Affichage statique d'un programme sous forme de blocs Scratch (HTML/CSS). */

function Value({ expr, text = false }) {
  switch (expr.t) {
    case 'num': return <span className="sv-in">{formatNumber(expr.v)}</span>
    case 'text': return <span className={`sv-in ${text ? 'sv-in-text' : ''}`}>{expr.v || ' '}</span>
    case 'trou':
      return <span className="sv-in sv-hole" title="Case à compléter">{expr.label || '   '}</span>
    case 'var': return <span className="sv-rep sv-variables">{expr.name}</span>
    case 'reponse': return <span className="sv-rep sv-sensing">réponse</span>
    case 'racine':
      return <span className="sv-rep sv-operators">racine ▾ de <Value expr={expr.a} /></span>
    case 'regrouper':
      return <span className="sv-rep sv-operators">regrouper <Value expr={expr.a} text /> et <Value expr={expr.b} text /></span>
    case 'op':
      return <span className="sv-rep sv-operators"><Value expr={expr.a} /> {expr.op} <Value expr={expr.b} /></span>
    default: return null
  }
}

function Label({ ins }) {
  const tpl = INSTRUCTIONS[ins.kind]?.text ?? ins.kind
  const tokens = tpl.split(/(\{\w+\})/g).filter(Boolean)
  const textArgs = ['dire', 'dire_pendant', 'demander'].includes(ins.kind)
  return tokens.map((tok, i) => {
    const m = /^\{(\w+)\}$/.exec(tok)
    if (!m) return <span key={i}>{tok}</span>
    if (m[1] === 'var') return <span key={i} className="sv-dropdown">{ins.variable} ▾</span>
    if (m[1] === 'name') return <span key={i}>{ins.name}</span>
    const idx = Number(m[1])
    return <Value key={i} expr={ins.args[idx]} text={textArgs && idx === 0} />
  })
}

function Stack({ list, numbers, depth = 0 }) {
  return list.map((ins, i) => {
    const category = INSTRUCTIONS[ins.kind]?.category ?? 'custom'
    const n = numbers?.get(ins)
    if (ins.kind === 'repeter') {
      return (
        <div key={i} className={`sv-c sv-${category}`}>
          <div className="sv-block sv-c-head" data-line={n ?? undefined} style={{ '--depth': depth }}><Label ins={ins} /></div>
          <div className="sv-c-body">{ins.body.length ? <Stack list={ins.body} numbers={numbers} depth={depth + 1} /> : <div className="sv-empty" />}</div>
          <div className="sv-c-foot">↻</div>
        </div>
      )
    }
    return (
      <div key={i} className={`sv-block sv-${category}`} data-line={n ?? undefined} style={{ '--depth': depth }}>
        <Label ins={ins} />
      </div>
    )
  })
}

function Hat({ hat, line }) {
  if (hat.kind === 'drapeau') {
    return <div className="sv-block sv-hat sv-events" data-line={line}>quand <span className="sv-flag">🏁</span> est cliqué</div>
  }
  if (hat.kind === 'touche') {
    return <div className="sv-block sv-hat sv-events" data-line={line}>quand la touche <span className="sv-dropdown">{hat.key} ▾</span> est pressée</div>
  }
  return (
    <div className="sv-block sv-hat sv-define sv-custom" data-line={line}>
      définir <span className="sv-proto">{hat.name}</span>
    </div>
  )
}

/** Numéros de ligne des blocs d'un script, dans l'ordre d'affichage. */
function lineNumbers(script, lignes) {
  const numbers = new Map()
  let n = 0
  if (script.hat && lignes === 'avec-chapeau') numbers.set(script.hat, ++n)
  const walk = (list) => {
    for (const ins of list) {
      numbers.set(ins, ++n)
      if (ins.body) walk(ins.body)
    }
  }
  walk(script.body)
  return numbers
}

/** Remplace les numéros par les repères du sujet (« A », « L1 »…) et masque les autres. */
function withLabels(numbers, etiquettes) {
  const labels = new Map()
  for (const [node, n] of numbers) if (etiquettes[n]) labels.set(node, etiquettes[n])
  return labels
}

/**
 * @param program     AST
 * @param lignes      numérotation des lignes : 'avec-chapeau' (le bloc « quand » ou
 *                    « définir » est la ligne 1), 'sans-chapeau', ou absent
 * @param etiquettes  repères du sujet par numéro de ligne (avec chapeau), ex. { 4: 'A' }
 */
export default function ScriptView({ program, lignes, etiquettes }) {
  const mode = etiquettes ? 'avec-chapeau' : lignes
  return (
    <div className="sv">
      {program.scripts.map((script, i) => {
        const numbered = mode ? lineNumbers(script, mode) : null
        const numbers = numbered && etiquettes ? withLabels(numbered, etiquettes) : numbered
        return (
          <div key={i} className={`sv-script ${mode ? 'sv-numbered' : ''} ${etiquettes ? 'sv-labelled' : ''}`}>
            {script.hat && <Hat hat={script.hat} line={numbers?.get(script.hat)} />}
            <Stack list={script.body} numbers={numbers} />
          </div>
        )
      })}
    </div>
  )
}

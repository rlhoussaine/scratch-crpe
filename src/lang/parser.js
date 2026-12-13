/**
 * Analyseur du « Scratch texte » français utilisé pour décrire les programmes
 * des annales. Une ligne = un bloc ; l'indentation (2 espaces) délimite le
 * contenu des blocs « répéter ». Une ligne `quand …` ou `définir …` ouvre un
 * nouveau script ; une ligne vide sépare deux piles de blocs. Exemple :
 *
 *   définir motif
 *   répéter 2 fois
 *     avancer de C pas
 *     tourner ↺ de 45 degrés
 *
 *   quand le drapeau est cliqué
 *   mettre C à 30
 *   répéter [N] fois          ← [N] : case à compléter (trou)
 *     motif
 *
 * Expressions : nombres, "textes", variables, réponse, + - * /, parenthèses,
 * racine(x), regrouper(a, b), [X] (trou nommé), [ ] (trou vide).
 *
 * Les noms de variables peuvent contenir des espaces (« nombre départ »,
 * « valeur 1 ») dès lors qu'ils apparaissent dans un bloc « mettre … à … ».
 */

export class ParseError extends Error {
  constructor(message, line) {
    super(line ? `Ligne ${line} : ${message}` : message)
    this.line = line
  }
}

// ---------------------------------------------------------------- expressions

const IDENT = /^[\p{L}_][\p{L}\p{N}_']*/u

/** Nom de variable à plusieurs mots commençant en position i (le plus long d'abord). */
function multiWordVariable(src, i, variables) {
  for (const name of variables) {
    if (src.startsWith(name, i) && !/[\p{L}\p{N}_']/u.test(src[i + name.length] ?? '')) return name
  }
  return null
}

function tokenize(src, line, variables = []) {
  const tokens = []
  let i = 0
  while (i < src.length) {
    const c = src[i]
    if (/\s/.test(c)) { i++; continue }
    const multi = /[\p{L}_]/u.test(c) ? multiWordVariable(src, i, variables) : null
    if (multi) { tokens.push({ k: 'id', v: multi }); i += multi.length; continue }
    const numMatch = /^\d+(\.\d+)?/.exec(src.slice(i))
    if (numMatch) { tokens.push({ k: 'num', v: Number(numMatch[0]) }); i += numMatch[0].length; continue }
    if (c === '"' || c === '«') {
      const close = c === '"' ? '"' : '»'
      const end = src.indexOf(close, i + 1)
      if (end < 0) throw new ParseError('guillemet non fermé', line)
      tokens.push({ k: 'text', v: src.slice(i + 1, end).trim() === '' ? '' : src.slice(i + 1, end) })
      i = end + 1
      continue
    }
    if (c === '[') {
      const end = src.indexOf(']', i)
      if (end < 0) throw new ParseError('crochet non fermé', line)
      tokens.push({ k: 'trou', v: src.slice(i + 1, end).trim() })
      i = end + 1
      continue
    }
    if ('+-*/(),×÷'.includes(c)) {
      tokens.push({ k: 'sym', v: c === '×' ? '*' : c === '÷' ? '/' : c })
      i++
      continue
    }
    const id = IDENT.exec(src.slice(i))
    if (id) { tokens.push({ k: 'id', v: id[0] }); i += id[0].length; continue }
    throw new ParseError(`caractère inattendu « ${c} »`, line)
  }
  return tokens
}

/**
 * Analyse une expression (précédence usuelle, comme les blocs imbriqués de Scratch).
 * @param {string[]} variables  noms de variables contenant des espaces
 */
export function parseExpr(src, line, variables = []) {
  const multi = variables.filter((v) => /\s/.test(v)).sort((a, b) => b.length - a.length)
  const tokens = tokenize(src, line, multi)
  let pos = 0
  const peek = () => tokens[pos]
  const isSym = (v) => peek()?.k === 'sym' && peek().v === v
  const expect = (v) => {
    if (!isSym(v)) throw new ParseError(`« ${v} » attendu dans « ${src} »`, line)
    pos++
  }

  function primary() {
    const tok = tokens[pos++]
    if (!tok) throw new ParseError(`expression incomplète « ${src} »`, line)
    if (tok.k === 'num') return { t: 'num', v: tok.v }
    if (tok.k === 'text') return { t: 'text', v: tok.v }
    if (tok.k === 'trou') return { t: 'trou', label: tok.v }
    if (tok.k === 'sym' && tok.v === '-' && peek()?.k === 'num') return { t: 'num', v: -tokens[pos++].v }
    if (tok.k === 'sym' && tok.v === '(') {
      const e = additive()
      expect(')')
      return e
    }
    if (tok.k === 'id') {
      const name = tok.v
      if (name === 'réponse') return { t: 'reponse' }
      if (name === 'racine' && isSym('(')) {
        pos++
        const a = additive()
        expect(')')
        return { t: 'racine', a }
      }
      if (name === 'regrouper' && isSym('(')) {
        pos++
        const a = additive()
        expect(',')
        const b = additive()
        expect(')')
        return { t: 'regrouper', a, b }
      }
      return { t: 'var', name }
    }
    throw new ParseError(`symbole inattendu dans « ${src} »`, line)
  }

  function multiplicative() {
    let left = primary()
    while (isSym('*') || isSym('/')) {
      const op = tokens[pos++].v
      left = { t: 'op', op, a: left, b: primary() }
    }
    return left
  }

  function additive() {
    let left = multiplicative()
    while (isSym('+') || isSym('-')) {
      const op = tokens[pos++].v
      left = { t: 'op', op, a: left, b: multiplicative() }
    }
    return left
  }

  const expr = additive()
  if (pos < tokens.length) throw new ParseError(`fin d'expression inattendue dans « ${src} »`, line)
  return expr
}

// --------------------------------------------------------------- instructions

const HATS = [
  [/^quand (?:le )?drapeau(?: vert)? (?:est )?cliqué$/i, () => ({ kind: 'drapeau' })],
  [/^quand (?:la )?touche (.+?) (?:est )?pressée$/i, (m) => ({ kind: 'touche', key: m[1] })],
  [/^définir (.+)$/i, (m) => ({ kind: 'definir', name: m[1].trim() })],
]

// noms de variables à plusieurs mots du programme en cours d'analyse
let knownVariables = []
const E = (s, line) => parseExpr(s, line, knownVariables)

const STATEMENTS = [
  [/^avancer de (.+?)(?: pas)?$/i, (m, l) => ({ kind: 'avancer', args: [E(m[1], l)] })],
  [/^tourner (?:↻|↷|⟳|à droite|droite) de (.+?)(?: degrés)?$/i, (m, l) => ({ kind: 'tourner_droite', args: [E(m[1], l)] })],
  [/^tourner (?:↺|↶|⟲|à gauche|gauche) de (.+?)(?: degrés)?$/i, (m, l) => ({ kind: 'tourner_gauche', args: [E(m[1], l)] })],
  [/^aller à x ?: ?(.+?) y ?: ?(.+)$/i, (m, l) => ({ kind: 'aller_xy', args: [E(m[1], l), E(m[2], l)] })],
  [/^s['’]orienter à (.+)$/i, (m, l) => ({ kind: 'orienter', args: [E(m[1], l)] })],
  [/^ajouter (.+) à x$/i, (m, l) => ({ kind: 'ajouter_x', args: [E(m[1], l)] })],
  [/^ajouter (.+) à y$/i, (m, l) => ({ kind: 'ajouter_y', args: [E(m[1], l)] })],
  [/^dire (.+) pendant (.+?) secondes$/i, (m, l) => ({ kind: 'dire_pendant', args: [E(m[1], l), E(m[2], l)] })],
  [/^dire (.+)$/i, (m, l) => ({ kind: 'dire', args: [E(m[1], l)] })],
  [/^cacher$/i, () => ({ kind: 'cacher', args: [] })],
  [/^montrer$/i, () => ({ kind: 'montrer', args: [] })],
  [/^effacer tout$/i, () => ({ kind: 'effacer', args: [] })],
  [/^stylo en position d['’]écriture$/i, () => ({ kind: 'stylo_ecriture', args: [] })],
  [/^relever le stylo$/i, () => ({ kind: 'stylo_relever', args: [] })],
  [/^mettre la taille du stylo à (.+)$/i, (m, l) => ({ kind: 'taille_stylo', args: [E(m[1], l)] })],
  [/^demander (.+) et attendre$/i, (m, l) => ({ kind: 'demander', args: [E(m[1], l)] })],
  [/^mettre (.+?) à (.+)$/i, (m, l) => ({ kind: 'mettre_var', variable: m[1].trim(), args: [E(m[2], l)] })],
  [/^ajouter (.+?) à (.+)$/i, (m, l) => ({ kind: 'ajouter_var', variable: m[2].trim(), args: [E(m[1], l)] })],
  [/^répéter (.+?) fois$/i, (m, l) => ({ kind: 'repeter', args: [E(m[1], l)], body: [] })],
]

function indentOf(raw) {
  const m = /^[ \t]*/.exec(raw)[0]
  return m.replace(/\t/g, '  ').length
}

/** Noms des blocs personnalisés définis (lignes « définir … ») dans un texte. */
export function definedBlocks(source) {
  return [...source.matchAll(/^\s*définir (.+)$/gim)].map((m) => m[1].trim())
}

/**
 * Analyse un programme complet.
 * @param {string} source
 * @param {{ blocks?: string[] }} options  blocs personnalisés définis ailleurs
 *   (par exemple dans un autre programme du même exercice)
 * @returns {{ scripts: Array<{hat: object|null, body: object[]}> }}
 */
export function parseProgram(source, { blocks = [] } = {}) {
  const lines = source.split('\n')
  const definitions = new Set(blocks)
  const variables = new Set()
  for (const raw of lines) {
    const m = /^\s*définir (.+)$/i.exec(raw)
    if (m) definitions.add(m[1].trim())
    const v = /^\s*mettre (.+?) à .+$/i.exec(raw)
    if (v && !/^la taille du stylo$/i.test(v[1].trim())) variables.add(v[1].trim())
  }
  knownVariables = [...variables]

  const scripts = []
  let current = null
  let stack = []

  const openScript = (hat) => {
    current = { hat, body: [] }
    scripts.push(current)
    stack = [{ indent: -1, list: current.body }]
  }

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1
    const content = raw.trim()
    if (!content) {
      // une ligne vide termine le script : la suite forme une nouvelle pile de blocs
      current = null
      return
    }
    if (content.startsWith('#') || content.startsWith('//')) return

    for (const [re, build] of HATS) {
      const m = re.exec(content)
      if (m) { openScript(build(m)); return }
    }
    if (!current) openScript(null)

    const indent = indentOf(raw)
    if (/^fin$/i.test(content)) {
      while (stack.length > 1 && stack.at(-1).indent > indent) stack.pop()
      if (stack.length > 1 && stack.at(-1).indent === indent) stack.pop()
      return
    }
    while (stack.length > 1 && indent <= stack.at(-1).indent) stack.pop()

    let node = null
    if (definitions.has(content)) {
      node = { kind: 'appel', name: content, args: [] }
    } else {
      for (const [re, build] of STATEMENTS) {
        const m = re.exec(content)
        if (m) { node = build(m, lineNo); break }
      }
    }
    if (!node) throw new ParseError(`instruction inconnue « ${content} »`, lineNo)

    stack.at(-1).list.push(node)
    if (node.body) stack.push({ indent, list: node.body })
  })

  return { scripts }
}

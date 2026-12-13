import { describe, expect, it } from 'vitest'
import { collectHoles, collectVariables } from './ast.js'
import { formatProgram } from './format.js'
import { parseExpr, parseProgram, ParseError } from './parser.js'

describe('parseExpr', () => {
  it('respecte la précédence des opérateurs', () => {
    expect(parseExpr('2 * a + 5')).toEqual({
      t: 'op', op: '+',
      a: { t: 'op', op: '*', a: { t: 'num', v: 2 }, b: { t: 'var', name: 'a' } },
      b: { t: 'num', v: 5 },
    })
  })

  it('gère nombres négatifs, racine, regrouper, réponse et trous', () => {
    expect(parseExpr('-140')).toEqual({ t: 'num', v: -140 })
    expect(parseExpr('a * racine(2)').b).toEqual({ t: 'racine', a: { t: 'num', v: 2 } })
    expect(parseExpr('regrouper("Le résultat est ", résultat)')).toEqual({
      t: 'regrouper', a: { t: 'text', v: 'Le résultat est ' }, b: { t: 'var', name: 'résultat' },
    })
    expect(parseExpr('réponse')).toEqual({ t: 'reponse' })
    expect(parseExpr('[M]')).toEqual({ t: 'trou', label: 'M' })
    expect(parseExpr('[ ]')).toEqual({ t: 'trou', label: '' })
  })

  it('signale les erreurs', () => {
    expect(() => parseExpr('(2 + 3')).toThrow(ParseError)
    expect(() => parseExpr('2 +')).toThrow(ParseError)
  })
})

describe('parseProgram', () => {
  const source = `
définir motif
répéter 2 fois
  avancer de C pas
  tourner ↺ de 45 degrés

quand le drapeau est cliqué
aller à x: 0 y: 0
mettre C à 30
répéter [N] fois
  motif
  tourner ↺ de [A] degrés
  ajouter 30 à C
`

  it('construit les scripts, les blocs imbriqués et les appels', () => {
    const p = parseProgram(source)
    expect(p.scripts).toHaveLength(2)
    expect(p.scripts[0].hat).toEqual({ kind: 'definir', name: 'motif' })
    expect(p.scripts[0].body[0].body).toHaveLength(2)
    const main = p.scripts[1].body
    expect(main.map((i) => i.kind)).toEqual(['aller_xy', 'mettre_var', 'repeter'])
    expect(main[2].body.map((i) => i.kind)).toEqual(['appel', 'tourner_gauche', 'ajouter_var'])
    expect(collectHoles(p)).toEqual(['N', 'A'])
    expect(collectVariables(p)).toEqual(['C'])
  })

  it('accepte « fin » pour fermer un bloc', () => {
    const p = parseProgram('répéter 2 fois\n  avancer de 10\nfin\ntourner ↻ de 90')
    expect(p.scripts[0].body).toHaveLength(2)
  })

  it('reformate un programme à l’identique (aller-retour)', () => {
    const p = parseProgram(source)
    expect(parseProgram(formatProgram(p))).toEqual(p)
  })

  it('accepte les noms de variables à plusieurs mots', () => {
    const src = 'mettre nombre départ à réponse\nmettre valeur 1 à 2 * nombre départ\nmettre valeur 2 à valeur 1 + 3\najouter 1 à valeur 2'
    const p = parseProgram(src)
    const [a, b, c, d] = p.scripts[0].body
    expect(a.variable).toBe('nombre départ')
    expect(b.args[0]).toEqual({ t: 'op', op: '*', a: { t: 'num', v: 2 }, b: { t: 'var', name: 'nombre départ' } })
    expect(c.args[0].a).toEqual({ t: 'var', name: 'valeur 1' })
    expect(d.variable).toBe('valeur 2')
    expect(parseProgram(formatProgram(p))).toEqual(p)
  })

  it('refuse une instruction inconnue avec le numéro de ligne', () => {
    expect(() => parseProgram('quand le drapeau est cliqué\nsauter')).toThrow(/Ligne 2/)
  })
})

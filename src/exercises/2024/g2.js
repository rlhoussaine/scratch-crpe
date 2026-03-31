export const exercise2024G2 = {
  id: '2024-g2-calcul',
  year: 2024,
  groupement: 2,
  title: 'Programme de calcul x² + 3x − 4',
  sourceUrl: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899',
  type: 'calcul',
  description:
    'EST MAT 2, Exercice 3 — Un script Scratch exécute un programme de calcul : choisir x, calculer x², ajouter 3x, soustraire 4. Le résultat est x² + 3x − 4.',
  question:
    'Exécuter le programme pour différentes valeurs de x. Montrer que le résultat est x² + 3x − 4. Factoriser cette expression.',
  blocks: [
    { type: 'demander', args: ['x', 5], category: 'sensing' },
    { type: 'mettreVariableOp', args: ['résultat', { type: 'variable', name: 'x' }, '*', { type: 'variable', name: 'x' }], category: 'operators' },
    { type: 'mettreVariableOp', args: ['résultat', { type: 'variable', name: 'résultat' }, '+', { type: 'op', op: '*', left: { type: 'variable', name: 'x' }, right: 3 }], category: 'operators' },
    { type: 'ajouterVariable', args: ['résultat', -4], category: 'variables' },
  ],
  hints: [
    'Le programme calcule x² + 3x − 4.',
    'Pour x=5 : 25 + 15 − 4 = 36.',
    'On peut factoriser : x² + 3x − 4 = (x − 1)(x + 4).',
    'Pour x=1 : 1 + 3 − 4 = 0. Pour x=−4 : 16 − 12 − 4 = 0.',
  ],
  answer:
    'Le résultat est x² + 3x − 4 = (x − 1)(x + 4). Pour x=5 : 36. Pour x=1 : 0. Pour x=−4 : 0.',
  corrige: {
    figure: "Programme de calcul — résultat : x² + 3x − 4",
    variables: { "f(x)": "x² + 3x − 4", "factorisation": "(x−1)(x+4)", "racines": "x=1 ou x=−4" },
    etapes: [
      "Étape 1 : résultat ← x × x = x²",
      "Étape 2 : résultat ← x² + 3x",
      "Étape 3 : résultat ← x² + 3x − 4",
      "Factorisation : somme des racines = −3 (= −1+−4), produit = −4 (= −1×4) → (x−1)(x+4)",
      "Vérification : (x−1)(x+4) = x²+4x−x−4 = x²+3x−4 ✓",
    ],
    erreurs_classiques: [
      "Confondre les signes dans la factorisation : (x+1)(x−4) donne x²−3x−4, pas x²+3x−4",
      "Ne pas vérifier la factorisation en développant",
    ],
    difficulte: 2,
  },
}

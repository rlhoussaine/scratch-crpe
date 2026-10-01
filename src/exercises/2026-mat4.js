const SCRIPT = `quand le drapeau est cliqué
mettre Etape1 à 0
mettre Etape2 à 0
mettre Résultat à 0
demander "Choisir un nombre entier" et attendre
mettre Etape1 à (réponse + 2) * (réponse + 2)
mettre Etape2 à (réponse - 2) * (réponse - 2)
mettre Résultat à Etape1 - Etape2
dire regrouper("Le résultat est : ", Résultat) pendant 2 secondes`

export default {
  id: '2026-mat4-ex2',
  session: 2026,
  sujet: 'EST MAT 4',
  exercice: 'Exercice 2 — affirmation 3',
  titre: 'Toujours un multiple de 8 ?',
  theme: 'calcul',
  notions: ['programme de calcul', 'identités remarquables', 'multiples', 'preuve'],
  image: 'enonces/2026-mat4-ex2.webp',
  entrees: [5],
  enonce: 'On considère le script ci-dessous. On précise que la variable « réponse » contient le nombre entier choisi par l\'utilisateur.',
  programmes: [{ id: 'p', titre: 'Script', code: SCRIPT }],
  questions: [
    {
      num: '3',
      texte: '**Affirmation 3** : quel que soit le nombre entier choisi par l\'utilisateur, l\'exécution de ce script affiche toujours pendant deux secondes un multiple de 8. Dire si l\'affirmation est vraie ou fausse en justifiant.',
      correction: `**Vrai.** Notons n l'entier choisi. Le script calcule (n + 2)² − (n − 2)².

(n + 2)² − (n − 2)² = (n² + 4n + 4) − (n² − 4n + 4) = **8n**, qui est un multiple de 8 puisque n est entier.

Des essais (par exemple 5 → 40, −3 → −24) illustrent le résultat mais ne suffisent pas à le démontrer : c'est le calcul littéral qui prouve l'affirmation.`,
      atelier: { consigne: 'Teste le script avec plusieurs entiers (positifs, négatifs, nul).', depart: SCRIPT, entrees: [5] },
    },
  ],
}

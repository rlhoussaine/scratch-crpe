export const exercise2025G1 = {
  id: '2025-1',
  year: 2025,
  groupement: 1,
  title: 'Programme incomplet — Trouver M, N, P, R, T',
  sourceUrl: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899',
  type: 'quiz',
  description:
    "EST MAT 1, Exercice — Le programme Scratch incomplet permet de construire la figure 4 en partant de l'origine (0,0). Échelle : 1 cm = 20 pas. L'instruction « s'orienter à 90 » oriente le lutin vers la droite. Les lettres M, N, P, R, T désignent des paramètres de longueur (en pas) et d'angle à déterminer.",
  question:
    "Déterminer les valeurs à attribuer aux lettres M, N, P, R et T pour que le script construise la figure 4. (Aucune justification attendue)",
  blocks: [
    { type: 'effacer', args: [], category: 'pen' },
    { type: 'allerA', args: [0, 0], category: 'motion' },
    { type: 'orienter', args: [90], category: 'motion' },
    { type: 'styloPoser', args: [], category: 'pen' },
    { type: 'mettreVariable', args: ['M', '?'], category: 'variables' },
    { type: 'mettreVariable', args: ['N', '?'], category: 'variables' },
    { type: 'mettreVariable', args: ['P', '?'], category: 'variables' },
    { type: 'mettreVariable', args: ['R', '?'], category: 'variables' },
    { type: 'mettreVariable', args: ['T', '?'], category: 'variables' },
    {
      type: 'repeter',
      args: [{ type: 'variable', name: 'T' }],
      category: 'control',
      body: [
        { type: 'avancer', args: [{ type: 'variable', name: 'M' }], category: 'motion' },
        { type: 'tournerDroite', args: [{ type: 'variable', name: 'N' }], category: 'motion' },
        { type: 'avancer', args: [{ type: 'variable', name: 'P' }], category: 'motion' },
        { type: 'tournerDroite', args: [{ type: 'variable', name: 'R' }], category: 'motion' },
      ],
    },
  ],
  hints: [
    "Échelle : 1 cm = 20 pas. Les longueurs sont des multiples de 20.",
    "M et P sont des longueurs de côtés (en pas). N et R sont des angles de rotation (en degrés).",
    "T est le nombre de répétitions. Pour un polygone régulier à T côtés : T × angle_extérieur = 360°.",
    "L'image de la figure 4 du sujet officiel est indispensable pour déterminer les valeurs exactes.",
  ],
  answer:
    "Exercice nécessitant l'image de la figure 4 du sujet officiel pour déterminer les valeurs exactes. M, N, P, R, T sont des paramètres de longueur (en pas) et d'angle. Avec 1 cm = 20 pas, les longueurs sont des multiples de 20 et les angles sont des valeurs simples (90°, 45°, 135°…). Se référer au sujet CRPE 2025 Groupement 1 (EST MAT 1) pour la figure 4.",
  corrige: {
    figure: "Figure 4 du sujet CRPE 2025 Gr1 — valeurs exactes à lire sur le sujet officiel",
    variables: { M: '?', N: '?', P: '?', R: '?', T: '?' },
    etapes: [
      "Identifier la figure 4 sur le sujet officiel CRPE 2025 Groupement 1",
      "Mesurer les longueurs des côtés (convertir en pas : longueur_cm × 20)",
      "Identifier les angles de rotation (N et R) à partir de la géométrie de la figure",
      "Compter le nombre de répétitions T",
    ],
    erreurs_classiques: [
      "Oublier la conversion 1 cm = 20 pas",
      "Confondre angle intérieur et angle extérieur (le programme utilise l'angle de rotation = angle extérieur)",
    ],
    difficulte: 3,
  },
}

export const exercise2023G3 = {
  id: '2023-g3',
  year: 2023,
  groupement: 3,
  title: 'Carré et étoile',
  sourceUrl: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899',
  description:
    'EST MAT 3, Exercice 3 — Deux scripts : Q1 analyse un carré tracé par Scratch, Q2 complète un script pour tracer une étoile à 5 branches.',
  question:
    'Q1 : Dire si chaque affirmation sur la figure est vraie ou fausse. Q2 : Compléter le script pour construire l\'étoile à 5 branches.',
  subExercises: [
    {
      id: '2023-g3-carre',
      subtitle: 'Q1 — Carré : qui a raison ?',
      description:
        'EST MAT 3, Exercice 3, Q1 — Un script trace « répéter 4 fois [avancer de 100 pas, tourner ↻ de 90 degrés] ». Quatre élèves commentent : Pierre dit « c\'est un losange », Ana dit « ce n\'est pas un rectangle », Karim dit « c\'est un quadrilatère », Lucie dit « c\'est un carré ».',
      question:
        'Dire si chaque affirmation est vraie ou fausse en justifiant. Pierre : « C\'est un losange. » Ana : « Ce n\'est pas un rectangle. » Karim : « C\'est un quadrilatère. » Lucie : « C\'est un carré. »',
      blocks: [
        { type: 'styloPoser', args: [], category: 'pen' },
        {
          type: 'repeter',
          args: [4],
          category: 'control',
          body: [
            { type: 'avancer', args: [100], category: 'motion' },
            { type: 'tournerDroite', args: [90], category: 'motion' },
          ],
        },
      ],
      hints: [
        'Un carré a 4 côtés égaux et 4 angles droits.',
        'Un carré est à la fois un losange, un rectangle et un quadrilatère.',
      ],
      answer:
        'Pierre : VRAI (un carré est un losange particulier). Ana : FAUX (un carré est un rectangle). Karim : VRAI (un carré est un quadrilatère). Lucie : VRAI.',
    },
    {
      id: '2023-g3-etoile',
      subtitle: 'Q2 — Étoile à 5 branches',
      description:
        'EST MAT 3, Exercice 3, Q2c — Un script Scratch incomplet trace une étoile à 5 branches. Le lutin est orienté à 90° (vers la droite). Il faut compléter le nombre de répétitions et l\'angle de rotation aux pointes.',
      question:
        'Compléter le script pour construire l\'étoile à 5 branches. Combien de répétitions ? Quel angle de rotation aux pointes ?',
      blocks: [
        { type: 'orienter', args: [90], category: 'motion' },
        { type: 'styloPoser', args: [], category: 'pen' },
        {
          type: 'repeter',
          args: [5],
          category: 'control',
          body: [
            { type: 'avancer', args: [80], category: 'motion' },
            { type: 'tournerDroite', args: [144], category: 'motion' },
            { type: 'avancer', args: [80], category: 'motion' },
            { type: 'tournerDroite', args: [72], category: 'motion' },
          ],
        },
      ],
      hints: [
        'L\'étoile a 5 branches donc on répète 5 fois.',
        'Pour une étoile à 5 branches, l\'angle aux pointes vaut 144° (= 720°/5).',
        'L\'angle dans les creux vaut 72° (= 360°/5).',
      ],
      answer:
        'Répéter 5 fois. L\'angle aux pointes est 144° (le lutin fait 2 tours complets : 720°/5 = 144°). L\'angle dans les creux est 72°. Le périmètre est 5 × (80 + 80) = 800 pas.',
      corrige: {
        figure: "Étoile à 5 branches, chaque branche = 2 segments de 80 pas",
        variables: { "répétitions": 5, "angle_pointe": "144°", "angle_creux": "72°" },
        etapes: [
          "5 branches → répéter 5 fois",
          "Chaque branche : avancer 80, tourner droite 144° (pointe), avancer 80, tourner droite 72° (creux)",
          "Calcul angle pointe : 5 branches, 2 tours complets = 720° → 720°/5 = 144°",
          "Calcul angle creux : 360°/5 = 72° (retour à la direction de départ)",
          "Total rotations : 5 × (144° + 72°) = 5 × 216° = 1080° = 3 tours complets",
        ],
        erreurs_classiques: [
          "Confondre angle pointe (144°) et angle creux (72°)",
          "Penser que l'angle aux pointes = 360°/5 = 72° (erreur fréquente)",
          "Oublier que pour une étoile le lutin fait 2 tours (pas 1)",
        ],
        difficulte: 3,
      },
    },
  ],
  blocks: [],
  hints: [
    'Q1 : Un carré a 4 côtés égaux et 4 angles droits. Un carré est à la fois losange, rectangle et quadrilatère.',
    'Q2 : L\'étoile a 5 branches donc on répète 5 fois.',
    'Q2 : Pour une étoile à 5 branches, l\'angle aux pointes vaut 144° (= 720°/5).',
  ],
  answer:
    'Q1 : Pierre VRAI, Ana FAUX, Karim VRAI, Lucie VRAI. Q2 : Répéter 5 fois, angle aux pointes 144°, angle dans les creux 72°.',
}

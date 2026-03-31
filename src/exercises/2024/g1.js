export const exercise2024G1 = {
  id: '2024-g1-geoplan',
  year: 2024,
  groupement: 1,
  title: 'Géoplan Scratch',
  sourceUrl: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899',
  description:
    "EST MAT 1, Exercice 5, Partie B.3 — Un programme Scratch construit une figure sur un géoplan de 25 picots (deux picots contigus = 3 cm). Échelle : 3 cm = 70 pas. Le point de départ est (−140 ; 140). Le lutin s'oriente à 90° (vers la droite). Il faut déterminer les valeurs de A, B et C.",
  question:
    'En prenant 3 cm pour 70 pas, déterminer les valeurs attribuées aux lettres A, B et C pour que le script permette de construire la figure.',
  blocks: [
    { type: 'effacer', args: [], category: 'pen' },
    { type: 'allerA', args: [-140, 140], category: 'motion' },
    { type: 'orienter', args: [90], category: 'motion' },
    { type: 'setEpaisseur', args: [3], category: 'pen' },
    { type: 'styloPoser', args: [], category: 'pen' },
    { type: 'avancer', args: [210], category: 'motion' },
    { type: 'tournerDroite', args: [90], category: 'motion' },
    { type: 'avancer', args: [70], category: 'motion' },
    { type: 'tournerDroite', args: [135], category: 'motion' },
    { type: 'avancer', args: [99], category: 'motion' },
    { type: 'tournerDroite', args: [135], category: 'motion' },
    { type: 'avancer', args: [280], category: 'motion' },
    { type: 'styloRelever', args: [], category: 'pen' },
  ],
  hints: [
    '3 cm = 70 pas (1 case). 210 pas = 3 cases horizontales.',
    'La diagonale B : 3 cases en diagonale = 3√2 cm ≈ 4,24 cm ≈ 99 pas.',
    'A = 135° : depuis l\'orientation vers le bas (après tourner 90°), tourner encore 135° oriente vers le haut-gauche.',
    'C = 135° : même logique pour clore la figure vers la gauche.',
  ],
  answer:
    "A = 135° (angle pour s'orienter en diagonale vers le haut-gauche), B ≈ 99 pas (diagonale de 3 cases = 3√2 cm × 70/3 ≈ 98,99 pas, arrondi à 99), C = 135° (angle pour s'orienter vers la gauche). Échelle : 3 cm = 70 pas.",
  corrige: {
    figure: "Trapèze rectangle sur géoplan : 3 cases à droite, 1 case en bas, diagonale de 3√2 cases, 4 cases à gauche",
    variables: { A: "135°", B: "99 pas (3√2 cm)", C: "135°" },
    etapes: [
      "Départ : (−140, 140), orientation 90° (droite)",
      "Avancer 210 pas (3 cases = 3×70) → point (70, 140)",
      "Tourner droite 90° → orientation 180° (bas)",
      "Avancer 70 pas (1 case) → point (70, 70)",
      "Tourner droite A=135° → orientation 315° (diagonale haut-gauche)",
      "Avancer B=99 pas (3√2 cm ≈ 3×1,414×70/3 ≈ 99) → remonte en diagonale",
      "Tourner droite C=135° → orientation 90° (droite), donc gauche = 270°",
      "Avancer 280 pas pour fermer la figure",
    ],
    erreurs_classiques: [
      "Oublier de calculer B avec Pythagore : B = 3√2 × 70/3 = 70√2 ≈ 99",
      "Confondre A et C (les deux valent 135° dans cet exercice)",
      "Mal lire l'échelle : 3 cm = 70 pas, donc 1 cm ≠ 10 pas ici",
    ],
    difficulte: 4,
  },
}

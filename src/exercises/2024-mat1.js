const script = (a, b, c) => `quand le drapeau est cliqué
effacer tout
aller à x: -140 y: 140
s'orienter à 90
stylo en position d'écriture
mettre la taille du stylo à 3
avancer de 210 pas
tourner ↻ de 90 degrés
avancer de 70 pas
tourner ↻ de ${a} degrés
avancer de ${b} pas
tourner ↻ de ${c} degrés
avancer de 280 pas
relever le stylo`

const GEOPLAN = { kind: 'points', x0: -140, y0: -140, dx: 70, dy: 70, nx: 5, ny: 5 }

export default {
  id: '2024-mat1-ex5',
  session: 2024,
  sujet: 'EST MAT 1',
  exercice: 'Exercice 5 — Partie B',
  titre: 'Figure sur un géoplan',
  theme: 'trace',
  notions: ['angles', 'Pythagore', 'coordonnées', 'géoplan'],
  echelle: '3 cm pour 70 pas',
  image: 'enonces/2024-mat1-ex5.webp',
  decor: [GEOPLAN],
  enonce: `L'enseignant propose aux élèves de réaliser librement une figure géométrique sur un géoplan de 25 picots. Sur le géoplan, deux picots contigus horizontalement ou verticalement sont séparés de 3 cm.

Le point de départ de la figure a pour coordonnées (−140 ; 140). On rappelle que « s'orienter à 90 » permet de s'orienter vers la droite.`,
  programmes: [{ id: 'p', titre: 'Script', code: script('[A]', '[B]', '[C]') }],
  questions: [
    {
      num: '3',
      texte: 'Un programme réalisé sur le logiciel Scratch permet de construire la figure ci-dessous. En prenant 3 cm pour 70 pas, déterminer les valeurs à attribuer aux lettres A, B et C pour que le script proposé permette de construire cette figure. On prendra une valeur approchée à l\'unité pour B.',
      correction: `Le lutin part de (−140 ; 140), avance de 210 pas vers la droite (3 intervalles), tourne vers le bas et descend de 70 pas : il est en (70 ; 70) et regarde vers le bas.

- Il doit repartir en diagonale vers le picot (−140 ; −140), en bas à gauche : c'est la diagonale d'un carré, qui fait un angle de 45° avec la verticale. **A = 45**.
- Cette diagonale traverse 3 carrés de 70 pas : B = 3 × 70 × √2 = 210√2 ≈ **297** (Pythagore : √(210² + 210²)).
- Le lutin, orienté à 225° (bas-gauche), doit remonter verticalement : il tourne de 180° − 45° = **C = 135**, puis avance de 280 pas jusqu'au point de départ.`,
      atelier: {
        consigne: 'Remplace A, B et C par des nombres pour reproduire la figure du géoplan.',
        depart: script('[A]', '[B]', '[C]'),
        solution: script(45, 297, 135),
        verif: 'figure',
        figureEnonce: true,
      },
    },
  ],
}

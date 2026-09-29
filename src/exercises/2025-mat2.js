const DEBUT = `quand le drapeau est cliqué
demander "valeur de a ?" et attendre
mettre a à réponse
aller à x: 0 y: 0
s'orienter à 90
effacer tout
stylo en position d'écriture`

const TRIANGLE = `avancer de a pas
tourner ↺ de 135 degrés
avancer de a * racine(2) pas
tourner ↺ de 135 degrés
avancer de a pas`

const indent = (code) => code.split('\n').map((l) => `  ${l}`).join('\n')

const PRINCIPAL = `${DEBUT}\n${TRIANGLE}`
const PROG_A = `${DEBUT}\nrépéter 4 fois\n${indent(TRIANGLE)}\n  tourner ↺ de 90 degrés\n  avancer de a + 10 pas`
const PROG_B = `${DEBUT}\nrépéter 4 fois\n${indent(TRIANGLE)}`
const PROG_C = `${DEBUT}\nrépéter 4 fois\n${indent(TRIANGLE)}\n  tourner ↺ de 90 degrés\n  ajouter 10 à a`
const FIG_2 = `${DEBUT}\nrépéter 4 fois\n${indent(TRIANGLE)}\n  tourner ↺ de 90 degrés\n  avancer de a pas\n  ajouter 10 à a`

export default {
  id: '2025-mat2-ex5',
  session: 2025,
  sujet: 'EST MAT 2',
  exercice: 'Exercice 5',
  titre: 'Triangle rectangle isocèle et ses variantes',
  theme: 'trace',
  notions: ['racine carrée', 'triangle rectangle isocèle', 'orientation', 'boucle'],
  echelle: '1 cm pour 10 pas',
  image: 'enonces/2025-mat2-ex5.webp',
  entrees: [40],
  enonce: `On considère le programme ci-dessous écrit à l'aide du logiciel Scratch. Lorsque le drapeau de la première instruction est cliqué, le lutin demande la valeur de a puis il trace une figure à l'écran. On admet que la figure tracée est un triangle rectangle isocèle.

On rappelle que « s'orienter à 90 » signifie que le lutin s'oriente vers la droite.`,
  programmes: [
    { id: 'principal', titre: 'Programme', code: PRINCIPAL },
    { id: 'A', titre: 'Programme A', code: PROG_A },
    { id: 'B', titre: 'Programme B', code: PROG_B },
    { id: 'C', titre: 'Programme C', code: PROG_C },
  ],
  figures: [
    { titre: 'Figure 1', code: PROG_B, entrees: [40] },
    { titre: 'Figure 2', code: FIG_2, entrees: [30] },
    { titre: 'Figure 3', code: PROG_A, entrees: [40] },
    { titre: 'Figure 4', code: PROG_C, entrees: [40] },
  ],
  questions: [
    {
      num: '1',
      texte: 'On suppose pour cette question que a = 40. Tracer sur la copie, à la règle graduée et au compas, la figure obtenue à l\'écran en choisissant comme échelle 1 cm pour représenter 10 pas. Laisser apparents les traits de construction.',
      correction: `Triangle rectangle isocèle dont les côtés de l'angle droit mesurent 40 pas, soit **4 cm**, et l'hypoténuse 40√2 ≈ 56,6 pas (≈ 5,7 cm).

Construction : tracer un segment horizontal [OA] de 4 cm, puis le cercle de centre O de rayon 4 cm et la perpendiculaire à (OA) en O ; elles se coupent en B, au-dessus de O. Le triangle OAB est rectangle isocèle en O.`,
      atelier: { consigne: 'Lance le programme et réponds 40.', depart: PRINCIPAL, entrees: [40] },
    },
    {
      num: '2',
      texte: 'Indiquer l\'orientation du lutin à la fin du programme.',
      correction: 'Le lutin part orienté à 90°, puis tourne deux fois de 135° vers la gauche : 90 − 270 = −180. Il est orienté **à 180°, c\'est-à-dire vers le bas**.',
      atelier: { consigne: 'Exécute le programme et lis la direction du lutin sous la scène.', depart: PRINCIPAL, entrees: [40] },
    },
    {
      num: '3',
      texte: 'On modifie le programme de trois façons différentes (programmes A, B et C). Chacun des trois programmes permet d\'obtenir l\'une des quatre figures ci-dessus. Associer, sans justifier, chaque programme à la figure correspondante.',
      correction: `- **Programme A → Figure 3** : après chaque triangle, le lutin se réoriente vers la droite et avance de a + 10 : triangles identiques espacés de 10 pas, sur une même ligne de base.
- **Programme B → Figure 1** : sans réorientation, chaque triangle démarre dans la direction où le précédent s'est arrêté (tourné d'un quart de tour) : 4 triangles autour du même sommet forment un carré et ses diagonales.
- **Programme C → Figure 4** : a augmente de 10 mais le lutin ne se déplace pas : triangles emboîtés de même sommet d'angle droit.

La figure 2 n'est obtenue par aucun des trois programmes.`,
      atelier: {
        consigne: 'Charge tour à tour les programmes A, B et C (onglets au-dessus de l\'éditeur) et compare avec les figures.',
        depart: PROG_A,
        entrees: [40],
      },
    },
    {
      num: 'Prolongement',
      bonus: true,
      texte: 'Modifier le programme C pour obtenir la figure 2 (triangles côte à côte de plus en plus grands).',
      correction: 'Après chaque triangle, le lutin se réoriente vers la droite (tourner ↺ de 90), **avance de a pas** pour se placer au bout de la base, puis on ajoute 10 à a.',
      atelier: {
        consigne: 'Transforme le programme C pour tracer la figure 2 (teste avec a = 30).',
        depart: PROG_C,
        solution: FIG_2,
        verif: 'figure',
        entrees: [30],
      },
    },
  ],
}

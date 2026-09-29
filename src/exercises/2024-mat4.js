const touche = (key, direction) => `quand la touche ${key} est pressée
s'orienter à ${direction}
stylo en position d'écriture
avancer de 20 pas
relever le stylo`

const A = touche('a', 90)
const B = touche('b', -90)
const C = touche('c', 0)
const D = touche('d', 180)
const ABC = `${A}\n\n${B}\n\n${C}`
const ABCD = `${ABC}\n\n${D}`

/** Tracé d'une proposition : suite de [direction, nombre de segments de 20 pas]. */
const trace = (moves) => `quand le drapeau est cliqué
stylo en position d'écriture
${moves.map(([dir, n]) => `s'orienter à ${dir}\navancer de ${20 * n} pas`).join('\n')}`

const R = 90
const L = -90
const U = 0
const DOWN = 180

export default {
  id: '2024-mat4-ex3',
  session: 2024,
  sujet: 'EST MAT 4',
  exercice: 'Exercice 3',
  titre: 'Tracer avec les touches a, b, c (et d)',
  theme: 'trace',
  notions: ['événements', 'orientation', 'rectangle', 'Pythagore'],
  echelle: '1 cm pour 10 pas',
  image: 'enonces/2024-mat4-ex3.webp',
  enonce: `On rappelle le fonctionnement du bloc « s'orienter à » dans Scratch : 90 oriente le lutin vers la droite, −90 vers la gauche, 0 vers le haut et 180 vers le bas.

On écrit sur Scratch les trois programmes ci-dessous (sujet supplémentaire). Ils permettent de tracer des segments en pressant une des trois touches du clavier a, b ou c.`,
  programmes: [
    { id: 'a', titre: 'Programme de la touche a', code: A },
    { id: 'b', titre: 'Programme de la touche b', code: B },
    { id: 'c', titre: 'Programme de la touche c', code: C },
    { id: 'd', titre: 'Programme d (question 3)', code: D },
  ],
  figures: [
    { titre: 'Proposition 1', code: trace([[R, 1], [U, 1], [L, 2], [U, 2], [R, 3], [U, 3], [L, 4]]) },
    { titre: 'Proposition 2', code: trace([[R, 1], [U, 1], [R, 1], [U, 1], [R, 1], [U, 1], [R, 1], [U, 1], [R, 1]]) },
    { titre: 'Proposition 3', code: trace([[R, 2], [DOWN, 2], [L, 1], [U, 5], [R, 5]]) },
  ],
  figuresNote: 'Propositions reconstituées d\'après l\'énoncé ; chaque tracé part du point « Départ ».',
  questions: [
    {
      num: '1',
      texte: 'Parmi les trois propositions ci-dessus, une seule ne pourra pas être réalisée par un enchaînement des touches a, b, c. Laquelle ? Expliquer.',
      correction: `**La proposition 3.** Les touches a, b et c font avancer le lutin de 20 pas vers la droite, vers la gauche ou vers le haut : aucune ne permet de descendre. Or la proposition 3 comporte un segment parcouru vers le bas après le départ.

Les propositions 1 (a c b b c c a a a c c c b b b b) et 2 (a c a c a c a c a) sont réalisables.`,
      atelier: {
        consigne: 'Clique dans la scène puis appuie sur a, b ou c (ou utilise les boutons ⌨) : les tracés se cumulent. Essaie de reproduire les propositions.',
        depart: ABC,
      },
    },
    {
      num: '2',
      texte: 'En prenant 1 cm pour 10 pas, tracer la figure obtenue après avoir réalisé l\'enchaînement de touches suivant : c c c a a c c b b.',
      correction: `Chaque appui trace un segment de 20 pas, soit 2 cm :
- c c c : 6 cm vers le haut ;
- a a : 4 cm vers la droite ;
- c c : 4 cm vers le haut ;
- b b : 4 cm vers la gauche.

On obtient une « tige » verticale de 6 cm surmontée de trois côtés d'un carré de 4 cm (le côté gauche du carré n'est pas tracé).`,
      atelier: {
        consigne: 'Réalise l\'enchaînement c c c a a c c b b (clavier ou boutons), puis vérifie.',
        depart: ABC,
        verif: { type: 'touches', solution: 'c c c a a c c b b' },
      },
    },
    {
      num: '3',
      texte: 'On a ajouté un quatrième programme, appelé Programme d, associé à la touche d. Donner un enchaînement de touches permettant d\'obtenir un rectangle de longueur 80 pas et dont les diagonales mesurent 100 pas. Expliquer les étapes du raisonnement suivi.',
      correction: `Dans un rectangle, une diagonale est l'hypoténuse d'un triangle rectangle dont les côtés de l'angle droit sont la longueur et la largeur. D'après le théorème de Pythagore : largeur² = 100² − 80² = 10 000 − 6 400 = 3 600, donc **largeur = 60 pas**.

Chaque appui trace 20 pas : la longueur correspond à 4 appuis et la largeur à 3 appuis. Un enchaînement possible : **a a a a c c c b b b b d d d** (le lutin revient à son point de départ).`,
      atelier: {
        consigne: 'Trace le rectangle avec les touches a, b, c et d, puis vérifie (la position et le sens de parcours n\'ont pas d\'importance).',
        depart: ABCD,
        verif: { type: 'touches', solution: 'a a a a c c c b b b b d d d', libre: true },
      },
    },
  ],
}

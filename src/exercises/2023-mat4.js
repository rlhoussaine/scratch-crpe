const carre = (tour = '↻') => `définir Carré
répéter 4 fois
  avancer de 50
  tourner ${tour} de 90 degrés`

const principal = (n = 4, angle = 90) => `quand le drapeau est cliqué
s'orienter à 90
stylo en position d'écriture
répéter ${n} fois
  avancer de 100
  Carré
  avancer de -100
  tourner ↻ de ${angle} degrés`

const ENONCE = `${carre()}\n\n${principal()}`
const SOLUTION = `${carre('↺')}\n\n${principal(6, 60)}`

export default {
  id: '2023-mat4-ex4',
  session: 2023,
  sujet: 'EST MAT 4',
  exercice: 'Exercice 4',
  titre: 'Script principal et bloc « Carré »',
  theme: 'trace',
  notions: ['bloc personnalisé', 'boucle', 'rotation', 'angles'],
  echelle: '25 pixels pour 1 cm',
  image: 'enonces/2023-mat4-ex4.webp',
  enonce: `On considère les deux scripts ci-dessous (sujet supplémentaire). On rappelle que l'instruction « s'orienter à 90 » signifie que l'on se dirige vers la droite.

Le lutin part du centre de la scène, noté O sur la figure de la question 2.`,
  programmes: [
    { id: 'principal', titre: 'Script principal', code: principal(), etiquettes: { 4: 'Ligne A', 8: 'Ligne B' } },
    { id: 'carre', titre: 'Bloc Carré', code: carre(), etiquettes: { 4: 'Ligne C' } },
  ],
  questions: [
    {
      num: '1',
      texte: 'Représenter sur la copie la figure réalisée par le script principal. Le lutin se déplace selon le nombre de pixels défini. On représentera 25 pixels par 1 cm.',
      correction: `Le lutin trace 4 branches de 100 pixels (**4 cm**) depuis O : vers la droite, puis, après chaque quart de tour à droite, vers le bas, vers la gauche et vers le haut.

Au bout de chaque branche, le bloc « Carré » trace un carré de 50 pixels (**2 cm**) dans le prolongement de la branche, en tournant vers la droite : le carré est situé à droite de la branche (par exemple sous la branche horizontale de droite). Le lutin revient ensuite en O (« avancer de −100 ») avant de tourner.`,
      atelier: { consigne: 'Lance le script principal et observe la croix de quatre carrés.', depart: ENONCE },
    },
    {
      num: '2.a',
      texte: 'On souhaite réaliser la figure ci-dessous (six branches autour de O, un carré au bout de chacune) en modifiant les scripts ci-dessus. Quelles modifications doit-on apporter aux lignes A, B et C pour obtenir cette figure ?',
      correction: `- **Ligne A** : « répéter **6** fois » (six branches).
- **Ligne B** : « tourner ↻ de **60** degrés » (360° ÷ 6).
- **Ligne C** : « tourner **↺** de 90 degrés » : sur la figure, les carrés sont de l'autre côté des branches (au-dessus de la branche horizontale de droite), il faut donc les tracer en tournant vers la gauche.`,
      atelier: {
        consigne: 'Modifie les lignes A, B et C pour obtenir la figure à six branches.',
        depart: ENONCE,
        solution: SOLUTION,
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '2.b',
      texte: 'Proposer une transformation géométrique, dont on donnera les caractéristiques, permettant de passer du carré ABCD au carré EFGH (carrés portés par deux branches voisines, en haut de la figure).',
      correction: 'La **rotation de centre O et d\'angle 60°** dans le sens inverse des aiguilles d\'une montre : elle envoie la branche portant ABCD sur la branche voisine portant EFGH, et D, A, B, C respectivement sur H, E, F, G.',
    },
  ],
}

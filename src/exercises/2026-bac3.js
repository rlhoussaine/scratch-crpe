const script = (angle) => `quand le drapeau est cliqué
stylo en position d'écriture
s'orienter à 60
répéter 6 fois
  avancer de 50 pas
  tourner ↺ de ${angle} degrés
relever le stylo`

export default {
  id: '2026-bac3-ex4',
  session: 2026,
  sujet: 'BAC+3 · 1re épreuve (26-0915)',
  exercice: 'Exercice 4 — Partie C',
  titre: 'L\'hexagone de la médaille olympique',
  theme: 'trace',
  notions: ['hexagone régulier', 'angles', 'débogage'],
  image: 'enonces/2026-bac3-ex4.webp',
  enonce: `Les médailles distribuées à Paris contenaient un insert en fer de la tour Eiffel. Cet insert avait la forme d'un hexagone régulier que l'on souhaite tracer à l'aide du logiciel Scratch en choisissant une longueur de chaque côté de 50 pas (angles intérieurs de 120°, le côté de départ faisant un angle de 60° avec la verticale).

On rappelle que l'instruction « s'orienter à 0 » permet d'orienter le stylo vers le haut.`,
  programmes: [{ id: 'nina', titre: 'Script de Nina', code: script(120) }],
  questions: [
    {
      num: 'C',
      texte: 'Nina a créé le script ci-dessus. Cependant, ce script ne construit pas l\'hexagone demandé. Indiquer la correction à faire dans la boucle. Aucune justification n\'est attendue.',
      correction: `Le lutin doit tourner de l'**angle extérieur** de l'hexagone, 180° − 120° = 60°, et non de l'angle intérieur : remplacer « tourner ↺ de 120 degrés » par **« tourner ↺ de 60 degrés »**.

Avec 120°, le lutin trace un triangle équilatéral… deux fois.`,
      atelier: {
        consigne: 'Corrige la boucle du script de Nina pour obtenir l\'hexagone régulier.',
        depart: script(120),
        solution: script(60),
        verif: 'figure',
        figureEnonce: true,
      },
    },
  ],
}

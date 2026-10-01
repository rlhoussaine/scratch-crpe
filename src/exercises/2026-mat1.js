const motif = (c = '[C]', ordre = null) => {
  const etiquettes = {
    A: 'avancer de 40 pas',
    B: 'avancer de 50 pas',
    C: `tourner ↺ de ${c} degrés`,
    D: 'tourner ↺ de 30 degrés',
  }
  const corps = ordre ? ordre.map((k) => `  ${etiquettes[k]}`).join('\n') : ''
  return `définir Motif\nrépéter 2 fois${corps ? `\n${corps}` : ''}`
}

const MOTIF = motif(150, ['B', 'D', 'A', 'C'])

const PROGRAMME_1 = `quand la touche flèche haut est pressée
effacer tout
aller à x: 0 y: 0
stylo en position d'écriture
s'orienter à 90
répéter 12 fois
  Motif
  tourner ↺ de 30 degrés
relever le stylo`

const PROGRAMME_2 = `quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
répéter 12 fois
  stylo en position d'écriture
  avancer de 40 pas
  Motif
  tourner ↺ de 30 degrés
  relever le stylo`

const figure = (corps) => `${MOTIF}\n\nquand le drapeau est cliqué\neffacer tout\naller à x: 0 y: 0\ns'orienter à 90\n${corps}`

const TEST_MOTIF = `${MOTIF}

quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
stylo en position d'écriture
Motif`

export default {
  id: '2026-mat1-ex5',
  session: 2026,
  sujet: 'EST MAT 1',
  exercice: 'Exercice 5',
  titre: 'Parallélogramme et art urbain',
  theme: 'trace',
  notions: ['parallélogramme', 'angles', 'bloc personnalisé', 'rosace'],
  image: 'enonces/2026-mat1-ex5.webp',
  enonce: `Un enseignant fait participer des élèves à un concours d'art urbain dont le thème est « art et géométrie ». Il leur donne un motif en forme de parallélogramme (côtés de 50 pas et 40 pas, angle de 30° au point de départ) ainsi qu'un extrait de script, écrit à l'aide du logiciel Scratch, permettant de tracer ce motif.

Le stylo est positionné au point de départ et il est orienté vers la droite ; le motif est parcouru dans le sens inverse des aiguilles d'une montre (d'abord le côté de 50 pas).

Étiquettes disponibles : **A** = « avancer de 40 pas » ; **B** = « avancer de 50 pas » ; **C** = « tourner ↺ de … degrés » ; **D** = « tourner ↺ de 30 degrés ».`,
  programmes: [
    { id: 'motif', titre: 'Bloc « Motif » (à compléter)', code: motif() },
    { id: 'p1', titre: 'Programme 1', code: PROGRAMME_1 },
    { id: 'p2', titre: 'Programme 2', code: PROGRAMME_2 },
  ],
  figures: [
    { titre: 'Figure A', code: figure('stylo en position d\'écriture\nrépéter 12 fois\n  Motif\n  tourner ↺ de 30 degrés') },
    { titre: 'Figure B', code: figure('stylo en position d\'écriture\nrépéter 24 fois\n  Motif\n  tourner ↺ de 15 degrés') },
    { titre: 'Figure C', code: `${MOTIF}\n\n${PROGRAMME_2}` },
    { titre: 'Figure D', code: figure('stylo en position d\'écriture\nrépéter 12 fois\n  Motif\n  avancer de 50 pas\n  tourner ↺ de 30 degrés') },
  ],
  figuresNote: 'Figures reconstituées à l\'identique de l\'énoncé (A, B, D : programmes équivalents) ; pour C et D, le point de départ O est l\'origine.',
  questions: [
    {
      num: '1',
      texte: 'Déterminer la valeur, en degré, de la mesure de l\'angle α (angle du parallélogramme au sommet suivant le point de départ).',
      correction: 'Dans un parallélogramme, deux angles consécutifs sont supplémentaires : **α = 180° − 30° = 150°**.',
    },
    {
      num: '2',
      texte: 'Donner l\'ordre des quatre étiquettes A, B, C et D, à insérer dans le script, pour obtenir le tracé du parallélogramme en précisant la valeur manquante de l\'étiquette C.',
      correction: `Ordre : **B, D, A, C** avec **C = 150**.

Le lutin trace le côté de 50 pas (B), tourne de 180° − 150° = 30° vers la gauche (D), trace le côté de 40 pas (A), puis tourne de 180° − 30° = 150° (C). La boucle « répéter 2 fois » trace les deux autres côtés.`,
      atelier: {
        consigne: 'Glisse les quatre étiquettes (blocs A, B, C, D disponibles dans l\'éditeur) dans la boucle du bloc « Motif », complète C, puis vérifie.',
        depart: `${motif()}

avancer de 40 pas

avancer de 50 pas

tourner ↺ de [C] degrés

tourner ↺ de 30 degrés

quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
stylo en position d'écriture
Motif`,
        solution: TEST_MOTIF,
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '3',
      texte: 'Des élèves ont réalisé les programmes 1 et 2. L\'exécution de ces deux programmes permet d\'obtenir deux des quatre figures proposées (les centres des figures A et B sont leur point de départ ; le point O est le point de départ des figures C et D). Sans justifier, associer chacun des deux programmes à la figure qu\'il permet d\'obtenir.',
      correction: `- **Programme 1 → Figure A** : 12 parallélogrammes de même sommet (le point de départ), tournés de 30° à chaque fois (12 × 30° = 360°).
- **Programme 2 → Figure C** : avant chaque motif, le lutin avance de 40 pas en traçant, puis tourne de 30° ; les points de départ des motifs décrivent un dodécagone et les parallélogrammes, tracés dans le prolongement de chaque déplacement, forment un « tourbillon » autour du point O.

La figure D, où les parallélogrammes sont à l'intérieur d'un dodécagone de côté 50, n'est obtenue par aucun des deux programmes.`,
      atelier: {
        consigne: 'Programme 1 se lance avec la touche « flèche haut » (bouton sous la scène) ; Programme 2 avec le drapeau.',
        depart: `${MOTIF}\n\n${PROGRAMME_1}\n\n${PROGRAMME_2}`,
      },
    },
  ],
}

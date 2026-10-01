const MOTIF = `définir Motif
répéter 3 fois
  avancer de 30 pas
  tourner ↺ de 120 degrés`

const script = (ligne8) => `quand le drapeau est cliqué
effacer tout
relever le stylo
aller à x: 0 y: 0
s'orienter à 90
stylo en position d'écriture
répéter 6 fois
  Motif
  ${ligne8}
relever le stylo`

const PROGRAMME = `${MOTIF}\n\n${script('avancer de 30 pas')}`

const figure = (corps) => `${MOTIF}\n\nquand le drapeau est cliqué\neffacer tout\naller à x: 0 y: 0\ns'orienter à 90\nstylo en position d'écriture\nrépéter 6 fois\n${corps}`

export default {
  id: '2026-mat2-ex4',
  session: 2026,
  sujet: 'EST MAT 2',
  exercice: 'Exercice 4',
  titre: 'Du triangle à l\'hexagone',
  theme: 'trace',
  notions: ['triangle équilatéral', 'hexagone régulier', 'rotation', 'bloc personnalisé'],
  image: 'enonces/2026-mat2-ex4.webp',
  enonce: 'Voici un programme réalisé sur le logiciel Scratch à l\'aide du bloc et du script ci-dessous. On rappelle que la commande « s\'orienter à 90° » permet de s\'orienter vers la droite.',
  programmes: [
    { id: 'script', titre: 'Script', code: script('avancer de 30 pas'), lignes: 'sans-chapeau' },
    { id: 'bloc', titre: 'Bloc « Motif »', code: MOTIF },
  ],
  figures: [
    { titre: 'Figure 1', code: figure('  Motif\n  avancer de 60 pas') },
    { titre: 'Figure 2', code: PROGRAMME },
    { titre: 'Figure 3', code: figure('  Motif\n  relever le stylo\n  avancer de 60 pas\n  stylo en position d\'écriture') },
  ],
  questions: [
    {
      num: '1',
      texte: 'Parmi les trois figures ci-dessus, quelle est celle qui est construite par le programme ?',
      correction: `**Figure 2.** Le bloc « Motif » trace un triangle équilatéral de côté 30 et ramène le lutin à son point de départ, orienté vers la droite. La ligne 8 le fait avancer de 30 pas, exactement la longueur de la base : les 6 triangles sont accolés.`,
      atelier: { consigne: 'Lance le programme.', depart: PROGRAMME },
    },
    {
      num: '2',
      texte: 'Quelle modification doit-on apporter à la ligne 8 du script pour obtenir la figure ci-dessous (un hexagone régulier découpé en six triangles équilatéraux) ?',
      correction: 'Remplacer « avancer de 30 pas » par **« tourner ↺ de 60 degrés »** (ou ↻ de 60) : les 6 triangles pivotent autour du point de départ et 6 × 60° = 360°.',
      atelier: {
        consigne: 'Modifie la ligne 8 (dans la boucle) pour obtenir l\'hexagone.',
        depart: PROGRAMME,
        solution: `${MOTIF}\n\n${script('tourner ↺ de 60 degrés')}`,
        verif: 'figure',
        figureEnonce: true,
      },
    },
  ],
}

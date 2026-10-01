const script = (ligne4, ligne5) => `quand le drapeau est cliqué
demander "Choisir un nombre" et attendre
mettre résultat à réponse * réponse
mettre résultat à ${ligne4}
mettre résultat à ${ligne5}
dire regrouper("le résultat est ", résultat) pendant 2 secondes`

export default {
  id: '2024-mat2-ex3',
  session: 2024,
  sujet: 'EST MAT 2',
  exercice: 'Exercice 3',
  titre: 'Programme de calcul à compléter',
  theme: 'calcul',
  notions: ['programme de calcul', 'variable', 'factorisation', 'équation produit'],
  image: 'enonces/2024-mat2-ex3.webp',
  enonce: `Voici un programme de calcul :
- Choisir un nombre de départ
- Prendre le carré du nombre de départ
- Ajouter le triple du nombre de départ
- Soustraire 4 au résultat`,
  programmes: [{ id: 'p', titre: 'Script (lignes 1 à 6)', code: script('[ ] + [ ] * [ ]', '[ ] - [ ]'), lignes: 'avec-chapeau' }],
  questions: [
    {
      num: '1',
      texte: 'Montrer que le résultat du programme de calcul est 36 lorsque le nombre de départ choisi est 5.',
      correction: '5² = 25 ; 25 + 3 × 5 = 40 ; 40 − 4 = **36**.',
    },
    {
      num: '2',
      texte: 'Quel résultat obtient-on avec ce programme de calcul en choisissant 5/3 pour nombre de départ ?',
      correction: '(5/3)² = 25/9 ; 25/9 + 3 × 5/3 = 25/9 + 45/9 = 70/9 ; 70/9 − 36/9 = **34/9**.',
    },
    {
      num: '3',
      texte: 'On considère le script ci-dessus rédigé avec le logiciel Scratch. Recopier et compléter les lignes 4 et 5 du script pour qu\'il exécute le programme de calcul. Aucune justification n\'est attendue.',
      correction: `- Ligne 4 : mettre résultat à **résultat + 3 × réponse**
- Ligne 5 : mettre résultat à **résultat − 4**

(« réponse » contient le nombre de départ, « résultat » contient déjà son carré.)`,
      atelier: {
        consigne: 'Complète les cases vides des lignes 4 et 5 (glisse les blocs « réponse » ou « résultat » dans les cases), puis vérifie : le programme sera testé avec plusieurs nombres.',
        depart: script('[ ] + [ ] * [ ]', '[ ] - [ ]'),
        solution: script('résultat + 3 * réponse', 'résultat - 4'),
        verif: { type: 'dire', entrees: [5, 0, -4, 1, 2.5, 10] },
        entrees: [5],
      },
    },
    {
      num: '4.a',
      texte: 'On appelle x le nombre de départ. Exprimer en fonction de x le résultat final.',
      correction: '**x² + 3x − 4**',
    },
    {
      num: '4.b',
      texte: 'Vérifier que ce résultat peut aussi s\'écrire sous la forme (x − 1)(x + 4).',
      correction: '(x − 1)(x + 4) = x² + 4x − x − 4 = **x² + 3x − 4**.',
    },
    {
      num: '4.c',
      texte: 'Écrire et résoudre l\'équation qui permet de trouver le(s) nombre(s) à choisir au départ pour obtenir zéro comme résultat.',
      correction: '(x − 1)(x + 4) = 0 ⇔ x − 1 = 0 ou x + 4 = 0 ⇔ **x = 1 ou x = −4**. On peut le vérifier avec le script complété.',
    },
  ],
}

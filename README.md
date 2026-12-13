# Scratch au CRPE — les annales en action

**➜ Site : <https://rlhoussaine.github.io/scratch-crpe/>**

Application web qui rassemble **tous les exercices Scratch des sujets de
mathématiques du CRPE (2022 → 2026)**, transcrits fidèlement depuis les sujets
officiels, avec pour chacun :

- l'**énoncé** et l'**extrait du sujet original** ;
- les **programmes** affichés comme dans Scratch (numéros de ligne quand le
  sujet y fait référence : 7, « Ligne A », L1…) et les figures proposées ;
- un **atelier** par question : éditeur de blocs façon Scratch 3, scène animée,
  exécution pas à pas, cases à compléter (A, B, M, L7…), programmes
  déclenchés au clavier et **vérification automatique** de la construction
  (tracé, résultats ou enchaînement de touches comparés à la solution) ;
- une **correction** rédigée, dont les réponses chiffrées sont confirmées par
  exécution dans les tests.

> **Corrections non officielles.** Elles sont rédigées pour ce projet et
> peuvent contenir des erreurs : vérifiez-les et
> [signalez toute erreur](https://github.com/rlhoussaine/scratch-crpe/issues/new?template=erreur.yml).

## Démarrage

```bash
npm install
npm run dev        # http://localhost:5173/scratch-crpe/
npm run check      # lint + tests + build
```

Le déploiement sur GitHub Pages est automatique à chaque push sur `main`
(`.github/workflows/deploy.yml`).

## Exercices couverts

| Session | Sujet | Exercice | Thème | Construction vérifiée |
|---|---|---|---|---|
| 2022 | EST MAT 1 | Ex. 4 — bloc « motif » et rosace de losanges | tracé | A et N, moulinet |
| 2022 | EST MAT 2 | Ex. 4 — programmes d'Adam et de Pauline | calcul | programme de Pauline (prolongement) |
| 2022 | EST MAT 3 | Ex. 4 — tirets et transformations | tracé | 8 tirets, octogone |
| 2023 | EST MAT 1 | Ex. 3 — triangles de tailles différentes | tracé | hexagones |
| 2023 | EST MAT 2 | Ex. 3 — deux programmes de calcul | calcul | programme B (prolongement) |
| 2023 | EST MAT 3 | Ex. 3 — guirlande et étoile à cinq branches | tracé | lignes 7 et 9, périmètre double |
| 2023 | EST MAT 4 (suppl.) | Ex. 4 — script principal et bloc « Carré » | tracé | lignes A, B et C |
| 2024 | EST MAT 1 | Ex. 5 B — figure sur un géoplan | tracé | A, B, C |
| 2024 | EST MAT 2 | Ex. 3 — programme de calcul à compléter | calcul | lignes 4 et 5 |
| 2024 | EST MAT 3 | Ex. 4 — figure de base : carré → triangle | tracé | bloc modifié |
| 2024 | EST MAT 4 (suppl.) | Ex. 3 — tracer avec les touches a, b, c, d | tracé | enchaînements de touches |
| 2025 | EST MAT 1 | Ex. 6 Q3 — patron de la pyramide | tracé | M, N, P, R, T |
| 2025 | EST MAT 2 | Ex. 5 — triangle rectangle isocèle | tracé | figure 2 (prolongement) |
| 2025 | EST MAT 3 | Ex. 5 Q4 — patron du moule pyramidal | tracé | L1 à L5 |
| 2025 | EST MAT 4 | Ex. 3 — qui a le bon script ? | tracé | bloc « Motif » |
| 2026 | EST MAT 1 | Ex. 5 — parallélogramme et art urbain | tracé | ordre des étiquettes |
| 2026 | EST MAT 2 | Ex. 4 — du triangle à l'hexagone | tracé | ligne 8 |
| 2026 | EST MAT 4 | Ex. 2 aff. 3 — toujours un multiple de 8 ? | calcul | — |
| 2026 | BAC+3 (26-0915) | Ex. 4 C — hexagone de la médaille | tracé | correction du script |

Sujets dépouillés sans exercice Scratch : 2026 EST MAT 3, BAC+3 26-0914 et
26-0916, exemples de sujets oraux BAC+3 n° 1 et n° 2. EST MAT 4 désigne le
sujet supplémentaire de chaque session.

## Architecture

```
src/
├── lang/          langage « Scratch texte » français : AST, analyseur, formateur
├── engine/        scène (état du lutin), interpréteur, comparaison de tracés, vérification
├── blockly/       blocs Scratch-FR pour Blockly, boîte à outils, conversion AST ⇄ Blockly
├── components/    interface React (accueil, page d'exercice, atelier, scène, rendu des scripts)
├── exercises/     un fichier par sujet + catalogue (index.js)
└── styles/
tools/enonces/     outil Python (uv, ruff) d'extraction des extraits d'énoncés
public/enonces/    extraits générés (WebP)
```

### Le langage « Scratch texte »

Les programmes des annales sont écrits dans un texte qui se lit comme les
blocs, puis convertis en blocs Blockly pour l'atelier :

```text
définir motif
répéter 2 fois
  avancer de C pas
  tourner ↺ de 45 degrés

quand le drapeau est cliqué
mettre C à 30
# [N] et [A] : cases à compléter
répéter [N] fois
  motif
  tourner ↺ de [A] degrés
  ajouter 30 à C
```

Une ligne = un bloc ; l'indentation délimite le contenu des « répéter » ; une
ligne vide sépare deux piles de blocs. Expressions : `+ - * /`, parenthèses,
`racine(x)`, `regrouper(a, b)`, `réponse`, `"texte"`, `[X]` / `[ ]` (trous).

L'interpréteur reproduit le comportement de Scratch : distances non arrondies
(`a * racine(2)`), `aller à` qui trace quand le stylo est posé, directions
ramenées dans ]−180 ; 180], `répéter` arrondi, texte non numérique converti en 0.

### Ajouter un exercice

1. Créer `src/exercises/<session>-<sujet>.js` (modèle : un fichier existant) :
   énoncé, `programmes`, `questions` avec `correction` et, si la question se
   prête à une construction, un `atelier` (`depart`, `solution`,
   `verif: 'figure'`, `{ type: 'dire', entrees: [...] }` ou
   `{ type: 'touches', solution: 'a a c', libre }`, `figureEnonce`).
2. L'ajouter dans `src/exercises/index.js`.
3. `npm test` vérifie automatiquement que chaque solution passe sa propre
   vérification, que chaque programme « à compléter » échoue tant qu'il ne
   l'est pas, et que chaque programme survit à l'aller-retour texte → blocs.
4. Pour l'extrait du sujet original, ajouter une entrée dans
   `tools/enonces/extraits.toml` puis lancer l'outil :

```bash
cd tools/enonces
uv sync
uv run extract-enonces --source Annales_CRPE.zip --source crpe-v2.zip
uv run ruff check . && uv run pytest
```

Les PDF et archives de sujets ne sont pas versionnés (`*.pdf` et `*.zip` sont
ignorés) : on les télécharge depuis le site du ministère. Une illustration
appartenant à un tiers se retire avec `masques` dans `extraits.toml`.

## Technologies

React 19, Vite 8, Blockly 13 (rendu « zelos »), Canvas 2D, Vitest 5, ESLint 10 ;
Python 3.11+, uv, ruff, PyMuPDF et Pillow pour l'outillage.

## Licences et mentions

- **Code et corrections** : licence [MIT](LICENSE).
- **Énoncés et extraits des sujets** : © Ministère de l'Éducation nationale,
  [sujets officiels du CRPE](https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899),
  réutilisés selon la [Licence Ouverte / Etalab 2.0](https://www.etalab.gouv.fr/licence-ouverte-open-licence/) ;
  les illustrations dont les droits appartiennent à des tiers ont été retirées.
- **Scratch** est un projet de la Scratch Foundation, en collaboration avec le
  Lifelong Kindergarten Group du MIT Media Lab, disponible gratuitement sur
  <https://scratch.mit.edu>. Ce projet n'est ni affilié à la Scratch Foundation
  ni approuvé par elle.
- **Blockly** : licence Apache 2.0.

Détails dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

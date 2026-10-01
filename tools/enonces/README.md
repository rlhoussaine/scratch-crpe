# enonces — extraits des sujets officiels

Outil de la chaîne de préparation des données : il découpe, dans les PDF
officiels du CRPE, la partie de chaque sujet consacrée à l'exercice Scratch et
l'enregistre en WebP dans `public/enonces/` (affichée dans l'application via
« Extrait du sujet original »).

```bash
cd tools/enonces
uv sync
uv run extract-enonces --source Annales_CRPE.zip --source crpe-v2.zip   # ZIP ou dossiers, répétables
uv run extract-enonces --source annales/ --list                      # identification seule
uv run ruff check . && uv run ruff format --check . && uv run pytest
```

- Les sujets sont **identifiés par leur contenu** (session, « EST MAT n »,
  code d'impression des sujets BAC+3), pas par le nom des fichiers.
- Les zones sont définies par **ancres textuelles** dans `extraits.toml`
  (`debut`, `fin`, `apres`), robustes aux variations de mise en page.
- Les documents sans couche texte (scans) ou qui ne sont pas des sujets de
  mathématiques écrits sont ignorés ; si un sujet est présent dans plusieurs
  sources, la dernière l'emporte.

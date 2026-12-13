"""Point d'entrée : ``extract-enonces --source <zip|dossier>``."""

from __future__ import annotations

import argparse
import logging
import sys
import tomllib
from pathlib import Path

from .extraction import AncreIntrouvableError, Extrait, locate, render
from .sujets import Sujet, index_sujets

log = logging.getLogger("enonces")

HERE = Path(__file__).resolve().parents[2]
DEFAULT_CONFIG = HERE / "extraits.toml"
DEFAULT_OUTPUT = HERE.parents[1] / "public" / "enonces"


def load_config(path: Path) -> list[Extrait]:
    """Lit la liste des extraits à produire."""
    with path.open("rb") as fh:
        data = tomllib.load(fh)
    extraits = []
    for item in data["extrait"]:
        masques = tuple(tuple(m) for m in item.pop("masques", []))
        extraits.append(Extrait(**item, masques=masques))
    return extraits


def main(argv: list[str] | None = None) -> int:
    """Produit les images WebP des extraits d'énoncés."""
    parser = argparse.ArgumentParser(description=main.__doc__)
    parser.add_argument(
        "--source",
        type=Path,
        required=True,
        action="append",
        help="archive ZIP ou dossier de PDF (répétable)",
    )
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUTPUT)
    parser.add_argument("--dpi", type=int, default=110)
    parser.add_argument("--quality", type=int, default=72, help="qualité WebP (0-100)")
    parser.add_argument("--list", action="store_true", help="afficher les sujets identifiés et quitter")
    args = parser.parse_args(argv)
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")

    index = {}
    for source in args.source:
        index.update(index_sujets(source))
    if args.list:
        for sujet in sorted(index, key=lambda s: (s.session, s.sujet)):
            print(f"{sujet.session}  {sujet.sujet}")
        return 0

    args.output.mkdir(parents=True, exist_ok=True)
    failures = 0
    for extrait in load_config(args.config):
        doc = index.get(Sujet(extrait.session, extrait.sujet))
        if doc is None:
            log.warning("%s : sujet %s %s absent de la source", extrait.id, extrait.session, extrait.sujet)
            failures += 1
            continue
        try:
            zones = locate(doc, extrait)
        except AncreIntrouvableError as exc:
            log.error("%s", exc)
            failures += 1
            continue
        target = args.output / f"{extrait.id}.webp"
        render(doc, zones, dpi=args.dpi, masques=extrait.masques).save(
            target, "WEBP", quality=args.quality, method=6
        )
        log.info(
            "%s ← pages %s (%d ko)", target.name, [z.page + 1 for z in zones], target.stat().st_size // 1024
        )
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())

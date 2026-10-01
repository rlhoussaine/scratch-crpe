"""Découpage d'un exercice dans un sujet PDF à l'aide d'ancres textuelles."""

from __future__ import annotations

import io
from dataclasses import dataclass

import pymupdf
from PIL import Image, ImageOps

MARGIN_X = 36.0  # marges latérales (pt)
MARGIN_TOP = 40.0  # en-tête de page
MARGIN_BOTTOM = 62.0  # pied de page (numéro, « Tournez la page S.V.P. »)
MIN_HEIGHT = 30.0  # une zone plus basse est ignorée
PADDING = 6.0  # marge au-dessus de l'ancre de début
END_PADDING = 16.0  # marge au-dessus de l'ancre de fin (cadres, filets)


@dataclass(frozen=True, slots=True)
class Extrait:
    """Définition d'un extrait (voir ``extraits.toml``)."""

    id: str
    session: int
    sujet: str
    debut: str
    fin: str | None = None
    apres: str | None = None


@dataclass(frozen=True, slots=True)
class Zone:
    """Zone rectangulaire d'une page."""

    page: int
    rect: pymupdf.Rect


class AncreIntrouvableError(LookupError):
    """Levée quand une ancre textuelle n'est pas trouvée dans le sujet."""


def _find(doc: pymupdf.Document, text: str, start: tuple[int, float]) -> tuple[int, float] | None:
    """Première occurrence de ``text`` après la position ``start`` (page, ordonnée)."""
    page0, y0 = start
    for pno in range(page0, doc.page_count):
        hits = sorted(doc[pno].search_for(text), key=lambda r: (r.y0, r.x0))
        for rect in hits:
            if pno > page0 or rect.y0 > y0 + 0.5:
                return pno, rect.y0
    return None


def locate(doc: pymupdf.Document, extrait: Extrait) -> list[Zone]:
    """Calcule les zones (éventuellement sur plusieurs pages) couvertes par un extrait."""
    position: tuple[int, float] = (0, -1.0)
    if extrait.apres:
        found = _find(doc, extrait.apres, position)
        if found is None:
            raise AncreIntrouvableError(f"{extrait.id} : ancre « {extrait.apres} » introuvable")
        position = (found[0], found[1] - 1)
    start = _find(doc, extrait.debut, position)
    if start is None:
        raise AncreIntrouvableError(f"{extrait.id} : ancre « {extrait.debut} » introuvable")
    end = _find(doc, extrait.fin, start) if extrait.fin else None
    if extrait.fin and end is None:
        raise AncreIntrouvableError(f"{extrait.id} : ancre de fin « {extrait.fin} » introuvable")
    last_page = end[0] if end else start[0]

    zones = []
    for pno in range(start[0], last_page + 1):
        page = doc[pno].rect
        top = start[1] - PADDING if pno == start[0] else MARGIN_TOP
        bottom = end[1] - END_PADDING if end and pno == end[0] else page.height - MARGIN_BOTTOM
        if bottom - top >= MIN_HEIGHT:
            zones.append(Zone(pno, pymupdf.Rect(MARGIN_X, top, page.width - MARGIN_X, bottom)))
    return zones


def is_blank(image: Image.Image, threshold: int = 40) -> bool:
    """Vrai si l'image ne contient (presque) que du blanc."""
    ink = ImageOps.invert(image.convert("L")).point(lambda v: 255 if v > threshold else 0)
    return ink.getbbox() is None


def render(doc: pymupdf.Document, zones: list[Zone], dpi: int = 110) -> Image.Image:
    """Rend les zones non vides et les empile verticalement en une seule image."""
    parts = []
    for zone in zones:
        pix = doc[zone.page].get_pixmap(dpi=dpi, clip=zone.rect)
        part = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        if not is_blank(part):
            parts.append(part)
    if not parts:
        raise ValueError("aucune zone non vide à rendre")
    width = max(p.width for p in parts)
    image = Image.new("RGB", (width, sum(p.height for p in parts)), "white")
    y = 0
    for part in parts:
        image.paste(part, (0, y))
        y += part.height
    return image

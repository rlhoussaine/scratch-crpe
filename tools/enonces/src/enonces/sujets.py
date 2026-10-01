"""Identification des sujets CRPE à partir du contenu des PDF."""

from __future__ import annotations

import re
import zipfile
from collections.abc import Iterator
from dataclasses import dataclass
from pathlib import Path

import pymupdf

_SESSION = re.compile(r"S\s*E\s*S\s*S\s*I\s*O\s*N\s*((?:\d\s*){4})")
_EST_MAT = re.compile(r"EST\s+MAT\s+(\d)")
_BAC3 = re.compile(r"BAC\s*\+\s*3")
_PRINT_CODE = re.compile(r"–\s*(\d{2})\s(\d{4})\s*–")


@dataclass(frozen=True, slots=True)
class Sujet:
    """Sujet identifié : session et libellé (identiques à ceux de l'application)."""

    session: int
    sujet: str


def identify(text_first_page: str, text_last_page: str) -> Sujet | None:
    """Identifie un sujet de mathématiques d'après le texte de sa première et de sa dernière page.

    Retourne ``None`` pour un document non reconnu (autre épreuve, scan sans texte).
    """
    session_match = _SESSION.search(text_first_page)
    if not session_match:
        return None
    session = int(re.sub(r"\s", "", session_match.group(1)))
    if est := _EST_MAT.search(text_first_page):
        return Sujet(session, f"EST MAT {est.group(1)}")
    if _BAC3.search(text_first_page) and (code := _PRINT_CODE.search(text_last_page)):
        return Sujet(session, f"BAC+3 · 1re épreuve ({code.group(1)}-{code.group(2)})")
    return None


def _normalize(text: str) -> str:
    # le code d'impression est composé en lettres espacées (« I M P R I M E R I E ... »)
    return re.sub(r"[ \t]+", " ", text)


def identify_document(doc: pymupdf.Document) -> Sujet | None:
    """Identifie un document PDF ouvert."""
    if doc.page_count == 0:
        return None
    first = doc[0].get_text()
    last = _normalize(" ".join(doc[i].get_text() for i in range(max(0, doc.page_count - 2), doc.page_count)))
    return identify(first, last)


def iter_documents(source: Path) -> Iterator[tuple[str, pymupdf.Document]]:
    """Parcourt les PDF d'un dossier ou d'une archive ZIP."""
    if source.is_dir():
        for path in sorted(source.rglob("*.pdf")):
            yield path.name, pymupdf.open(path)
    elif zipfile.is_zipfile(source):
        with zipfile.ZipFile(source) as archive:
            for name in sorted(archive.namelist()):
                if name.lower().endswith(".pdf"):
                    yield name, pymupdf.open(stream=archive.read(name), filetype="pdf")
    else:
        yield source.name, pymupdf.open(source)


def index_sujets(source: Path) -> dict[Sujet, pymupdf.Document]:
    """Associe chaque sujet reconnu à son document."""
    index: dict[Sujet, pymupdf.Document] = {}
    for _name, doc in iter_documents(source):
        sujet = identify_document(doc)
        if sujet is None:
            doc.close()
            continue
        index[sujet] = doc
    return index

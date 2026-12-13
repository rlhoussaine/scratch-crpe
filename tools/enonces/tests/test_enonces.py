from pathlib import Path

import pymupdf
import pytest
from PIL import Image

from enonces.cli import load_config
from enonces.extraction import (
    AncreIntrouvableError,
    Extrait,
    apply_masks,
    compact_blank_rows,
    is_blank,
    locate,
    render,
)
from enonces.sujets import Sujet, identify


def test_identify_est_mat():
    first = "EST MAT 3\nS E S S I O N 2 0 2 2\nCRPE"
    assert identify(first, "") == Sujet(2022, "EST MAT 3")


def test_identify_bac3_uses_print_code():
    first = "SESSION 2026\nCONCOURS DE RECRUTEMENT DE PROFESSEURS DES ECOLES (BAC + 3)"
    last = "I M P R I M E R I E N A T I O N A L E – 26 0915 – D’après documents fournis"
    assert identify(first, last) == Sujet(2026, "BAC+3 · 1re épreuve (26-0915)")


def test_identify_rejects_other_documents():
    assert identify("EST ART 2\nSESSION 2022\nArts", "") is None
    assert identify("", "") is None


@pytest.fixture
def sujet_pdf():
    doc = pymupdf.open()
    for lines in (
        [(80, "EXERCICE 1"), (300, "EXERCICE 2"), (400, "Voici un programme")],
        [(100, "suite de l'exercice 2"), (500, "EXERCICE 3")],
    ):
        page = doc.new_page(width=595, height=842)
        for y, text in lines:
            page.insert_text((72, y), text, fontsize=12)
    yield doc
    doc.close()


def test_locate_spans_pages_until_end_anchor(sujet_pdf):
    zones = locate(sujet_pdf, Extrait("x", 2026, "EST MAT 1", debut="EXERCICE 2", fin="EXERCICE 3"))
    assert [z.page for z in zones] == [0, 1]
    assert zones[0].rect.y0 < 300 < zones[0].rect.y1
    assert zones[1].rect.y1 < 500


def test_locate_after_anchor(sujet_pdf):
    zones = locate(sujet_pdf, Extrait("x", 2026, "EST MAT 1", apres="EXERCICE 2", debut="Voici"))
    assert zones[0].page == 0 and zones[0].rect.y0 > 300


def test_missing_anchor_is_an_error(sujet_pdf):
    with pytest.raises(AncreIntrouvableError):
        locate(sujet_pdf, Extrait("x", 2026, "EST MAT 1", debut="EXERCICE 9"))
    with pytest.raises(AncreIntrouvableError):
        locate(sujet_pdf, Extrait("x", 2026, "EST MAT 1", debut="EXERCICE 1", fin="EXERCICE 9"))


def test_render_skips_blank_zones(sujet_pdf):
    zones = locate(sujet_pdf, Extrait("x", 2026, "EST MAT 1", debut="EXERCICE 2", fin="EXERCICE 3"))
    image = render(sujet_pdf, zones, dpi=50)
    assert not is_blank(image)
    assert is_blank(Image.new("RGB", (10, 10), "white"))


def test_compact_blank_rows_shrinks_large_gaps_only():
    image = Image.new("RGB", (20, 300), "white")
    image.paste("black", (0, 0, 20, 10))
    image.paste("black", (0, 210, 20, 220))
    out = compact_blank_rows(image, max_gap=30)
    assert out.height == 10 + 30 + 10 + 30
    assert compact_blank_rows(Image.new("RGB", (5, 20), "black"), max_gap=3).height == 20


def test_apply_masks_erases_area():
    image = Image.new("RGB", (100, 100), "black")
    out = apply_masks(image, ((0.0, 0.0, 0.5, 1.0),))
    assert out.getpixel((10, 10)) == (255, 255, 255)
    assert out.getpixel((90, 50)) == (0, 0, 0)
    assert apply_masks(image, ()) is image


def test_config_masques_are_tuples():
    extraits = {e.id: e for e in load_config(Path(__file__).parents[1] / "extraits.toml")}
    assert extraits["2026-bac3-ex4"].masques
    assert all(len(m) == 4 for e in extraits.values() for m in e.masques)

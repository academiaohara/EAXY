"""Genera los dígitos manuscritos de la libreta. Requiere fonttools y brotli.

Desde la raíz del proyecto: python scripts/build-notebook-digits.py
Los contornos son originales. La cuadrícula tiene 70 unidades de altura,
con el origen arriba a la izquierda. Se aplica la inclinación al exportar.
"""

from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path


DIGITS = [
    # Cero oval, ligeramente más ancho por abajo.
    """M28 0 C41 0 46 13 44 31 C42 52 33 70 17 70
       C4 70 -1 58 1 40 C3 20 13 0 28 0 Z
       M27 9 C19 9 12 26 11 41 C9 55 12 61 17 61
       C26 61 32 46 34 31 C36 17 33 9 27 9 Z""",
    # Uno con entrada ascendente.
    """M2 17 Q10 12 21 2 C26 -2 31 0 30 7
       C28 25 27 45 27 64 C27 72 17 73 17 65
       Q16 44 19 17 Q12 23 6 25 C0 27 -3 20 2 17 Z""",
    # Dos con pie largo y remate ascendente.
    """M2 14 C9 5 18 0 28 0 C42 0 47 12 41 25
       C36 36 23 48 13 59 Q27 57 40 56 C46 55 47 64 41 65
       Q22 66 8 70 C0 72 -4 65 1 59
       C11 46 28 31 32 21 C38 7 26 4 9 20 C4 25 -2 19 2 14 Z""",
    # Tres abierto, con la curva inferior algo mayor.
    """M3 9 C14 1 33 -5 40 6 C46 15 38 26 28 33
       C41 35 46 46 39 56 C33 66 18 72 5 69
       C-3 67 -2 58 5 59 C15 62 26 58 30 52
       C36 44 29 39 15 40 C8 41 7 34 13 31
       C26 25 34 16 31 11 C29 7 19 10 8 17 C2 21 -3 13 3 9 Z""",
    # Cuatro abierto.
    """M17 3 C20 -3 28 0 26 6 L11 39 L30 37 L32 22
       C33 15 42 15 42 22 L41 36 L47 36 C53 36 53 44 47 45
       L40 46 L39 65 C38 72 29 72 29 65 L30 47 L5 49
       C0 50 -2 45 0 40 Z""",
    """M8 5 Q23 1 40 0 C47 0 48 9 41 10 Q28 10 15 13
       L11 29 C36 18 52 35 40 54 C33 66 17 73 5 69
       C-1 67 0 58 7 60 C16 62 26 57 31 50
       C40 36 27 30 8 40 C3 43 -1 40 0 35 L5 10 Q5 6 8 5 Z""",
    """M32 0 C39 -2 42 6 36 9 Q17 20 12 35
       C30 21 49 32 42 52 C38 64 27 72 14 69
       C0 66 -4 50 3 32 Q12 10 32 0 Z
       M10 47 C9 65 26 65 32 51 C38 36 23 35 10 47 Z""",
    """M4 4 Q22 0 44 0 C50 0 52 5 48 10
       Q27 40 20 66 C18 73 8 71 10 63 Q18 36 35 10
       Q18 11 5 14 C-2 15 -3 6 4 4 Z""",
    """M24 0 C46 -2 53 17 32 33 C54 47 44 68 23 70
       C1 72 -9 52 12 35 C-5 21 4 2 24 0 Z
       M23 9 C11 11 10 21 23 28 C37 18 36 7 23 9 Z
       M21 40 C4 52 10 63 22 61 C35 59 38 49 21 40 Z""",
    """M33 36 C16 50 -4 41 1 20 C5 6 17 -2 30 0
       C45 3 48 16 42 36 Q36 55 23 68 C18 73 10 68 15 62
       Q27 48 33 36 Z
       M35 23 C37 5 16 4 11 22 C7 37 22 36 35 23 Z""",
]


def build():
    builder = FontBuilder(1000, isTTF=True)
    glyphs = {".notdef": TTGlyphPen(None).glyph()}
    metrics = {".notdef": (500, 0)}
    cmap = {}
    for digit, outline in enumerate(DIGITS):
        name = f"digit{digit}"
        pen = TTGlyphPen(None)
        transform = (10, 0, -2.35, -10, 100, 700)
        parse_path(outline, TransformPen(Cu2QuPen(pen, 0.6), transform))
        glyph = pen.glyph()
        glyph.recalcBounds(None)
        glyphs[name] = glyph
        metrics[name] = (glyph.xMax + 27, glyph.xMin)
        cmap[ord("0") + digit] = name

        # En las notas de texto plano no hay un tspan que baje la cifra.
        # El carácter Unicode reutiliza el mismo dibujo, ya colocado.
        sub = f"sub{digit}"
        pen = TTGlyphPen(glyphs)
        pen.addComponent(name, (0.55, 0, 0, 0.55, 68, -160))
        glyphs[sub] = pen.glyph()
        metrics[sub] = (round(glyph.xMax * 0.55) + 115, round(glyph.xMin * 0.55) + 68)
        cmap[ord("₀") + digit] = sub

    builder.setupGlyphOrder(list(glyphs))
    builder.setupCharacterMap(cmap)
    builder.setupGlyf(glyphs)
    builder.setupHorizontalMetrics(metrics)
    builder.setupHorizontalHeader(ascent=800, descent=-200)
    builder.setupNameTable({
        "familyName": "Eaxy Indices", "styleName": "Regular",
        "fullName": "Eaxy Indices Regular", "psName": "EaxyIndices-Regular",
    })
    builder.setupOS2(sTypoAscender=800, sTypoDescender=-200, usWinAscent=800,
                     usWinDescent=200, sxHeight=400, sCapHeight=700)
    builder.setupPost()
    builder.font["head"].created = builder.font["head"].modified = 3800000000
    builder.font.recalcTimestamp = False
    builder.font.flavor = "woff2"
    builder.save(Path(__file__).resolve().parents[1] / "public/fonts/eaxy-indices.woff2")


if __name__ == "__main__":
    build()

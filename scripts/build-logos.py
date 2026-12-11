#!/usr/bin/env python3
"""Writes the Beskar7 logo SVGs in packages/design/src/assets/logos/ from the geometry below.

The mark is an isometric stack of three beskar plates: a top plate (a rhombus
with a channel cut from its lower-left edge up to a level ceiling) over two
chevron plates, the visible lower faces of the plates beneath. The geometry was
measured from the approved raster logo and idealised: one isometric angle, a
symmetric rhombus, equal gaps and plate thicknesses.

The wordmark is set in Archivo (wght 640, wdth 112) and converted to outlines,
so the SVGs need no font. Both cases are written until the maintainers pick
one: lower-case "beskar7" under the plain names and capital-B "Beskar7" under
the -capital names.

Needs fontTools and brotli (pip install fonttools brotli). Run from the repo root:
    python3 scripts/build-logos.py
"""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
TOKENS = json.loads((ROOT / "packages/design/tokens.json").read_text())
BRAND = {k: v["$value"] for k, v in TOKENS["color"]["brand"].items() if not k.startswith("$")}
STEEL = {k: v["$value"] for k, v in TOKENS["color"]["steel"].items() if not k.startswith("$")}

# Geometry, in the 0..200 x 0..200 box of the mark.
CX = 100.0          # centre line
TOP = 6.0           # apex of the top plate
HALF_W = 88.0       # half the width of the plates
HALF_H = 54.0       # half the height of the top rhombus (HALF_W / 1.63: the isometric slope)
GAP = 11.0          # vertical gap between plates
THICK = 26.0        # vertical thickness of a chevron plate
NOTCH_S = (0.30, 0.70)  # the channel, as fractions along the upper-left edge
NOTCH_TOP = 0.86        # the channel's level ceiling, as s + t in rhombus coordinates
R_SIDE, R_APEX, R_SMALL = 14.0, 9.0, 3.0  # corner rounding: cut length along each edge

A = (CX, TOP)                         # apex
B = (CX + HALF_W, TOP + HALF_H)       # right corner
D = (CX, TOP + 2 * HALF_H)            # bottom vertex
H = (CX - HALF_W, TOP + HALF_H)       # left corner


def rh(s, t):
    """A point in rhombus coordinates: s along A->B, t along A->H."""
    return (A[0] + s * (B[0] - A[0]) + t * (H[0] - A[0]), A[1] + s * (B[1] - A[1]) + t * (H[1] - A[1]))


def rounded(points, radii):
    """A closed path through points, each corner cut by its radius and joined with a quadratic curve."""
    n = len(points)
    out = []
    for i, p in enumerate(points):
        r = radii[i]
        prev, nxt = points[i - 1], points[(i + 1) % n]

        def toward(q, dist):
            dx, dy = q[0] - p[0], q[1] - p[1]
            length = (dx * dx + dy * dy) ** 0.5
            dist = min(dist, length / 2.5)
            return (p[0] + dx / length * dist, p[1] + dy / length * dist)

        if r <= 0:
            out.append(("L", p))
            continue
        a, b = toward(prev, r), toward(nxt, r)
        out.append(("L", a))
        out.append(("Q", p, b))
    f = lambda q: f"{q[0]:.2f} {q[1]:.2f}"
    d = []
    for i, seg in enumerate(out):
        if i == 0:
            d.append(f"M{f(seg[1])}")
        elif seg[0] == "L":
            d.append(f"L{f(seg[1])}")
        else:
            d.append(f"Q{f(seg[1])} {f(seg[2])}")
    return "".join(d) + "Z"


def top_plate():
    s1, s2 = NOTCH_S
    pts = [
        A, B, D,                      # apex, right corner, bottom vertex
        rh(s2, 1.0),                  # channel mouth, right side
        rh(s2, NOTCH_TOP - s2),       # channel ceiling, right
        rh(s1, NOTCH_TOP - s1),       # channel ceiling, left
        rh(s1, 1.0),                  # channel mouth, left side
        H,                            # left corner
    ]
    radii = [R_APEX, R_SIDE, R_APEX, R_SMALL, R_SMALL, R_SMALL, R_SMALL, R_SIDE]
    return rounded(pts, radii)


def chevron(offset):
    up, lo = offset, offset + THICK
    pts = [
        (H[0], H[1] + up), (D[0], D[1] + up), (B[0], B[1] + up),   # upper edge, left to right
        (B[0], B[1] + lo), (D[0], D[1] + lo), (H[0], H[1] + lo),   # lower edge, right to left
    ]
    radii = [R_SMALL * 1.6, 0, R_SMALL * 1.6, R_SMALL * 1.6, R_APEX, R_SMALL * 1.6]
    return rounded(pts, radii)


# The plates span x 12..188 and y 6..188; the box adds a little room for the corner rounding.
MARK_BOX = (10, 4, 180, 186)
BX, BY, BW, BH = MARK_BOX
PLATES = [top_plate(), chevron(GAP), chevron(2 * GAP + THICK)]


def wordmark(text):
    from fontTools.ttLib import TTFont
    from fontTools.varLib import instancer
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    from fontTools.pens.boundsPen import BoundsPen

    font = TTFont(ROOT / "packages/design/src/assets/fonts/Archivo-latin.woff2")
    font = instancer.instantiateVariableFont(font, {"wght": 640, "wdth": 112})
    cmap, glyphs = font.getBestCmap(), font.getGlyphSet()
    upm = font["head"].unitsPerEm
    tracking = -0.01 * upm
    x, parts = 0.0, []
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs)
        # Flip y: font units grow upward, SVG units grow downward.
        glyphs[name].draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
        parts.append(pen.getCommands())
        x += glyphs[name].width + tracking
    bounds = BoundsPen(glyphs)
    for ch in set(text):
        glyphs[cmap[ord(ch)]].draw(bounds)
    cap = font["OS/2"].sCapHeight
    return " ".join(parts), x - tracking, cap, bounds.bounds


def svg(view, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}" role="img" aria-label="{title}">'
            f"<title>{title}</title>{body}</svg>\n")


def mark_body(fills, dx=0.0, dy=0.0, scale=1.0):
    tr = f' transform="translate({dx:.2f} {dy:.2f}) scale({scale:.4f})"' if (dx or dy or scale != 1) else ""
    paths = "".join(f'<path fill="{c}" d="{d}"/>' for c, d in zip(fills, PLATES))
    return f"<g{tr}>{paths}</g>"


# Colourways. "dark" art sits on a dark ground, "light" art on a light ground.
WAYS = {
    "color-dark": {"plates": [BRAND["plate-1"], BRAND["plate-2"], BRAND["plate-3"]], "text": BRAND["plate-1"]},
    "color-light": {"plates": [BRAND["void"], STEEL["600"], BRAND["plate-3"]], "text": BRAND["void"]},
    "white": {"plates": ["#FFFFFF", "#FFFFFF", "#FFFFFF"], "text": "#FFFFFF"},
    "black": {"plates": [BRAND["void"]] * 3, "text": BRAND["void"]},
}


def lockups(out, suffix, words, advance, cap, bounds):
    _, ymin, _, ymax = bounds
    for way, c in WAYS.items():
        fills = c["plates"]
        # Horizontal lockup: the mark 1.75 times the height of the wordmark.
        text_h = ymax - ymin
        mark_h = float(BH)
        scale = (text_h * 1.75) / mark_h
        mark_w = BW * scale
        gap = text_h * 0.55
        total_w = mark_w + gap + advance
        total_h = mark_h * scale
        ty = (total_h - text_h) / 2 + ymax  # top of the wordmark centred on the mark; glyphs are drawn with the baseline at 0
        body = mark_body(fills, dx=-BX * scale, dy=-BY * scale, scale=scale)
        body += f'<path fill="{c["text"]}" transform="translate({mark_w + gap:.1f} {ty:.1f})" d="{words}"/>'
        (out / f"beskar7-horizontal{suffix}-{way}.svg").write_text(
            svg(f"0 0 {total_w:.0f} {total_h:.0f}", body, "Beskar7"))
        # Stacked lockup: mark above the wordmark.
        s_scale = advance * 0.62 / BW
        s_mark_w, s_mark_h = BW * s_scale, BH * s_scale
        s_gap = text_h * 0.6
        s_total_h = s_mark_h + s_gap + text_h
        body = mark_body(fills, dx=(advance - s_mark_w) / 2 - BX * s_scale, dy=-BY * s_scale, scale=s_scale)
        body += f'<path fill="{c["text"]}" transform="translate(0 {s_mark_h + s_gap + ymax:.1f})" d="{words}"/>'
        (out / f"beskar7-stacked{suffix}-{way}.svg").write_text(
            svg(f"0 0 {advance:.0f} {s_total_h:.0f}", body, "Beskar7"))


WORDMARKS = {"": "beskar7", "-capital": "Beskar7"}


def main():
    out = ROOT / "packages/design/src/assets/logos"
    out.mkdir(parents=True, exist_ok=True)
    for way, c in WAYS.items():
        # The mark alone: the box is the plates' extent plus the corner rounding.
        (out / f"beskar7-mark-{way}.svg").write_text(
            svg(f"{BX} {BY} {BW} {BH}", mark_body(c["plates"]), "Beskar7"))
    # Two wordmarks until the maintainers pick one: lower-case "beskar7" (the
    # default file names) and capital-B "Beskar7" (the -capital files).
    for suffix, text in WORDMARKS.items():
        lockups(out, suffix, *wordmark(text))
    print(f"wrote {len(list(out.glob('*.svg')))} logos to packages/design/src/assets/logos/")


if __name__ == "__main__":
    main()

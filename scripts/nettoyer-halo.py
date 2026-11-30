"""Enlève le halo blanc laissé par un détourage automatique.

Le matte a gardé, autour des feuilles, une frange blanche opaque (alpha 255 sur
des pixels blancs) : impossible de la retirer par l'alpha, il faut passer par la
couleur. Une feuille est verte — son canal le plus faible reste bas — alors qu'un
halo blanc a ses trois canaux hauts.

Règle : au-dessus de BLANC_PUR sur le canal le plus faible, le pixel disparaît ;
entre BLANC_SALE et BLANC_PUR, l'alpha descend en rampe (garde l'antialiasing du
bord). Ensuite un très léger flou sur l'alpha adoucit la nouvelle découpe.
"""
from PIL import Image, ImageFilter
import sys

BLANC_SALE, BLANC_PUR = 186, 216


def nettoyer(src, dsts):
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    px = im.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            clair = min(r, g, b)
            if clair >= BLANC_PUR:
                px[x, y] = (r, g, b, 0)
            elif clair > BLANC_SALE:
                k = (BLANC_PUR - clair) / (BLANC_PUR - BLANC_SALE)
                px[x, y] = (r, g, b, int(a * k))
    alpha = im.getchannel("A").filter(ImageFilter.GaussianBlur(0.6))
    im.putalpha(alpha)
    for dst, largeur in dsts:
        out = im if largeur == w else im.resize((largeur, round(h * largeur / w)), Image.LANCZOS)
        out.save(dst, "WEBP", quality=92, method=6)
        print(f"{dst}  {out.size[0]}x{out.size[1]}")


if __name__ == "__main__":
    src, *reste = sys.argv[1:]
    paires = []
    for arg in reste:
        nom, _, largeur = arg.partition(":")
        paires.append((nom, int(largeur)))
    nettoyer(src, paires)

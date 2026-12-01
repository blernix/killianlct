"""Fabrique le tracé SVG de l'archipel guadeloupéen à partir du contour réel
(GADM 4.1, niveau pays — toutes les îles, y compris Marie-Galante, Les Saintes,
La Désirade et Petite-Terre).

Sortie : un module JS avec les tracés, prêts pour un composant React.
"""
import json, math

SRC = "/tmp/gadm41_GLP_0.json"
OUT = "/opt/data/projets/killianlct-refonte/src/content/guadeloupe-paths.js"

# Projection : longitude corrigée par le cosinus de la latitude moyenne, puis
# latitude inversée (l'axe SVG descend). On garde les proportions réelles.
LAT0 = 16.18
KX = math.cos(math.radians(LAT0))


def rdp(points, eps):
    """Douglas-Peucker : garde la forme, jette les points inutiles."""
    if len(points) < 3:
        return points
    premiere, derniere = points[0], points[-1]
    dx, dy = derniere[0] - premiere[0], derniere[1] - premiere[1]
    norme = math.hypot(dx, dy)
    dmax, index = 0.0, 0
    for i in range(1, len(points) - 1):
        if norme == 0:
            d = math.hypot(points[i][0] - premiere[0], points[i][1] - premiere[1])
        else:
            d = abs(dy * points[i][0] - dx * points[i][1] + derniere[0] * premiere[1] - derniere[1] * premiere[0]) / norme
        if d > dmax:
            dmax, index = d, i
    if dmax > eps:
        return rdp(points[:index + 1], eps)[:-1] + rdp(points[index:], eps)
    return [premiere, derniere]


def main():
    d = json.load(open(SRC))
    g = d["features"][0]["geometry"]
    polys = g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]

    # On garde les six îles de l'archipel : les îlets de moins de 2 km de large
    # ne se lisent pas à cette échelle et deviennent des taches.
    iles = []
    for p in polys:
        ring = [(c[0] * KX, -c[1]) for c in p[0]]
        xs = [c[0] for c in ring]
        ys = [c[1] for c in ring]
        largeur = max(xs) - min(xs)
        if largeur < 0.02:
            continue
        iles.append(ring)

    iles.sort(key=lambda r: -(max(c[0] for c in r) - min(c[0] for c in r)))

    allx = [c[0] for r in iles for c in r]
    ally = [c[1] for r in iles for c in r]
    minx, maxx = min(allx), max(allx)
    miny, maxy = min(ally), max(ally)
    ech = 1000 / max(maxx - minx, maxy - miny)
    offx = -minx * ech
    offy = -miny * ech
    largeur = (maxx - minx) * ech
    hauteur = (maxy - miny) * ech

    def chemin(ring, eps):
        pts = rdp(ring, eps)
        return "M" + "L".join(
            f"{c[0] * ech + offx:.1f},{c[1] * ech + offy:.1f}" for c in pts
        ) + "Z"

    sorties = [chemin(r, 0.0009) for r in iles]
    print(f"{len(sorties)} îles | dessin {largeur:.0f}×{hauteur:.0f} | "
          f"{sum(len(s) for s in sorties)} caractères")

    js = (
        "// Généré par scripts/carte-guadeloupe.py — ne pas éditer à la main.\n"
        "// Contour : GADM 4.1 (gadm41_GLP_0), simplification Douglas-Peucker.\n"
        "// viewBox 0 0 " + f"{largeur:.0f} {hauteur:.0f}" + "\n"
        "export const ILES = [\n"
        + "".join(f'  "{c}",\n' for c in sorties)
        + "];\n"
        f"export const CARTE = {{ largeur: {largeur:.0f}, hauteur: {hauteur:.0f} }};\n"
    )
    open(OUT, "w").write(js)
    print("écrit :", OUT)


if __name__ == "__main__":
    main()

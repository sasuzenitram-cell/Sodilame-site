# ---------------------------------------------------------------------------
# Intègre les photos d'un fournisseur (Atosa, groupe Furnotel, Angelo Po,
# Bartscher…) relevées dans Chrome sur le site du fabricant.
#
#   python3 outils/visuels-fournisseur.py <cle> <json> [<json> …]
#
# Chaque JSON : { cleFiche: { src, jpg (base64), gris? } }, le dernier l'emporte.
# Écrit :
#   — static/assets/produits/<cle>/<cleFiche>.jpg : recadrée sur le produit,
#     carrée 800 x 800, fond blanc, sans métadonnées (ni EXIF ni GPS) ;
#   — data/<cle>-visuels.mjs : la photo de chaque fiche.
# `gris: true` : fond gris uni remplacé par du blanc depuis les bords.
#
# Python 3 et Pillow. Ne fait pas partie du build.
# ⚠️  DROITS : reprise des visuels des fabricants décidée par la direction
#     (30/10/2026, toutes marques), sous sa responsabilité.
# ---------------------------------------------------------------------------
import base64
import io
import json
import re
import sys
from datetime import date
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw

if len(sys.argv) < 3:
    sys.exit('Usage : python3 outils/visuels-fournisseur.py <cle> <json> [<json> …]')

cle_marque = sys.argv[1]
racine = Path(__file__).resolve().parent.parent
d_img = racine / f'static/assets/produits/{cle_marque}'
d_img.mkdir(parents=True, exist_ok=True)
COTE, MARGE, BLANC = 800, 0.06, (255, 255, 255)


def en_rgb(im):
    if im.mode == 'CMYK':
        a = im.convert('RGB')
        b = Image.eval(im, lambda v: 255 - v).convert('RGB')
        coins = lambda x: sum(sum(x.getpixel(c)) for c in [(2, 2), (x.width - 3, 2), (2, x.height - 3), (x.width - 3, x.height - 3)])
        return a if coins(a) >= coins(b) else b
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        fond = Image.new('RGBA', im.size, (255, 255, 255, 255))
        return Image.alpha_composite(fond, im).convert('RGB')
    return im.convert('RGB')


def blanchir(im):
    im = im.copy()
    w, h = im.size
    for x in range(0, w, max(1, w // 40)):
        for y in (0, h - 1):
            if im.getpixel((x, y)) != BLANC:
                ImageDraw.floodfill(im, (x, y), BLANC, thresh=18)
    for y in range(0, h, max(1, h // 40)):
        for x in (0, w - 1):
            if im.getpixel((x, y)) != BLANC:
                ImageDraw.floodfill(im, (x, y), BLANC, thresh=18)
    return im


def recadrer(octets, gris=False):
    im = Image.open(io.BytesIO(octets))
    im.seek(0)
    im = en_rgb(im)
    im.thumbnail((1600, 1600), Image.LANCZOS)
    if gris:
        im = blanchir(im)
    diff = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 14 else 0)
    im = im.crop(diff.getbbox() or (0, 0, im.width, im.height))
    utile = round(COTE * (1 - 2 * MARGE))
    k = utile / max(im.width, im.height)
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    toile = Image.new('RGB', (COTE, COTE), 'white')
    toile.paste(im, ((COTE - im.width) // 2, (COTE - im.height) // 2))
    sortie = io.BytesIO()
    toile.save(sortie, 'JPEG', quality=82, optimize=True, progressive=True)  # aucune métadonnée
    return sortie.getvalue()


sources = {}
for f in sys.argv[2:]:
    sources.update(json.loads(Path(f).read_text()))

photos = {}
for cle, v in sorted(sources.items()):
    if not re.fullmatch(r'[a-z0-9]+', cle) or not v.get('jpg'):
        continue
    (d_img / f'{cle}.jpg').write_bytes(recadrer(base64.b64decode(v['jpg']), v.get('gris', False)))
    photos[cle] = f'{cle_marque}/{cle}'

(racine / f'data/{cle_marque}-visuels.mjs').write_text(
    f"""// FICHIER GÉNÉRÉ par outils/visuels-fournisseur.py — ne pas modifier à la main.
// Photos du site du fabricant, reprises le {date.today().isoformat()} sur décision de la
// direction. Fichiers : static/assets/produits/{cle_marque}/.
export const photos = {json.dumps(photos, indent=2, ensure_ascii=False, sort_keys=True)};
"""
)
print(f'{len(photos)} photos')

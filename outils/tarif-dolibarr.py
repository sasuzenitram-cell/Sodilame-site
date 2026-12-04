# ---------------------------------------------------------------------------
# Génère data/<cle>-tarif.mjs à partir des exports Dolibarr d'un fournisseur
# (fichiers « 1_Import_Produits_… creation » et « 2_… mise_a_jour »).
#
#   python3 outils/tarif-dolibarr.py <cle> <csv> [<csv> …]
#   ex. python3 outils/tarif-dolibarr.py atosa 1_Import_Produits_ATOSA_2026_creation.csv
#
# Ne retient que les références utilisées par data/<cle>.mjs (relevées dans
# les appels v('<réf>', …) du fichier), et pour chacune : le prix public HT et
# le lien de la fiche technique (colonne URL), s'il y en a un.
#
# ⚠️  CONFIDENTIEL : ces CSV contiennent aussi le PRIX DE REVIENT SODILAME
#     (p.cost_price) et une note privée (p.note, qui rappelle la remise). Ces
#     deux colonnes ne sont JAMAIS lues ici. Les CSV ne doivent pas être
#     ajoutés au dépôt. Le script s'arrête si une référence est introuvable.
#
# Python 3, sans dépendance. Ne fait pas partie du build.
# ---------------------------------------------------------------------------
import csv
import json
import re
import sys
from datetime import date
from pathlib import Path

if len(sys.argv) < 3:
    sys.exit('Usage : python3 outils/tarif-dolibarr.py <cle> <csv> [<csv> …]')

cle, fichiers = sys.argv[1], sys.argv[2:]
racine = Path(__file__).resolve().parent.parent
source = racine / f'data/{cle}.mjs'
refs = sorted(set(re.findall(r"\bv\('([^']+)'", source.read_text())))
if not refs:
    sys.exit(f'Aucune référence v(…) dans {source}')

COL_REF, COL_PRIX = 'Réf.* (p.ref)', 'Prix de vente HT (p.price)'
csv.field_size_limit(10**9)
lu = {}
for f in fichiers:
    with open(f, encoding='utf-8-sig') as fh:
        r = csv.DictReader(fh, delimiter=';')
        col_url = next((c for c in r.fieldnames if c.startswith('URL ')), None)
        for x in r:
            ref = (x.get(COL_REF) or '').strip()
            if ref not in refs:
                continue
            d = lu.setdefault(ref, {})
            prix = (x.get(COL_PRIX) or '').strip().replace(',', '.')
            if prix:
                n = round(float(prix), 2)
                d['prix'] = int(n) if n == int(n) else n
            url = (x.get(col_url) or '').strip() if col_url else ''
            if url.startswith('https://'):
                d['fiche'] = url

manquantes = [r for r in refs if not lu.get(r, {}).get('prix')]
if manquantes:
    sys.exit(f'⚠️  Prix introuvable pour : {", ".join(manquantes)}')

nom = re.sub(r'-(\w)', lambda m: m.group(1).upper(), cle)
(racine / f'data/{cle}-tarif.mjs').write_text(
    f"""// ---------------------------------------------------------------------------
// FICHIER GÉNÉRÉ — ne pas modifier à la main.
//   python3 outils/tarif-dolibarr.py {cle} <exports Dolibarr…>
// Source : {' + '.join(Path(f).name for f in fichiers)}, lu le {date.today().isoformat()}.
// Prix = prix public HT du fournisseur ; fiche = lien de sa fiche technique.
// Aucun prix d'achat ici.
// ---------------------------------------------------------------------------
export const tarif = {json.dumps({r: lu[r] for r in refs}, indent=2, ensure_ascii=False)};
"""
)
print(f'{len(refs)} références, prix lus dans {len(fichiers)} fichier(s)')

// ---------------------------------------------------------------------------
// Fiches produit illustrées (data/fiches-illustrees.mjs).
//
// Ce qui casserait sans se voir : un prix recopié qui ne suit plus le tarif,
// une version dont les cotes sont celles d'une autre, un bouton panier sans
// forfait, ou une mention que Mathieu ne veut pas en ligne (déplacement, coût
// annuel, prix d'achat).
// ---------------------------------------------------------------------------
import { readFileSync, existsSync } from 'node:fs';
import { produitsPublics, forfaitDe, urlProduit } from '../data/produits.mjs';
import { fichesIllustrees, DELAIS, TARIFS_EXEMPLE } from '../data/fiches-illustrees.mjs';
import { coutCycle, margePorte, verdictPorte } from '../src/fiche-illustree.mjs';

let ok = 0;
let ko = 0;
const verifier = (nom, cond, detail = '') => {
  if (cond) { ok++; console.log(`  ✓ ${nom}`); }
  else { ko++; console.log(`  ✗ ${nom}${detail ? ' — ' + detail : ''}`); }
};
const plat = (s) => s.replace(/[\u00a0\u202f]/g, ' ');
const euros = (n) => {
  const [e, d] = n.toFixed(2).split('.');
  return `${e.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')},${d} €`;
};

console.log('\n═══ Calculs ═══');
verifier('coût d’un cycle PWM 912 en eau froide : 0,70 €', coutCycle(74.4, 1.68, 4.5, 0.22).toFixed(2) === '0.70');
verifier('coût d’un cycle PWM 912 en eau chaude : 0,48 €', coutCycle(70.8, 0.72, 4.5, 0.22).toFixed(2) === '0.48');
verifier('la machine passe par son plus petit côté', margePorte(900, 924, 835) === 65);
verifier('verdict de porte : 100 passe, 99 et 0 justes, −1 trop étroit',
  [100, 99, 0, -1].map(verdictPorte).join() === 'ok,juste,juste,non');

for (const [ref, d] of Object.entries(fichesIllustrees)) {
  console.log(`\n═══ ${ref} ═══`);
  const p = produitsPublics.find((x) => x.ref === ref);
  verifier('le produit est au catalogue', !!p);
  if (!p) continue;
  const html = readFileSync(`public${urlProduit(p)}/index.html`, 'utf8');
  const texte = plat(html);
  const n = p.conditionnements.length;

  verifier('la fiche utilise le modèle illustré, un seul titre h1', html.includes('class="fx"') && (html.match(/<h1[ >]/g) || []).length === 1);
  verifier('une ligne de prix par version', (html.match(/data-fx-ver="/g) || []).length === n);
  verifier('chaque version affiche son prix HT et TTC du catalogue',
    p.conditionnements.every((c) => texte.includes(`${euros(c.prix)} HT`) && texte.includes(`${euros(c.prix * 1.2)} TTC`)));
  verifier('un bouton de version par conditionnement', n === 1 ? !html.includes('data-fx-pill=') : d.versions?.length === n);
  verifier('les libellés pompe et vanne suivent le catalogue',
    !d.versions || p.conditionnements.every((c, i) =>
      (!/pompe de vidange/.test(c.label) || /pompe/i.test(d.versions[i])) &&
      (!/clapet/.test(c.label) || /vanne/i.test(d.versions[i])) &&
      (!/inox/.test(c.label) || /inox/.test(d.versions[i])) &&
      (!/pesée/.test(c.label) || /pesée/.test(d.versions[i])) &&
      (!/échantillonnage/.test(c.label) || /prélèvement/.test(d.versions[i]))));
  verifier('des cotes pour chaque version, emballage plus grand que la machine',
    d.cotes.length === n && d.cotes.every((c) => c.emb.l > c.l && c.emb.p > c.p && c.emb.h > c.h));
  const f = forfaitDe(p);
  verifier('le forfait de pose suit la machine au panier',
    html.includes(`data-forfait-de="${f.ref}"`) && (html.match(new RegExp(`data-forfait-ref="${f.ref}"`, 'g')) || []).length === n);
  verifier('le bouton de devis préremplit le contact', (html.match(/\/contact\?sujet=materiel&amp;produit=/g) || []).length === n);
  verifier('aucun repère de texte oublié', !/\{(prix|lien|ecart|delai)/.test(html) && !/undefined|NaN/.test(html.split('class="fx"')[1].split('<script>window.FICHE_ILLUSTREE')[0]));
  verifier('garantie 2 ans et délai affichés', texte.includes('Garantie SODILAME 2 ans') && html.includes(DELAIS[p.marque]));
  const fiche = html.split('class="fx"')[1].split('<script>window.FICHE_ILLUSTREE')[0];
  verifier('rien sur la prise en charge du déplacement', !/d[ée]placement/i.test(fiche));
  verifier('aucun coût annuel', !/par an\b|sur un an|jours par an/i.test(fiche));
  verifier('aucune donnée d’achat ni nom de grossiste', !/prix d.achat|remise|marge commerciale|co[uû]t d.achat|expert blanchisserie/i.test(html));
  verifier('aucune équivalence en chambres d’hôtel', !/\d+\s*chambres/i.test(texte));
  const images = [...fiche.matchAll(/(?:src|data-fx-photo)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  verifier('toutes les images existent', images.length > 4 && images.every((i) => existsSync('public' + i)), images.filter((i) => !existsSync('public' + i)).join());
  verifier('chaque image de la page a un texte ou est décorative', [...fiche.matchAll(/<img [^>]+>/g)].every((m) => /alt="/.test(m[0])));
  verifier('la vue 3D est proposée quand Miele la fournit', !p.vue3d || (html.includes('vue3d-btn') && html.includes(p.vue3d.glb)));
  verifier('la vidéo ne se charge qu’au clic', !/<iframe/.test(html));
  verifier('le coût de départ correspond au calcul',
    texte.includes(`id="fx-cout">${coutCycle(d.cycles[0][1], d.cycles[0][2], TARIFS_EXEMPLE.eau, TARIFS_EXEMPLE.kwh).toFixed(2).replace('.', ',')} €`));
}

console.log('\n═══ Ensemble ═══');
const resumes = Object.values(fichesIllustrees).flatMap((d) => d.cartes.map((c) => c.texte));
verifier('les textes des cartes ne se répètent pas d’une fiche à l’autre', new Set(resumes).size === resumes.length);
const autre = produitsPublics.find((x) => x.type === 'machine' && !fichesIllustrees[x.ref]);
verifier('les autres machines gardent la fiche classique', !readFileSync(`public${urlProduit(autre)}/index.html`, 'utf8').includes('class="fx"'));
verifier('le formulaire de contact lit le produit demandé', readFileSync('static/assets/form.js', 'utf8').includes("p.get('produit')"));

console.log(`\n${ok} tests passés, ${ko} en échec\n`);
process.exit(ko ? 1 : 0);

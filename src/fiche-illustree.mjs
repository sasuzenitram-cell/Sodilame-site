// ---------------------------------------------------------------------------
// FICHE PRODUIT ILLUSTRÉE — un seul modèle, rempli par data/fiches-illustrees.mjs
//
// L'ordre des blocs est celui du brief du 31/12/2026 et ne change pas. Chaque
// bloc ne s'affiche que si ses données existent.
//
// Ce que le modèle garde de la fiche classique, parce que panier.js et la
// commande en dépendent :
//   — [data-fiche-ref], .achat et .retrait-vente (retrait de la vente) ;
//   — une .cond-row par version, avec son .prix et son bouton .ajout ;
//   — la ligne [data-forfait-de] du forfait.
// Classes propres au modèle : préfixe fx-.
// ---------------------------------------------------------------------------
import { esc, svg } from './layout.mjs';
import { GARANTIE, DELAIS, TARIFS_EXEMPLE } from '../data/fiches-illustrees.mjs';

const nf = (n, d = 0) => n.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

/** « 46 % », « 100 g » : l'unité ne part jamais seule à la ligne. */
const insecables = (x) =>
  typeof x === 'string'
    ? x.replace(/(\d) (?=(?:%|g|kg|cm|mm|m³\/h|L|kWh|kW|min|minutes|A|V|N|tr\/min|\d{3})(?![\wà-ÿ]))/g, '$1\u00a0')
        .replace(/ ([:;?!»])/g, '\u00a0$1')
    : Array.isArray(x)
      ? x.map(insecables)
      : x && typeof x === 'object'
        ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, insecables(v)]))
        : x;

/** Coût d'un cycle : litres / 1 000 × prix du m³ + kWh × prix du kWh. */
export const coutCycle = (litres, kwh, prixEau, prixKwh) => (litres / 1000) * prixEau + kwh * prixKwh;

/** Taille d'un four ou d'une sauteuse pour n couverts par jour. */
export const verdictCouverts = (cv, ref, n) => {
  const [, a, b] = cv.gamme.find(([r]) => r === ref);
  return {
    titre: n < a ? 'Trop grand' : n > b ? 'Trop petit' : 'C’est la bonne taille',
    aucun: !cv.gamme.some(([, x, y]) => n >= x && n <= y),
  };
};

/** Passage de porte : largeur de la porte moins le plus petit côté au sol. */
export const margePorte = (porte, l, p) => porte - Math.min(l, p);
export const verdictPorte = (marge) => (marge >= 100 ? 'ok' : marge >= 0 ? 'juste' : 'non');

/**
 * @param p  produit du catalogue
 * @param d  son entrée de data/fiches-illustrees.mjs
 * @param o  briques de build.mjs (prix, bouton panier, liens, blocs communs)
 */
export function ficheIllustree(p, donneesFiche, o) {
  const d = insecables(donneesFiche);
  const delai = DELAIS[p.marque];
  // Accord : « elle » par défaut (la machine), « il » pour un four ou un séchoir.
  const m = d.genre === 'm';
  const il = m ? 'il' : 'elle';
  const e = m ? '' : 'e';
  const source = p.creditVisuel || p.marque;
  const versions = p.conditionnements;
  const prod = (ref) => {
    const x = o.produit(ref);
    if (!x) throw new Error(`fiche illustrée ${p.ref} : référence inconnue « ${ref} »`);
    return x;
  };
  // Prix, délais et liens des textes : lus dans le catalogue, jamais recopiés.
  const texte = (t) =>
    esc(t)
      .replace(/\{prix:([^}]+)\}/g, (_, r) => `${o.euros(prod(r).conditionnements[0].prix)}\u00a0HT`)
      .replace(/\{ecart(?::(\d)-(\d))?\}/g, (_, a, b) => `${o.euros(versions[a ?? 1].prix - versions[b ?? 0].prix)}\u00a0HT`)
      .replace(/\{delai\}/g, () => {
        if (!delai) throw new Error(`fiche illustrée ${p.ref} : pas de délai pour ${p.marque}`);
        return delai;
      })
      .replace(/\{lien:([^}]+)\}/g, (_, r) => `<a href="${o.urlProduit(prod(r))}">${esc(r)}</a>`);
  const bloc = (titre, sous, contenu, id = '') => `
  <section class="fx-b"${id ? ` id="${id}"` : ''}><div class="fx-w">
    <h2>${esc(titre)}</h2>
    ${sous ? `<p class="fx-sous">${esc(sous)}</p>` : ''}
    ${contenu}
  </div></section>`;

  // 1 — Photos
  const photos = [
    { src: `/assets/produits/${p.photo}.jpg`, alt: `${d.titre}, vue d’ensemble`, produit: true },
    ...(d.galerie || []),
  ];
  const cadre = `<div class="vign fx-photo"><img id="fx-grande" src="${photos[0].src}" width="800" height="800" alt="${esc(photos[0].alt)}" fetchpriority="high"></div>`;
  const galerie = `${p.vue3d ? o.vue3d(cadre) : cadre}
      ${
        photos.length > 1
          ? `<div class="fx-vign" role="group" aria-label="Autres vues">${photos
              .map(
                (f, i) =>
                  `<button type="button" data-fx-photo="${f.src}" data-alt="${esc(f.alt)}"${f.produit ? '' : ' data-detail="1"'} aria-pressed="${!i}" aria-label="${esc(f.alt)}"><img src="${f.src}" width="86" height="86" alt="" loading="lazy" decoding="async"></button>`
              )
              .join('')}</div>`
          : ''
      }
      <p class="fx-legende">${p.creditVisuel ? `Visuels${p.vue3d ? ' et modèle 3D' : ''} © ${esc(p.creditVisuel)}. ` : ''}${esc(d.noteGalerie || '')}</p>`;

  // 2 et 3 — Titre, chiffres clés, version et prix
  const nomDevis = (k) => `${p.marque} ${p.ref}${d.versions?.[k] ? ` (${d.versions[k]})` : ''}`;
  const lignes = versions
    .map(
      (cd, k) => `<div class="cond-row fx-ver${k ? ' fx-off' : ''}" data-fx-ver="${k}">
            <span class="fx-ref">Réf. ${esc(cd.refMiele || cd.label)}</span>
            ${o.prixTexte(cd)}
            <span class="fx-ttc">${typeof cd.prix === 'number' ? `${o.euros(cd.prix * 1.2)} TTC` : ''}</span>
            <div class="fx-btns">
              <a class="btn btn-primary" href="/contact?sujet=materiel&amp;produit=${encodeURIComponent(nomDevis(k))}">Demander un devis</a>
              ${o.boutonAjout(p, cd, k)}
            </div>
          </div>`
    )
    .join('\n          ');
  const forfait = o.forfait;
  const achat = `<div class="achat fx-achat">
          ${
            versions.length > 1
              ? `<div class="fx-pills" role="group" aria-label="Version">${versions
                  .map((cd, k) => `<button type="button" data-fx-pill="${k}" aria-pressed="${!k}">${esc(d.versions?.[k] || cd.label)}</button>`)
                  .join('')}</div>`
              : ''
          }
          ${lignes}
          <div class="cond-row forfait-row fx-pose" data-forfait-de="${esc(forfait.ref)}">
            ${svg('camion')}
            <span class="cl">+ Livraison, pose et mise en service par nos techniciens</span>
            ${o.prixTexte(forfait.conditionnements[0])}
            <span class="forfait-note">Ajouté au panier avec la machine</span>
          </div>
          <ul class="fx-cond">
            <li>Livraison et pose dans les Bouches-du-Rhône, le Gard et le Vaucluse</li>
            ${delai ? `<li><b>Délai : ${esc(delai)}</b>, date de pose confirmée sur votre devis</li>` : ''}
            <li><b>${esc(GARANTIE.split(',')[0])}</b>,${esc(GARANTIE.split(',').slice(1).join(','))}</li>
          </ul>
          <p class="fx-nopay">Pas de paiement en ligne : nous vous rappelons pour valider l’installation avant toute commande.</p>
        </div>`;

  // 4 — Une journée avec la machine
  const j = d.journee && {
    titre: `Une journée avec le ${p.ref}`,
    phrase: 'Réglez le nombre de lavages que fait votre établissement dans une journée.',
    curseur: 'Cycles par jour',
    quantite: 'Linge lavé par jour',
    temps: 'Temps de lavage, en eau froide',
    unite: 'kg',
    note: 'Combien de chambres ou de résidents cela représente ? Cela dépend de votre linge et de son rythme de change : nous faisons le calcul avec vous, sur vos chiffres.',
    ...d.journee,
  };
  const hm = (min) => `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, '0')}`;
  const journee = j
    ? `
  <section class="fx-b"><div class="fx-w"><div class="fx-fort">
    <div>
      <h2>${esc(j.titre)}</h2>
      <p>${esc(j.phrase)}</p>
      <label class="fx-rl" for="fx-jc"><span>${esc(j.curseur)}</span><output id="fx-jc-v" for="fx-jc">${j.cycles}</output></label>
      <input type="range" id="fx-jc" min="1" max="${j.max}" value="${j.cycles}">
    </div>
    <div class="fx-res">
      <div><span>${esc(j.quantite)}</span><b class="fx-gros" id="fx-jkg">${nf(j.cycles * j.kg)} ${esc(j.unite)}</b></div>
      ${j.minutes ? `<div><span>${esc(j.temps)}</span><b class="fx-moy" id="fx-jh">${hm(j.cycles * j.minutes)}</b></div>` : ''}
      <p class="fx-ex">${esc(j.note)}</p>
    </div>
  </div></div></section>`
    : '';

  // 4 bis — Cuisson : combien de couverts ? Fourchettes publiées par le fabricant.
  const cv = d.couverts;
  const nomTaille = (ref) => (versions.length && ref === p.ref ? `<b>${esc(ref)}</b>` : `<a href="${o.urlProduit(prod(ref))}">${esc(ref)}</a>`);
  const taille = cv && verdictCouverts(cv, p.ref, cv.depart);
  const blocCouverts = cv
    ? `
  <section class="fx-b"><div class="fx-w"><div class="fx-fort">
    <div>
      <h2>Quelle taille pour vos couverts ?</h2>
      <p>Réglez le nombre de couverts que vous servez dans une journée.</p>
      <label class="fx-rl" for="fx-cv"><span>Couverts par jour</span><output id="fx-cv-v" for="fx-cv">${cv.depart}</output></label>
      <input type="range" id="fx-cv" min="${cv.min}" max="${cv.max}" step="10" value="${cv.depart}">
    </div>
    <div class="fx-res" aria-live="polite">
      <div><span>${esc(p.ref)}</span><b class="fx-moy" id="fx-cv-t">${taille.titre}</b></div>
      <div><span>Les modèles prévus pour ce volume</span><ul class="fx-tailles">${cv.gamme
        .map(([ref, a, b]) => `<li data-fx-min="${a}" data-fx-max="${b}"${cv.depart >= a && cv.depart <= b ? '' : ' hidden'}>${nomTaille(ref)} <small>${a} à ${b} couverts</small></li>`)
        .join('')}<li data-fx-audela${taille.aucun ? '' : ' hidden'}>${esc(cv.audela)}</li></ul></div>
      <p class="fx-ex">Fourchettes données par ${esc(source)}. Votre carte et vos horaires comptent aussi : nous en parlons avant de choisir.</p>
    </div>
  </div></div></section>`
    : '';

  // 5 — Pourquoi la choisir
  const cartes = d.cartes?.length
    ? bloc(
        `Pourquoi ${m ? 'le' : 'la'} choisir`,
        d.cartesSous || `Ce que la machine change pour vous, d’après la fiche technique ${source}.`,
        `<div class="fx-cartes">${d.cartes
          .map(
            (c) => `<div class="fx-carte">${
              c.img
                ? `<img src="${c.img}" width="1100" height="825" alt="${esc(c.alt)}" loading="lazy" decoding="async">`
                : `<div class="fx-chif"><b>${esc(c.chiffre)}</b><span>${esc(c.sous)}</span></div>`
            }<div><h3>${esc(c.titre)}</h3><p>${esc(c.texte)}</p></div></div>`
          )
          .join('')}</div>
    ${d.nePasFaire ? `<p class="fx-pas"><b>Ce qu’${il} ne fait pas :</b> ${texte(d.nePasFaire)}</p>` : ''}`
      )
    : '';

  // 6 — Combien coûte un cycle ? Coût par cycle UNIQUEMENT : le total annuel a
  // été retiré à la demande de Mathieu (31/12/2026), il faisait peur au client.
  const T = TARIFS_EXEMPLE;
  const c0 = d.cycles?.[0];
  const cout0 = c0 ? coutCycle(c0[1] || 0, c0[2], T.eau, T.kwh) : 0;
  const avecEau = d.cycles?.some((c) => c[1]);
  const passage = d.passage || 'cycle';
  const conso = (c) => `${c[1] ? `${nf(c[1], 1).replace(',0', '')} L d’eau et ` : ''}${nf(c[2], 2)} kWh par ${passage}`;
  const cout = c0
    ? bloc(
        `Combien coûte un ${passage} ?`,
        `Mettez vos tarifs : le calcul reprend ${avecEau ? 'l’eau et l’électricité publiées' : 'la consommation d’électricité publiée'} par ${source}.`,
        `<div class="fx-duo">
      <div class="fx-ent">
        ${
          d.cycles.length > 1
            ? `<div role="group" aria-label="${esc(d.choixCout || 'Raccordement')}"><span class="fx-lab">${esc(d.choixCout || 'Raccordement')}</span><div class="fx-pills">${d.cycles
                .map((c, i) => `<button type="button" data-fx-cycle="${i}" aria-pressed="${!i}">${esc(c[0])}</button>`)
                .join('')}</div></div>`
            : ''
        }
        ${avecEau ? `<div><label class="fx-lab" for="fx-eau">Prix de l’eau</label><span class="fx-ch"><input type="number" id="fx-eau" value="${T.eau}" min="0" step="0.05" inputmode="decimal"> € par m³</span></div>` : ''}
        <div><label class="fx-lab" for="fx-kwh">Prix de l’électricité</label><span class="fx-ch"><input type="number" id="fx-kwh" value="${T.kwh}" min="0" step="0.01" inputmode="decimal"> € par kWh</span></div>
      </div>
      <div class="fx-sortie" aria-live="polite">
        <div><span>Un ${esc(passage)}</span><b class="fx-gros" id="fx-cout">${nf(cout0, 2)} €</b></div>
        <span id="fx-conso">${conso(c0)}</span>
      </div>
    </div>
    <p class="fx-detail">Tarifs de départ donnés en exemple. Source des consommations : ${esc(d.sourceCycles)}. ${esc(d.noteCout || 'Lessive non comptée. En eau chaude, le coût de production de l’eau chaude n’est pas compté.')}</p>`
      )
    : '';

  // 7 — Vidéo : le lecteur YouTube n'est chargé qu'au clic (aucun cookie avant).
  const v = d.video;
  const video = v
    ? bloc(
        'La machine en vidéo',
        v.intro,
        `<div class="fx-video"><button type="button" data-fx-video="${esc(v.youtube)}" aria-label="Lire la vidéo ${esc(p.creditVisuel || p.marque)}">
      <img src="${v.poster}" width="852" height="480" alt="${esc(v.alt)}" loading="lazy" decoding="async">
      <span class="fx-play" aria-hidden="true"><svg width="34" height="34" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span>
      <span class="fx-vlab">Lire la vidéo ${esc(p.creditVisuel || p.marque)}</span>
    </button></div>
    <p class="fx-detail">La vidéo est hébergée par YouTube : elle ne se charge que si vous la lancez.</p>`
      )
    : '';

  // 8 — En une fois
  const lots = d.enUneFois?.length
    ? bloc(
        d.lotsTitre || 'Ce que vous lavez en une fois',
        d.lotsSous || `Un cycle accepte l’une ou l’autre de ces charges, d’après ${source}.`,
        `<div class="fx-lots">${d.enUneFois.map(([n, t]) => `<div><b>${typeof n === 'number' ? nf(n) : esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>`
      )
    : '';

  // 9 — Passage de porte
  const porte = d.cotes?.length
    ? bloc(
        `Est-ce qu’${il} passe chez vous ?`,
        `Mesurez la porte la plus étroite du trajet, entre le camion et ${d.lieu || 'la buanderie'}.`,
        `<div class="fx-duo">
      <div class="fx-ent">
        <div><label class="fx-rl" for="fx-porte"><span>Largeur de la porte</span><output id="fx-porte-v" for="fx-porte">${nf(d.porteDepart || 900)} mm</output></label>
        <input type="range" id="fx-porte" min="600" max="${d.porteMax || 1300}" step="10" value="${d.porteDepart || 900}"></div>
        ${
          d.cotes[0].emb
            ? `<div role="group" aria-label="Emballage"><span class="fx-lab">Machine</span><div class="fx-pills"><button type="button" data-fx-emb="0" aria-pressed="true">Sans emballage</button><button type="button" data-fx-emb="1" aria-pressed="false">Dans son emballage</button></div></div>`
            : ''
        }
        <div class="fx-verdict" id="fx-verdict" aria-live="polite"></div>
        <p class="fx-detail" id="fx-cotes">${esc(`Machine : ${nf(d.cotes[0].l)} mm de large, ${nf(d.cotes[0].p)} mm de profondeur, ${nf(d.cotes[0].h)} mm de haut, ${nf(d.cotes[0].poids)} kg.`)}</p>
      </div>
      <div class="fx-dessin"><svg id="fx-svg" viewBox="0 0 520 430" role="img" aria-label="Vue de dessus, à l’échelle : la machine devant l’ouverture de la porte"></svg></div>
    </div>`
      )
    : '';

  // 10 — À préparer
  const prep = d.preparer?.length
    ? bloc(
        'Ce qu’il faut préparer',
        `Ce que votre électricien et votre plombier doivent prévoir, d’après la fiche ${source}.`,
        `<div class="fx-raccs">${d.preparer.map(([t, x]) => `<div><h3>${esc(t)}</h3><p>${esc(x)}</p></div>`).join('')}</div>
    <p class="fx-verif">${svg('audit')}<span><b>Nous vérifions tout sur place avant la commande.</b> ${esc(p.attention || '')}</span></p>`
      )
    : '';

  // 11 — L'appareil qui va avec
  const a = d.associe && prod(d.associe.ref);
  const associe = a
    ? bloc(
        d.associe.bloc || 'Le séchoir qui va avec',
        '',
        `<a class="fx-assoc" href="${o.urlProduit(a)}" data-produit data-ref="${esc(a.ref)}" data-prix="${o.prixMini(a) ?? ''}">
      <img src="/assets/produits/${a.photo}.jpg" width="800" height="800" alt="${esc(`${a.marque} ${a.nom}`)}" loading="lazy" decoding="async">
      <span><b class="fx-at">${esc(d.associe.titre)}</b><span>${esc(d.associe.texte)}</span></span>
      <span class="prod-bas">${d.associe.sansPrix ? '' : `<span class="cond"${a.conditionnements.length > 1 ? ' data-plusieurs="1"' : ''}>${a.conditionnements.length > 1 ? 'dès ' : ''}<b class="prix-carte">${o.euros(o.prixMini(a))} HT</b></span>`}<span class="more">Voir la fiche →</span></span>
    </a>`
      )
    : '';

  // 12 — Avant de commander
  const maxi = (b) => Math.max(...b.map((x) => x[1]));
  const questions = d.questions?.length
    ? bloc(
        'Avant de commander',
        '',
        `${d.questions
          .map(
            (q, i) => `<details class="fx-q"${i ? '' : ' open'}><summary>${esc(q.q)}</summary>
      ${
        q.barres
          ? `<div class="fx-cmp">${q.barres
              .map(([n, x, t]) => `<div><span>${esc(n)}</span><i style="width:${Math.round((x / maxi(q.barres)) * 100)}%"></i><span>${esc(t)}</span></div>`)
              .join('')}</div>`
          : ''
      }
      <p>${texte(q.r)}</p></details>`
          )
          .join('\n    ')}`
      )
    : '';

  const donnees = {
    journee: j ? { kg: j.kg, minutes: j.minutes || 0, unite: j.unite } : null,
    cycles: d.cycles || null,
    cotes: d.cotes || null,
    nom: p.ref,
    passage,
    couverts: cv ? cv.gamme.find(([r]) => r === p.ref) : null,
  };

  return `
<div class="fx" data-fiche-ref="${esc(p.ref)}">
  <div class="fx-w fx-haut">
    <div>${galerie}</div>
    <div>
      <p class="fx-gamme">${esc(d.gamme || p.marque)}</p>
      <h1>${esc(d.titre)}</h1>
      ${d.chiffres?.length ? `<div class="fx-cles">${d.chiffres.map(([n, t]) => `<div><b>${esc(n)}</b><span>${esc(t)}</span></div>`).join('')}</div>` : ''}
      ${o.retraitVente}
      ${achat}
      <p class="fx-local">${svg('pin')}<span>Posé${e}, mis${e} en service et dépanné${e} par l’équipe de Saint-Martin-de-Crau.</span></p>
    </div>
  </div>
${journee}${blocCouverts}${cartes}${cout}${video}${lots}${porte}${prep}${associe}${questions}
  <section class="fx-b"><div class="fx-w prose fx-suite">
    ${o.suite}
  </div></section>
</div>
<script>window.FICHE_ILLUSTREE=${json(donnees)};</script>
<script>${SCRIPT_FICHE}</script>`;
}

// Écrit en JavaScript simple, sans dépendance. Mêmes règles que coutCycle(),
// margePorte() et verdictPorte() ci-dessus (tests/fiche-illustree.mjs compare).
const SCRIPT_FICHE = `(function(){
  var D = window.FICHE_ILLUSTREE, R = document.querySelector('.fx');
  if (!D || !R) return;
  var $ = function(i){ return document.getElementById(i); };
  var tous = function(s){ return Array.prototype.slice.call(R.querySelectorAll(s)); };
  var n = function(v, d){ return v.toLocaleString('fr-FR', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  function choix(attr, agir){
    var l = tous('[' + attr + ']');
    l.forEach(function(b){ b.addEventListener('click', function(){
      l.forEach(function(x){ x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      agir(b);
    }); });
  }

  // Galerie
  choix('data-fx-photo', function(b){
    var g = $('fx-grande');
    g.src = b.getAttribute('data-fx-photo'); g.alt = b.getAttribute('data-alt');
    g.className = b.hasAttribute('data-detail') ? 'fx-det' : '';
    var v3 = R.querySelector('.vue3d-btn');       // revenir de la 3D à la photo
    if (v3 && v3.getAttribute('aria-pressed') === 'true') v3.click();
  });

  // Version : une .cond-row par version, on n'en montre qu'une. panier.js y met
  // les prix à jour et masque (hidden) celles qui ne sont plus en vente.
  var ver = 0, lignes = tous('[data-fx-ver]'), pills = tous('[data-fx-pill]');
  function version(k){
    ver = k;
    lignes.forEach(function(l, i){ l.classList.toggle('fx-off', i !== k); });
    pills.forEach(function(b, i){ b.setAttribute('aria-pressed', i === k ? 'true' : 'false'); });
    porte();
  }
  pills.forEach(function(b, i){ b.addEventListener('click', function(){ version(i); }); });
  function ttc(){
    lignes.forEach(function(l, i){
      var p = parseFloat(l.querySelector('.ajout').dataset.prix), t = l.querySelector('.fx-ttc');
      if (!isNaN(p)) { var s = n(p * 1.2, 2) + ' \\u20ac TTC'; if (t.textContent !== s) t.textContent = s; }
      if (pills[i]) pills[i].hidden = l.hidden;
    });
    if (lignes[ver] && lignes[ver].hidden) {
      for (var i = 0; i < lignes.length; i++) if (!lignes[i].hidden) { version(i); break; }
    }
  }
  if (window.MutationObserver) lignes.forEach(function(l){
    new MutationObserver(ttc).observe(l, { attributes: true, subtree: true, attributeFilter: ['data-prix', 'hidden'] });
  });

  // Une journée
  if (D.journee) $('fx-jc').addEventListener('input', function(){
    var c = +this.value, m = c * D.journee.minutes;
    $('fx-jc-v').textContent = c;
    $('fx-jkg').textContent = n(c * D.journee.kg) + ' ' + D.journee.unite;
    if ($('fx-jh')) $('fx-jh').textContent = Math.floor(m / 60) + ' h ' + ('0' + m % 60).slice(-2);
  });

  // Couverts par jour
  if (D.couverts) $('fx-cv').addEventListener('input', function(){
    var c = +this.value, vus = 0;
    $('fx-cv-v').textContent = c;
    $('fx-cv-t').textContent = c < D.couverts[1] ? 'Trop grand' : c > D.couverts[2] ? 'Trop petit' : 'C\\u2019est la bonne taille';
    tous('[data-fx-min]').forEach(function(l){ var ok = c >= +l.getAttribute('data-fx-min') && c <= +l.getAttribute('data-fx-max'); l.hidden = !ok; if (ok) vus++; });
    R.querySelector('[data-fx-audela]').hidden = vus > 0;
  });

  // Coût d'un cycle
  var cy = 0;
  function cout(){
    var c = D.cycles[cy], val = function(i){ return $(i) ? Math.max(0, parseFloat($(i).value) || 0) : 0; };
    var t = (c[1] || 0) / 1000 * val('fx-eau') + c[2] * val('fx-kwh');
    $('fx-cout').textContent = n(t, 2) + ' \\u20ac';
    $('fx-conso').textContent = (c[1] ? n(c[1], 1).replace(',0', '') + ' L d\\u2019eau et ' : '') + n(c[2], 2) + ' kWh par ' + D.passage;
  }
  if (D.cycles) {
    ['fx-eau', 'fx-kwh'].forEach(function(i){ if ($(i)) $(i).addEventListener('input', cout); });
    choix('data-fx-cycle', function(b){ cy = +b.getAttribute('data-fx-cycle'); cout(); });
  }

  // Vidéo
  tous('[data-fx-video]').forEach(function(b){ b.addEventListener('click', function(){
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.getAttribute('data-fx-video')) + '?autoplay=1&rel=0';
    f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true;
    b.parentNode.replaceChild(f, b); f.focus();
  }); });

  // Passage de porte : vue de dessus à l'échelle
  var emb = 0;
  function porte(){
    if (!D.cotes) return;
    var C = D.cotes[ver] || D.cotes[0], B = emb && C.emb ? C.emb : C;
    var L = +$('fx-porte').value, q = Math.min(B.l, B.p), g = Math.max(B.l, B.p), m = L - q;
    var cl = m >= 100 ? 'ok' : m >= 0 ? 'juste' : 'non';
    var ti = { ok: 'Ça passe', juste: 'C\\u2019est juste', non: 'Trop étroit' }[cl];
    var tx = { ok: 'Il reste ' + n(m) + ' mm de marge.',
      juste: n(m) + ' mm de marge seulement : pensez aux poignées et aux virages. Nous le vérifions sur place.',
      non: 'Il manque ' + n(-m) + ' mm. ' + (emb ? 'Essayez sans emballage : la machine peut être déballée avant de passer.' : 'Appelez-nous : on cherche un autre passage avec vous.') }[cl];
    $('fx-porte-v').textContent = n(L) + ' mm';
    $('fx-verdict').className = 'fx-verdict fx-' + cl;
    if (B.h >= 1700) tx += ' Vérifiez aussi la hauteur : ' + n(B.h) + ' mm.';
    $('fx-verdict').innerHTML = '<b>' + ti + '</b>' + tx;
    $('fx-cotes').textContent = (emb ? 'Emballage : ' : 'Machine : ') + n(B.l) + ' mm de large, ' + n(B.p) + ' mm de profondeur, ' + n(B.h) + ' mm de haut'
      + (emb ? '' : ', ' + n(C.poids) + ' kg') + '. Le côté de ' + n(q) + ' mm passe en premier.';
    var k = Math.min(.26, 300 / Math.max(C.l, C.p, C.emb ? C.emb.l : 0, C.emb ? C.emb.p : 0)), x = 260, y = 70, lp = L * k, lm = q * k, pr = g * k, ym = y + 24;
    var co = { ok: '#2F7D5B', juste: '#B26A00', non: '#B3261E' }[cl];
    var li = function(a, b, c, d){ return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="#1B4A3E" stroke-width="1.5"/>'; };
    var te = function(yy, t, f, w){ return '<text x="' + x + '" y="' + yy + '" text-anchor="middle" font-size="16" fill="' + f + '"' + (w ? ' font-weight="700"' : '') + '>' + t + '</text>'; };
    $('fx-svg').innerHTML = '<rect x="0" y="56" width="' + (x - lp / 2) + '" height="28" fill="#C3D2C7"/><rect x="' + (x + lp / 2) + '" y="56" width="' + (x - lp / 2) + '" height="28" fill="#C3D2C7"/>'
      + li(x - lp / 2, 40, x + lp / 2, 40) + li(x - lp / 2, 34, x - lp / 2, 46) + li(x + lp / 2, 34, x + lp / 2, 46)
      + te(28, 'porte ' + n(L) + ' mm', '#1B4A3E')
      + '<rect x="' + (x - lm / 2) + '" y="' + ym + '" width="' + lm + '" height="' + pr + '" rx="' + (emb ? 2 : 10) + '" fill="' + (emb ? '#EFE6D2' : '#fff') + '" stroke="' + co + '" stroke-width="3"' + (emb ? ' stroke-dasharray="8 5"' : '') + '/>'
      + te(ym + pr / 2 + 5, emb ? 'emballage' : D.nom, '#5A6675') + te(ym + pr + 24, n(q) + ' mm', co, 1);
  }
  if (D.cotes) {
    $('fx-porte').addEventListener('input', porte);
    choix('data-fx-emb', function(b){ emb = +b.getAttribute('data-fx-emb'); porte(); });
    porte();
  }
})();`;

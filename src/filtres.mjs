// ---------------------------------------------------------------------------
// LISTES FILTRABLES DE LA BOUTIQUE — rayons et collections (décembre 2026)
//
// Maquettes validées par la direction (« C'est parfait ») :
//   — puces de raccourcis au-dessus de la grille (Positives, Négatives…) ;
//   — barre « Filtrer · Trier » collante sous l'en-tête ;
//   — panneau de filtres : feuille plein écran sur mobile, colonne à gauche
//     sur ordinateur, avec le nombre de fiches derrière chaque option ;
//   — cartes compactes : photo et logo de marque, prix de la version qui
//     correspond aux filtres, forfait de pose, bouton « Ajouter ».
//
// On filtre des VERSIONS (conditionnements), pas des fiches : voir
// data/filtres.mjs. Le build écrit la description des versions dans un bloc
// JSON ; le script ci-dessous ne lit que ce bloc et les cartes.
//
// Sans JavaScript : toutes les cartes sont affichées, chacune avec sa version
// la moins chère ; le panneau et les puces restent masqués.
// ---------------------------------------------------------------------------

/**
 * Prépare les facettes d'une liste de produits.
 * @param produits  liste de produits publics
 * @param config    entrée de data/filtres.mjs (ou undefined : marque et prix seuls)
 * @param extra     facettes supplémentaires calculées par l'appelant
 *                  ({ cle, nom, options, valeur(p) }) — ex. la collection sur un rayon
 */
export function preparerFiltres(produits, config, extra = []) {
  const facettes = [...extra, ...(config?.facettes || [])];
  const donnees = produits.map((p) => ({
    m: p.marque,
    v: p.conditionnements.map((c, k) => {
      const a = {};
      for (const f of extra) a[f.cle] = f.valeur(p, c);
      Object.assign(a, config ? config.attributs(p, c) : {});
      for (const cle of Object.keys(a)) if (a[cle] === undefined || (Array.isArray(a[cle]) && !a[cle].length)) delete a[cle];
      return [k, c.label, typeof c.prix === 'number' ? c.prix : null, a];
    }),
  }));

  // Nombre de fiches derrière chaque option, sans aucun filtre actif. Une
  // valeur peut être une liste (un liquide de rinçage sert au lave-vaisselle
  // ET au lave-verres).
  const a = (x, val) => (Array.isArray(x) ? x.includes(val) : x === val);
  const compte = (cle, val) => donnees.filter((d) => d.v.some((v) => a(v[3][cle], val))).length;
  const utiles = facettes
    .map((f) => ({ ...f, options: f.options.map(([v, nom]) => ({ v, nom, n: compte(f.cle, v) })).filter((o) => o.n > 0) }))
    // Une facette à une seule option ne trie rien.
    .filter((f) => f.options.length > 1);
  const cles = new Set(utiles.map((f) => f.cle));
  const raccourcis = (config?.raccourcis || [])
    .filter(([f, v]) => cles.has(f) && compte(f, v) > 0)
    .map(([f, v, nom]) => ({ f, v, nom, n: compte(f, v) }));

  const marques = [...new Set(produits.map((p) => p.marque))]
    .sort((a, b) => a.localeCompare(b, 'fr'))
    .map((m) => ({ v: m, nom: m, n: produits.filter((p) => p.marque === m).length }));

  const prix = donnees.flatMap((d) => d.v.map((v) => v[2])).filter((x) => typeof x === 'number');
  return {
    facettes: utiles,
    raccourcis,
    marques,
    donnees,
    pmin: prix.length ? Math.floor(Math.min(...prix)) : 0,
    pmax: prix.length ? Math.ceil(Math.max(...prix)) : 0,
  };
}

const eurosRond = (n) => `${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} €`;

/**
 * Le bloc complet : puces, barre, panneau, grille et script.
 * @param cartes   HTML des cartes, dans l'ordre de `produits` (data-i = index)
 * @param nom      [singulier, pluriel] — « armoire », « armoires »
 * @param titre    titre du panneau (« Filtrer les armoires »)
 */
export function blocListe({ f, cartes, nom, titre, total }, esc) {
  const [sing, plur] = nom;
  const opt = (cle, o) =>
    `<button type="button" class="fl-opt" data-f="${esc(cle)}" data-v="${esc(o.v)}" aria-pressed="false">${esc(o.nom)} <span class="fl-n">${o.n}</span></button>`;
  const groupe = (cle, legende, options, aide = '') => `<fieldset class="fl-groupe">
            <legend>${esc(legende)}${aide ? ` <span>${esc(aide)}</span>` : ''}</legend>
            <div class="fl-opts">
              ${options.map((o) => opt(cle, o)).join('\n              ')}
            </div>
          </fieldset>`;
  const groupes = [
    ...f.facettes.map((x) => groupe(x.cle, x.nom, x.options, x.aide)),
    f.marques.length > 1 ? groupe('marque', 'Marque', f.marques) : '',
    f.pmax > f.pmin
      ? `<fieldset class="fl-groupe fl-prix">
            <legend>Prix HT</legend>
            <div class="fl-curseurs">
              <label class="visuel-masque" for="fl-pmin">Prix minimum</label>
              <input type="range" id="fl-pmin" min="${f.pmin}" max="${f.pmax}" step="1" value="${f.pmin}">
              <label class="visuel-masque" for="fl-pmax">Prix maximum</label>
              <input type="range" id="fl-pmax" min="${f.pmin}" max="${f.pmax}" step="1" value="${f.pmax}">
            </div>
            <div class="fl-bornes"><span id="fl-pmin-t">${eurosRond(f.pmin)}</span><span id="fl-pmax-t">${eurosRond(f.pmax)}</span></div>
          </fieldset>`
      : '',
  ].filter(Boolean);

  const puces = f.raccourcis.length
    ? `<nav class="fl-puces" aria-label="Raccourcis de filtre" hidden>
      <button type="button" class="fl-puce" data-tout aria-pressed="true">Toutes <span class="fl-n">${total}</span></button>
      ${f.raccourcis.map((r) => `<button type="button" class="fl-puce" data-f="${esc(r.f)}" data-v="${esc(r.v)}" aria-pressed="false">${esc(r.nom)} <span class="fl-n">${r.n}</span></button>`).join('\n      ')}
    </nav>`
    : '';

  const json = JSON.stringify({ nom, d: f.donnees, pmin: f.pmin, pmax: f.pmax }).replace(/</g, '\\u003c');

  return `<div class="fl" id="fl">
    ${puces}
    <div class="fl-barre" id="fl-barre" hidden>
      <button type="button" class="fl-ouvrir" aria-controls="fl-panneau" aria-expanded="false">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>Filtrer<span class="fl-nb" hidden></span>
      </button>
      <b class="fl-compte" id="fl-compte" aria-live="polite">${total} ${total > 1 ? plur : sing}</b>
      <label class="fl-tri"><span>Trier</span>
        <select id="fl-tri">
          <option value="prix-asc">Prix croissant</option>
          <option value="prix-desc">Prix décroissant</option>
          <option value="marque">Marque</option>
          <option value="conseil">Notre sélection</option>
        </select>
      </label>
    </div>
    <div class="fl-corps">
      <aside class="fl-panneau" id="fl-panneau" aria-label="Filtres" hidden>
        <div class="fl-tete">
          <button type="button" class="fl-fermer" aria-label="Fermer les filtres"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          <h2>${esc(titre)}</h2>
          <button type="button" class="fl-effacer">Effacer</button>
        </div>
        <div class="fl-groupes">
          ${groupes.join('\n          ')}
        </div>
        <div class="fl-pied"><button type="button" class="btn btn-primary fl-voir">Voir les ${total} ${plur}</button></div>
      </aside>
      <div class="fl-res">
        <div class="fl-actifs" id="fl-actifs" hidden></div>
        <div class="fl-grille" id="catalogue">
          ${cartes.join('\n          ')}
        </div>
        <button type="button" class="btn btn-outline fl-plus" id="fl-plus" hidden></button>
        <div class="fl-vide" id="fl-vide" hidden>
          <p>Aucune ${esc(sing)} ne correspond à tous ces critères.</p>
          <button type="button" class="btn btn-outline btn-sm fl-effacer">Effacer les filtres</button>
        </div>
      </div>
    </div>
    <script type="application/json" id="fl-data">${json}</script>
  </div>
  <script>${SCRIPT_LISTE}</script>`;
}

// ---------------------------------------------------------------------------
// Script de la liste. Il expose, pour panier.js :
//   window.sodilameCatalogue.recalculer — un produit vient d'être retiré de la vente ;
//   window.sodilameTri.trier            — des prix viennent de changer ;
//   window.sodilameFiltres.tarifs       — les tarifs de l'administration sont
//                                         arrivés (window.sodilameTarifs).
// ---------------------------------------------------------------------------
export const SCRIPT_LISTE = `
(function () {
  var racine = document.getElementById('fl');
  var bloc = document.getElementById('fl-data');
  if (!racine || !bloc) return;
  var D;
  try { D = JSON.parse(bloc.textContent); } catch (e) { return; }
  var LIMITE = 12;
  var SING = D.nom[0], PLUR = D.nom[1];
  var grille = document.getElementById('catalogue');
  var cartes = [].slice.call(grille.querySelectorAll('.pc[data-i]'));
  cartes.forEach(function (c, o) { c._o = o; c._p = D.d[+c.getAttribute('data-i')]; });
  var barre = document.getElementById('fl-barre');
  var panneau = document.getElementById('fl-panneau');
  var ouvrir = racine.querySelector('.fl-ouvrir');
  var nbActifs = racine.querySelector('.fl-nb');
  var compte = document.getElementById('fl-compte');
  var actifs = document.getElementById('fl-actifs');
  var plus = document.getElementById('fl-plus');
  var vide = document.getElementById('fl-vide');
  var voir = racine.querySelector('.fl-voir');
  var tri = document.getElementById('fl-tri');
  var pminI = document.getElementById('fl-pmin'), pmaxI = document.getElementById('fl-pmax');
  var etat = { f: {}, pmin: D.pmin, pmax: D.pmax, tout: false };
  var libelles = {};
  [].forEach.call(racine.querySelectorAll('.fl-opt'), function (b) {
    libelles[b.dataset.f + '|' + b.dataset.v] = b.firstChild.textContent.trim();
  });

  function euros(n) {
    var p = n.toFixed(2).split('.');
    return p[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u202f') + ',' + p[1] + '\\u00a0€';
  }
  function eurosRond(n) { return String(Math.round(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '\\u202f') + '\\u00a0€'; }
  function pluriel(n) { return n + ' ' + (n > 1 ? PLUR : SING); }

  // ---- Versions : prix et disponibilité en direct ----------------------------
  function tarif(c, v) {
    var t = window.sodilameTarifs;
    return t ? t[c.getAttribute('data-ref') + '__' + v[1]] : null;
  }
  function prixV(c, v) {
    var t = tarif(c, v);
    return t && typeof t.prix === 'number' ? t.prix : v[2];
  }
  function dispoV(c, v) {
    var t = tarif(c, v);
    return !(t && t.dispo === false);
  }

  function actif(cle) { return etat.f[cle] && etat.f[cle].length; }
  // La valeur de la version (simple ou liste) croise-t-elle les valeurs choisies ?
  function a(val, choix) {
    if (val === undefined) return false;
    if (Object.prototype.toString.call(val) !== '[object Array]') val = [val];
    for (var i = 0; i < val.length; i++) if (choix.indexOf(val[i]) >= 0) return true;
    return false;
  }
  function prixActif() { return etat.pmin > D.pmin || etat.pmax < D.pmax; }

  // Une version passe-t-elle les filtres (sauf la facette « sauf ») ?
  function versionOk(c, v, sauf) {
    if (!dispoV(c, v)) return false;
    for (var cle in etat.f) {
      if (cle === sauf || !etat.f[cle].length) continue;
      if (cle === 'marque') { if (etat.f.marque.indexOf(c._p.m) < 0) return false; continue; }
      if (!a(v[3][cle], etat.f[cle])) return false;
    }
    if (sauf !== 'prix' && prixActif()) {
      var p = prixV(c, v);
      if (p === null || p < etat.pmin || p > etat.pmax) return false;
    }
    return true;
  }
  function versionsOk(c, sauf) {
    if (c.dataset.horsCatalogue === '1') return [];
    return c._p.v.filter(function (v) { return versionOk(c, v, sauf); });
  }
  function nbOption(cle, val) {
    var n = 0;
    cartes.forEach(function (c) {
      var ok = versionsOk(c, cle).some(function (v) { return cle === 'marque' ? c._p.m === val : a(v[3][cle], [val]); });
      if (ok) n++;
    });
    return n;
  }

  // ---- Carte : la version retenue -----------------------------------------
  function majCarte(c, vs) {
    vs = vs.slice().sort(function (a, b) {
      var pa = prixV(c, a), pb = prixV(c, b);
      if (pa === null) return 1; if (pb === null) return -1; return pa - pb;
    });
    var choisie = vs.filter(function (v) { return v[0] === c._k; })[0] || vs[0];
    c._k = choisie[0];
    var p = prixV(c, choisie);
    c._prix = p;
    c.setAttribute('data-prix', p === null ? '' : String(p));
    var m = c.querySelector('.pc-montant');
    if (m) m.textContent = p === null ? 'Prix sur demande' : euros(p) + ' HT';
    var spec = c.querySelector('.pc-spec');
    var sel = c.querySelector('.pc-version');
    if (sel) {
      var cles = vs.map(function (v) { return v[0]; }).join(',');
      if (sel._cles !== cles) {
        sel.innerHTML = '';
        vs.forEach(function (v) {
          var o = document.createElement('option');
          o.value = v[0]; o.textContent = v[1];
          sel.appendChild(o);
        });
        sel._cles = cles;
      }
      sel.value = String(c._k);
      sel.parentNode.hidden = vs.length < 2;
    }
    if (spec) { spec.textContent = choisie[1]; spec.hidden = !!sel && vs.length > 1; }
    var b = c.querySelector('.ajout');
    if (b) {
      b.setAttribute('data-cond', choisie[1]);
      b.setAttribute('data-prix', p === null ? '' : String(p));
      b.setAttribute('data-k', c.getAttribute('data-slug') + '-' + choisie[0]);
    }
  }

  // ---- Passage complet -----------------------------------------------------
  function ordre(a, b) {
    var o = tri.value;
    if (o === 'conseil') return a._o - b._o;
    if (o === 'marque') {
      var m = a._p.m.localeCompare(b._p.m, 'fr');
      if (m) return m;
    }
    var pa = a._prix, pb = b._prix;
    if (pa === null && pb === null) return a._o - b._o;
    if (pa === null) return 1;
    if (pb === null) return -1;
    return (o === 'prix-desc' ? pb - pa : pa - pb) || a._o - b._o;
  }

  function appliquer() {
    var visibles = [];
    cartes.forEach(function (c) {
      var vs = versionsOk(c);
      c._ok = vs.length > 0;
      if (c._ok) { majCarte(c, vs); visibles.push(c); }
    });
    var l = cartes.slice().sort(function (a, b) { return (b._ok - a._ok) || ordre(a, b); });
    l.forEach(function (c) { grille.appendChild(c); });
    var n = visibles.length;
    var reste = etat.tout ? 0 : Math.max(0, n - LIMITE);
    var rang = 0;
    l.forEach(function (c) {
      if (!c._ok) { c.hidden = true; return; }
      rang++;
      c.hidden = !etat.tout && rang > LIMITE;
    });
    plus.hidden = reste === 0;
    plus.textContent = 'Voir les ' + reste + ' autres ' + (reste > 1 ? PLUR : SING);
    vide.hidden = n > 0;
    compte.textContent = pluriel(n);
    if (voir) voir.textContent = n ? 'Voir ' + (n > 1 ? 'les ' + n + ' ' + PLUR : 'la ' + SING) : 'Aucun résultat';
    compteurs();
    etiquettes();
    url();
  }

  function compteurs() {
    var n = 0;
    [].forEach.call(racine.querySelectorAll('.fl-opt, .fl-puce[data-f]'), function (b) {
      var cle = b.dataset.f, val = b.dataset.v;
      var on = (etat.f[cle] || []).indexOf(val) >= 0;
      var k = nbOption(cle, val);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.querySelector('.fl-n').textContent = k;
      b.disabled = !on && k === 0;
      if (on && b.classList.contains('fl-opt')) n++;
    });
    if (prixActif()) n++;
    var tout = racine.querySelector('.fl-puce[data-tout]');
    if (tout) {
      tout.setAttribute('aria-pressed', n ? 'false' : 'true');
      tout.querySelector('.fl-n').textContent = cartes.filter(function (c) { return c.dataset.horsCatalogue !== '1'; }).length;
    }
    nbActifs.hidden = !n;
    nbActifs.textContent = n ? ' · ' + n : '';
  }

  function etiquettes() {
    var h = [];
    Object.keys(etat.f).forEach(function (cle) {
      etat.f[cle].forEach(function (val) {
        h.push('<button type="button" class="fl-pastille" data-f="' + cle + '" data-v="' + val.replace(/"/g, '&quot;') + '">' +
          (libelles[cle + '|' + val] || val).replace(/</g, '&lt;') + ' <span aria-hidden="true">✕</span><span class="visuel-masque"> — retirer ce filtre</span></button>');
      });
    });
    if (prixActif()) h.push('<button type="button" class="fl-pastille" data-prix>' + eurosRond(etat.pmin) + ' – ' + eurosRond(etat.pmax) + ' <span aria-hidden="true">✕</span></button>');
    actifs.innerHTML = h.join('');
    actifs.hidden = !h.length;
  }

  // ---- Adresse : ?temp=negative&marque=Infrico&prix=2000-6000&tri=prix-desc --
  var CLES_URL = ['tri', 'prix'];
  function url() {
    if (!window.history || !history.replaceState) return;
    var u = new URL(location.href);
    Object.keys(etat.f).forEach(function (cle) { CLES_URL.indexOf(cle) < 0 && CLES_URL.push(cle); });
    CLES_URL.forEach(function (k) { u.searchParams.delete(k); });
    Object.keys(etat.f).forEach(function (cle) { if (etat.f[cle].length) u.searchParams.set(cle, etat.f[cle].join(',')); });
    if (prixActif()) u.searchParams.set('prix', Math.round(etat.pmin) + '-' + Math.round(etat.pmax));
    if (tri.value !== 'prix-asc') u.searchParams.set('tri', tri.value);
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  }
  function lireUrl() {
    var q = new URLSearchParams(location.search);
    var connues = {};
    [].forEach.call(racine.querySelectorAll('.fl-opt'), function (b) { connues[b.dataset.f + '|' + b.dataset.v] = 1; });
    q.forEach(function (val, cle) {
      if (cle === 'tri') { if (tri.querySelector('option[value="' + val + '"]')) tri.value = val; return; }
      if (cle === 'prix') {
        var m = /^(\\d+)-(\\d+)$/.exec(val);
        if (m) { etat.pmin = Math.max(D.pmin, +m[1]); etat.pmax = Math.min(D.pmax, +m[2]); }
        return;
      }
      val.split(',').forEach(function (v) {
        if (!connues[cle + '|' + v]) return;
        (etat.f[cle] = etat.f[cle] || []).push(v);
      });
    });
    if (pminI) { pminI.value = etat.pmin; pmaxI.value = etat.pmax; bornes(); }
  }

  // ---- Interactions ----------------------------------------------------------
  function basculer(cle, val) {
    var l = etat.f[cle] = etat.f[cle] || [];
    var i = l.indexOf(val);
    if (i >= 0) l.splice(i, 1); else l.push(val);
    if (!l.length) delete etat.f[cle];
    etat.tout = false;
    appliquer();
  }
  function effacer() {
    etat.f = {}; etat.pmin = D.pmin; etat.pmax = D.pmax; etat.tout = false;
    if (pminI) { pminI.value = D.pmin; pmaxI.value = D.pmax; bornes(); }
    appliquer();
  }
  function bornes() {
    document.getElementById('fl-pmin-t').textContent = eurosRond(etat.pmin);
    document.getElementById('fl-pmax-t').textContent = eurosRond(etat.pmax);
  }

  racine.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !racine.contains(b)) return;
    if (b.classList.contains('fl-opt') || (b.classList.contains('fl-puce') && b.dataset.f)) {
      // Une puce remplace le choix de sa facette ; une option du panneau s'y ajoute.
      if (b.classList.contains('fl-puce')) {
        var deja = (etat.f[b.dataset.f] || []).indexOf(b.dataset.v) >= 0;
        if (deja) basculer(b.dataset.f, b.dataset.v);
        else { etat.f[b.dataset.f] = [b.dataset.v]; etat.tout = false; appliquer(); }
      } else basculer(b.dataset.f, b.dataset.v);
    } else if (b.classList.contains('fl-puce')) effacer();
    else if (b.classList.contains('fl-pastille')) {
      if (b.hasAttribute('data-prix')) { etat.pmin = D.pmin; etat.pmax = D.pmax; if (pminI) { pminI.value = D.pmin; pmaxI.value = D.pmax; bornes(); } appliquer(); }
      else basculer(b.dataset.f, b.dataset.v);
    } else if (b.classList.contains('fl-effacer')) effacer();
    else if (b === plus) { etat.tout = true; appliquer(); }
    else if (b === ouvrir) ouvrirPanneau(true);
    else if (b.classList.contains('fl-fermer') || b === voir) ouvrirPanneau(false);
  });

  // Mobile : le panneau est une feuille plein écran ; ordinateur : une colonne.
  var mq = window.matchMedia('(max-width: 999px)');
  function ouvrirPanneau(on) {
    if (!mq.matches) return;
    panneau.classList.toggle('ouvert', on);
    document.body.classList.toggle('fl-ouvert', on);
    ouvrir.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) panneau.querySelector('.fl-fermer').focus();
    else { ouvrir.focus(); barre.scrollIntoView({ block: 'nearest' }); }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panneau.classList.contains('ouvert')) ouvrirPanneau(false);
  });
  (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function () {
    if (!mq.matches) ouvrirPanneau(false), panneau.classList.remove('ouvert'), document.body.classList.remove('fl-ouvert');
  });

  if (pminI) {
    var minuterie;
    function curseur(e) {
      var a = +pminI.value, b = +pmaxI.value;
      if (a > b) { if (e.target === pminI) pminI.value = a = b; else pmaxI.value = b = a; }
      etat.pmin = a; etat.pmax = b;
      bornes();
      clearTimeout(minuterie);
      minuterie = setTimeout(appliquer, 120);
    }
    pminI.addEventListener('input', curseur);
    pmaxI.addEventListener('input', curseur);
  }
  tri.addEventListener('change', appliquer);
  grille.addEventListener('change', function (e) {
    if (!e.target.classList.contains('pc-version')) return;
    var c = e.target.closest('.pc');
    c._k = +e.target.value;
    appliquer();
  });

  // La barre colle sous l'en-tête, lui-même collant : on mesure sa hauteur.
  var tete = document.querySelector('header.site');
  function hauteur() { racine.style.setProperty('--fl-haut', (tete ? tete.offsetHeight : 0) + 'px'); }
  window.addEventListener('resize', hauteur);
  hauteur();

  window.sodilameCatalogue = { recalculer: appliquer };
  window.sodilameTri = { trier: appliquer };
  window.sodilameFiltres = { tarifs: appliquer };

  lireUrl();
  barre.hidden = false;
  panneau.hidden = false;
  var puces = racine.querySelector('.fl-puces');
  if (puces) puces.hidden = false;
  racine.classList.add('fl-js');
  appliquer();
})();
`;

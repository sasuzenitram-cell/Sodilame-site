// ---------------------------------------------------------------------------
// Cohérence de la boutique /eshop : catalogue, collections, fiches, forfaits.
//
// Le filtrage lui-même vit dans le navigateur ; ce qui peut casser en silence,
// c'est la donnée : un produit sans type de machine devient invisible dès qu'on
// filtre, un slug mal orthographié crée un filtre qui ne renvoie jamais rien.
// Ces cas ne lèvent aucune erreur — d'où ces vérifications.
// ---------------------------------------------------------------------------
import { readFileSync } from 'node:fs';
import {
  produits as tousProduits, produitsPublics as produits, categoriesProduits, categoriesPubliques,
  machinesCatalogue, marquesCatalogue, produitsDeCategorie, ficheSodilame, forfaitDe, etapesForfait,
  urlProduit, urlCollection, produitsNav, totalProduits,
} from '../data/produits.mjs';

// Les fiches sont générées sous /eshop/<collection>/<produit>.
const fichier = (p) => `public${urlProduit(p)}/index.html`;

let ok = 0;
let ko = 0;
const verifier = (nom, cond, detail = '') => {
  if (cond) { ok++; console.log(`  ✓ ${nom}`); }
  else { ko++; console.log(`  ✗ ${nom}${detail ? ' — ' + detail : ''}`); }
};

const slugsMachines = new Set(machinesCatalogue.map((m) => m.slug));
const slugsFamilles = new Set(categoriesProduits.map((c) => c.slug));
const slugsPublics = new Set(categoriesPubliques.map((c) => c.slug));

console.log('\n═══ Données du catalogue ═══');
{
  const sansMachine = produits.filter((p) => !Array.isArray(p.machines) || !p.machines.length);
  verifier(
    'chaque produit déclare au moins un type de machine',
    !sansMachine.length,
    sansMachine.map((p) => p.ref).join(', ')
  );

  const machineInconnue = produits.filter((p) => (p.machines || []).some((m) => !slugsMachines.has(m)));
  verifier(
    'aucun type de machine inconnu',
    !machineInconnue.length,
    machineInconnue.map((p) => `${p.ref}: ${p.machines.join(',')}`).join(' | ')
  );

  const familleInconnue = produits.filter((p) => !slugsPublics.has(p.categorie));
  verifier('chaque produit appartient à une famille connue', !familleInconnue.length,
    familleInconnue.map((p) => p.ref).join(', '));

  verifier('aucun slug de produit en double (forfaits compris)',
    new Set(tousProduits.map((p) => p.slug)).size === tousProduits.length);
  verifier('aucune référence en double (forfaits compris)',
    new Set(tousProduits.map((p) => p.ref)).size === tousProduits.length);

  verifier('chaque marque du filtre a au moins un produit',
    marquesCatalogue.every((m) => produits.some((p) => p.marque === m)),
    marquesCatalogue.join(', '));

  // Un filtre qui ne renvoie jamais rien est un filtre à retirer, pas à garder.
  const machinesVides = machinesCatalogue.filter(
    (m) => !produits.some((p) => (p.machines || []).includes(m.slug))
  );
  verifier('aucun filtre machine ne renvoie zéro produit', !machinesVides.length,
    machinesVides.map((m) => m.slug).join(', '));

  const famillesVides = categoriesPubliques.filter((c) => !produitsDeCategorie(c.slug).length);
  verifier('aucune famille vide', !famillesVides.length, famillesVides.map((c) => c.slug).join(', '));

  // Un produit repris sur une fiche du fabricant doit porter au minimum sa
  // fiche de données de sécurité et une photo : c'est ce qui distingue une
  // donnée vérifiée d'une donnée reconstituée, et le client a le droit de
  // savoir laquelle il lit.
  const verifies = produits.filter((x) => x.fiches);
  verifier(`${verifies.length} références reprises sur les fiches du fabricant`, verifies.length >= 9);
  verifier('chaque référence vérifiée a sa FDS et sa photo',
    verifies.every((x) => x.fiches.securite && x.photo),
    verifies.filter((x) => !(x.fiches.securite && x.photo)).map((x) => x.ref).join(', '));

  // Le lien inverse : un objet `technique` est ce qui autorise la fiche
  // SODILAME. L'un sans l'autre est une incohérence de données — soit on
  // publie une fiche vide, soit on garde des données que personne ne voit.
  verifier('données techniques ⇔ fiche technique du fabricant',
    produits.every((x) => !x.technique || (x.fiches && x.fiches.technique)),
    produits.filter((x) => x.technique && !(x.fiches && x.fiches.technique)).map((x) => x.ref).join(', '));

  const fs = await import('node:fs');
  const manquants = [];
  for (const x of verifies) {
    for (const f of [x.fiches.technique, x.fiches.securite, ficheSodilame(x)]) {
      if (f && !fs.existsSync(`static/assets/fiches/${f}`)) manquants.push(f);
    }
  }
  // La photo se vérifie sur TOUS les produits qui en déclarent une, pas
  // seulement sur les références documentées : un fichier absent ne casse pas
  // le build, il affiche une image morte dans la boutique.
  for (const x of produits) {
    if (x.photo && !fs.existsSync(`static/assets/produits/${x.photo}.jpg`)) manquants.push(x.photo + '.jpg');
  }
  verifier('tous les fichiers référencés existent sur le disque', !manquants.length, manquants.join(', '));

  // Une fiche SODILAME existe pour chaque référence documentée : c'est le
  // document qu'on envoie aux clients, son absence se verrait en clientèle.
  const aFiche = produits.filter((x) => ficheSodilame(x));
  verifier(`${aFiche.length} fiches techniques à la charte SODILAME`, aFiche.length >= 8);

  // Une incompatibilité de matériaux ne doit jamais être une puce de liste
  // noyée dans les caractéristiques : elle a son propre champ, mis en avant.
  const alerte = produits.filter((x) => x.attention);
  verifier(`${alerte.length} mises en garde matériaux déclarées`, alerte.length >= 3);
}

console.log('\n═══ Fiches PDF sur les pages produit ═══');
{
  const fs = await import('node:fs');
  for (const x of produits.filter((y) => y.fiches)) {
    const f = fichier(x);
    let html = '';
    try { html = fs.readFileSync(f, 'utf8'); } catch { /* page absente */ }
    const attendus = [x.fiches.technique, x.fiches.securite, ficheSodilame(x)].filter(Boolean);
    const absents = attendus.filter((f) => !html.includes(f));
    verifier(`${x.ref} : ${attendus.length} PDF liés`, !absents.length, absents.join(', '));
  }
}

console.log('\n═══ Page /eshop/catalogue générée ═══');
{
  let html = '';
  try {
    html = readFileSync('public/eshop/catalogue/index.html', 'utf8');
  } catch {
    console.log('  ✗ page absente — lance `node build.mjs` avant les tests');
    process.exit(1);
  }

  // On cible le motif exact des cartes : `data-produit` seul apparaît aussi
  // dans le sélecteur du script embarqué.
  const cartes = (html.match(/data-produit\s+data-ref="[^"]+"\s+data-prix="[^"]*"\s+data-famille=/g) || []).length;
  verifier(`les ${produits.length} produits sont dans le HTML livré`, cartes === produits.length, `${cartes} trouvés`);

  verifier('la barre de filtres est présente', html.includes('id="barre-filtres"'));
  verifier('elle est masquée tant que le script n’a pas tourné',
    /id="barre-filtres"[^>]*\shidden/.test(html));

  const boutons = (html.match(/data-filtre="/g) || []).length;
  const machinesUtiles = machinesCatalogue.filter((m) => produits.some((p) => (p.machines || []).includes(m.slug)));
  const attendus = categoriesPubliques.length + machinesUtiles.length + marquesCatalogue.length;
  verifier(`${attendus} boutons de filtre`, boutons === attendus, `${boutons} trouvés`);

  for (const c of categoriesPubliques) {
    verifier(`conseil technique présent pour « ${c.nomCourt} »`, html.includes(`data-conseil="${c.slug}"`));
  }

  verifier('plus aucun lien vers les anciennes adresses /produits', !/href="\/produits/.test(html));

  verifier('chaque fiche produit est liée depuis le catalogue',
    produits.every((p) => html.includes(`href="${urlProduit(p)}"`)));
}

console.log('\n═══ Retrait de vente depuis l’administration ═══');
{
  // Décocher « en vente » retire le produit du site. Le mécanisme repose sur
  // quatre pièces qui doivent rester en accord, et dont trois peuvent se
  // désaligner sans que rien ne casse visiblement : le marquage dans le HTML,
  // le pont entre les deux scripts, et la règle CSS qui rend le masquage
  // effectif. On les épingle ici.
  const catalogue = readFileSync('public/eshop/catalogue/index.html', 'utf8');
  const script = readFileSync('static/assets/panier.js', 'utf8');
  const filtres = readFileSync('src/catalogue.mjs', 'utf8');
  const css = readFileSync('static/assets/style.css', 'utf8');

  const sansRef = produits.filter((p) => !catalogue.includes(`data-ref="${p.ref}"`));
  verifier('chaque carte du catalogue porte sa référence', !sansRef.length,
    sansRef.map((p) => p.ref).join(', '));

  verifier('panier.js lit la disponibilité pour masquer les produits',
    script.includes('horsCatalogue') && script.includes('masquerProduits'));

  verifier('le catalogue expose un recalcul au script des prix',
    filtres.includes('window.sodilameCatalogue') && script.includes('window.sodilameCatalogue'));

  verifier('un produit retiré ne peut pas revenir par un filtre',
    filtres.includes('if (!auCatalogue(c)) return false'));

  verifier('les produits retirés sortent aussi du total affiché',
    filtres.includes('if (auCatalogue(c)) total++'));

  // Sans cette règle, `display:grid` l'emporte sur [hidden] et la ligne retirée
  // de la vente reste affichée : le défaut est invisible en relisant le JS.
  verifier('une ligne de conditionnement masquée disparaît vraiment',
    /\.cond-row\[hidden\]\s*\{\s*display:\s*none/.test(css));

  // Chaque fiche doit porter sa référence et son bloc de repli, sinon le retrait
  // masque la carte du catalogue mais laisse la fiche commandable.
  const fichesKo = produits.filter((p) => {
    const f = readFileSync(fichier(p), 'utf8');
    return !f.includes(`data-fiche-ref="${p.ref}"`) || !/class="achat retrait-vente" hidden/.test(f);
  });
  verifier('chaque fiche porte sa référence et son bloc de repli', !fichesKo.length,
    fichesKo.map((p) => p.ref).join(', '));
}

console.log('\n═══ Produits commandés chez le fabricant (champ delai) ═══');
{
  // Les granulés ne sont pas stockés : leur fiche annonce une dizaine de jours.
  // Le risque est une promesse contradictoire — « livré lors de la prochaine
  // tournée » ET « environ 10 jours » sur la même page, ce qui revient à
  // promettre le plus rapide des deux. On épingle donc l'exclusion.
  const fs = await import('node:fs');
  const surCommande = produits.filter((p) => p.delai);
  verifier(`${surCommande.length} référence(s) déclarée(s) sur commande`, surCommande.length >= 3);

  const fautes = [];
  for (const p of surCommande) {
    const f = fichier(p);
    if (!fs.existsSync(f)) { fautes.push(`${p.ref} : page absente`); continue; }
    const h = fs.readFileSync(f, 'utf8');
    if (!h.includes('Livraison comprise dans le prix')) fautes.push(`${p.ref} : livraison comprise absente`);
    if (h.includes('En stock à Saint-Martin-de-Crau')) fautes.push(`${p.ref} : annonce « en stock » à tort`);
    if (h.includes('lors de sa prochaine tournée')) fautes.push(`${p.ref} : promet la tournée à tort`);
  }
  verifier('aucune promesse de stock sur un produit sur commande', !fautes.length, fautes.join(' · '));

  // Et l'inverse : les produits réellement en stock doivent garder la promesse.
  const enStock = produits.find((p) => !p.delai && p.type !== 'machine');
  const hStock = fs.readFileSync(fichier(enStock), 'utf8');
  verifier(`${enStock.ref} garde la livraison offerte et le stock`,
    hStock.includes('sans frais de port dès une unité') && hStock.includes('En stock à Saint-Martin-de-Crau'));
}

console.log('\n═══ Arborescence de la boutique /eshop ═══');
{
  const fs = await import('node:fs');
  const lire = (f) => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } };

  verifier('« catalogue » et « panier » ne sont pas des noms de collection',
    !slugsFamilles.has('catalogue') && !slugsFamilles.has('panier'));

  const accueil = lire('public/eshop/index.html');
  verifier('/eshop existe', !!accueil);
  verifier('/eshop lie chaque collection publique',
    categoriesPubliques.every((c) => accueil.includes(`href="${urlCollection(c.slug)}"`)));
  verifier('/eshop lie le catalogue complet', accueil.includes('href="/eshop/catalogue"'));
  const { rayonsBoutique, collectionsDuRayon, urlRayon } = await import('../data/produits.mjs');
  const { marques } = await import('../data/marques.mjs');
  // Rayon Préparation ajouté le 04/12/2026 (pétrins, machines à chantilly).
  verifier('8 rayons : Froid, Cuisson, Fours, Préparation, Laverie, Buanderie, Extraction, Consommables',
    rayonsBoutique.map((r) => r.nom).join(',') === 'Froid,Cuisson,Fours,Préparation,Laverie,Buanderie,Extraction,Consommables');
  verifier('chaque collection publique appartient à un rayon',
    categoriesPubliques.every((c) => rayonsBoutique.some((r) => r.slug === c.rayon)),
    categoriesPubliques.filter((c) => !rayonsBoutique.some((r) => r.slug === c.rayon)).map((c) => c.slug).join(', '));
  verifier('aucun rayon ne porte le nom d’une collection, ni « catalogue » ni « panier »',
    rayonsBoutique.every((r) => !slugsFamilles.has(r.slug) && !['catalogue', 'panier'].includes(r.slug)));
  verifier('les marques citées par les rayons existent',
    rayonsBoutique.every((r) => r.marques.every((m) => marques.some((x) => x.slug === m))));
  verifier('/eshop lie chaque rayon', rayonsBoutique.every((r) => accueil.includes(`href="${urlRayon(r.slug)}"`)));
  const rayonsVides = rayonsBoutique.filter((r) => !collectionsDuRayon(r.slug).length);
  verifier(`${rayonsVides.length} rayons sans produit en ligne : pages présentes, hors index`,
    rayonsVides.every((r) => /noindex/.test(fs.readFileSync(`public${urlRayon(r.slug)}/index.html`, 'utf8'))));
  verifier('les rayons en ligne listent leurs catégories',
    rayonsBoutique.filter((r) => collectionsDuRayon(r.slug).length).every((r) => {
      const h = fs.readFileSync(`public${urlRayon(r.slug)}/index.html`, 'utf8');
      return collectionsDuRayon(r.slug).every((c) => h.includes(`href="${urlCollection(c.slug)}"`)) && !/noindex/.test(h);
    }));

  for (const c of categoriesPubliques) {
    const h = lire(`public${urlCollection(c.slug)}/index.html`);
    const liste = produitsDeCategorie(c.slug);
    verifier(`collection ${c.slug} : ${liste.length} fiches liées`,
      !!h && liste.every((p) => h.includes(`href="${urlProduit(p)}"`)));
  }

  verifier('/eshop/panier existe et n’est pas indexée',
    /noindex/.test(lire('public/eshop/panier/index.html')));

  // Aucune page générée ne doit encore pointer vers l'ancienne boutique : les
  // 301 rattrapent les liens externes, pas nos propres liens.
  const pagesHtml = [];
  const parcourir = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const f = `${d}/${e.name}`;
      if (e.isDirectory()) parcourir(f);
      else if (e.name.endsWith('.html')) pagesHtml.push(f);
    }
  };
  parcourir('public');
  const anciens = pagesHtml.filter((f) => /href="\/produits(?:[/?"#])/.test(lire(f)));
  verifier('aucun lien interne vers /produits', !anciens.length, anciens.slice(0, 5).join(', '));
  verifier('l’ancien dossier /produits n’est plus généré', !fs.existsSync('public/produits'));

  verifier('menu et pied de page pointent vers la boutique',
    produitsNav.every((n) => n.url.startsWith('/eshop/')) && /href="\/eshop\/panier"/.test(accueil));

  const plan = lire('public/plan-du-site/index.html');
  verifier('le plan du site liste chaque fiche publique',
    produits.every((p) => plan.includes(`href="${urlProduit(p)}"`)));

  const sitemap = lire('public/sitemap.xml');
  verifier('le sitemap contient les collections et pas le panier',
    categoriesPubliques.every((c) => sitemap.includes(`/eshop/${c.slug}</loc>`)) && !sitemap.includes('/eshop/panier</loc>'));
}

console.log('\n═══ Forfaits de livraison, d’installation et de mise en service ═══');
{
  const fs = await import('node:fs');
  const machines = produits.filter((p) => p.type === 'machine');
  const forfaits = tousProduits.filter((p) => p.type === 'forfait');

  verifier(`${machines.length} machines en ligne`, machines.length >= 7);
  verifier('chaque machine a exactement un forfait',
    machines.every((m) => forfaitDe(m) && forfaits.filter((f) => f.pour === m.ref).length === 1),
    machines.filter((m) => !forfaitDe(m)).map((m) => m.ref).join(', '));
  verifier('aucun forfait sans machine', forfaits.every((f) => machines.some((m) => m.forfait === f.ref)));
  verifier('les forfaits sont absents des listes publiques',
    !produits.some((p) => p.type === 'forfait') && !categoriesPubliques.some((c) => c.slug === 'forfaits'));
  verifier('les forfaits ne comptent pas dans le total affiché', totalProduits === produits.length);
  verifier('aucune page de forfait générée', !fs.existsSync('public/eshop/forfaits'));
  // Les forfaits sont « marque SODILAME » : ils ne doivent pas à eux seuls
  // faire apparaître un bouton de filtre (le sel, lui, est bien un produit SODILAME).
  verifier('le filtre des marques ne compte que les produits publics',
    marquesCatalogue.join() === [...new Set(produits.map((p) => p.marque))].sort().join());

  const fautes = [];
  for (const m of machines) {
    const h = fs.readFileSync(fichier(m), 'utf8');
    const f = forfaitDe(m);
    if (!h.includes(`data-forfait-ref="${f.ref}"`)) fautes.push(`${m.ref} : bouton sans forfait`);
    if (!h.includes(`data-forfait-de="${f.ref}"`)) fautes.push(`${m.ref} : ligne forfait absente`);
    if (!etapesForfait.every((e) => h.includes(e.replace(/’/g, '’')))) fautes.push(`${m.ref} : étapes incomplètes`);
    // Une machine n'est ni « en stock » ni « livrée sans frais dès une unité ».
    if (h.includes('En stock à Saint-Martin-de-Crau')) fautes.push(`${m.ref} : annonce « en stock »`);
    if (h.includes('dès une unité')) fautes.push(`${m.ref} : promet la livraison offerte`);
    if (/"availability":"https:\/\/schema.org\/InStock"/.test(h)) fautes.push(`${m.ref} : InStock dans le balisage`);
  }
  verifier('chaque fiche machine porte son forfait et rien d’autre', !fautes.length, fautes.join(' · '));

  // Le serveur recalcule les forfaits : c'est la seule défense qui compte.
  const api = fs.readFileSync('api/commande.js', 'utf8');
  verifier('le serveur ignore les forfaits envoyés par le navigateur',
    /if \(officiel\.estForfait\) continue;/.test(api));
  verifier('le serveur ajoute le forfait derrière chaque machine, à la même quantité',
    /FORFAITS\.get\(officiel\.forfait\)/.test(api) && /lignes\.push\(\{ \.\.\.f, qte,/.test(api));

  const js = fs.readFileSync('static/assets/panier.js', 'utf8');
  verifier('le panier synchronise les forfaits à chaque lecture et écriture',
    (js.match(/synchroForfaits\(/g) || []).length >= 3);
  verifier('le panier n’envoie pas les lignes de forfait', /lire\(\)\.filter\(function \(l\) \{ return !l\.pour; \}\)/.test(js));
}

console.log('\n═══ Sélection Miele Professional ═══');
{
  const fs = await import('node:fs');
  const { refsMieleManquantes, produitsMiele } = await import('../data/miele.mjs');
  const { tarifMiele } = await import('../data/miele-tarif.mjs');

  verifier('toutes les références Miele sont au tarif généré', !refsMieleManquantes.length, refsMieleManquantes.join(', '));

  // Le tarif généré ne doit porter que des données publiables : un champ de
  // plus, c'est peut-être le prix d'achat qui fuit sur le site.
  const autorises = new Set(['prix', 'ean', 'fiche', 'description']);
  const champs = new Set(Object.values(tarifMiele).flatMap((t) => Object.keys(t)));
  verifier('le tarif généré ne contient que prix public, EAN, fiche et descriptif',
    [...champs].every((c) => autorises.has(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/miele-tarif.mjs', 'utf8');
  verifier('aucune trace de prix de revient dans le tarif généré', !/cost|revient|achat -|-33/i.test(brut.split('\n').filter((l) => !l.startsWith('//')).join('\n')));

  const conds = produitsMiele.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions Miele, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque version a sa fiche produit Miele', conds.every(({ c }) => /^https:\/\/media\.miele\.com\//.test(c.ficheMiele || '')));
  verifier('chaque libellé de version tient dans 80 caractères (limite du serveur)', conds.every(({ c }) => c.label.length <= 80),
    conds.filter(({ c }) => c.label.length > 80).map(({ c }) => c.label).join(' | '));
  verifier('aucun libellé de version en double dans une fiche',
    produitsMiele.every((p) => new Set(p.conditionnements.map((c) => c.label)).size === p.conditionnements.length));

  // Décision de la direction (28/10/2026) : ni lave-verres, ni machines à capot
  // Miele (ces machines sont vendues en Winterhalter).
  verifier('ni lave-verres ni machine à capot Miele en ligne',
    !produits.some((p) => p.marque.startsWith('Miele') && (/^PTD 70?1\b|^PTD 901/.test(p.ref) || /lave-verres frontal|à capot/i.test(p.nom))));

  const fautes = [];
  for (const p of produitsMiele) {
    const h = fs.readFileSync(fichier(p), 'utf8');
    if (!h.includes('media.miele.com')) fautes.push(`${p.ref} : lien fiche Miele absent`);
    if (p.conditionnements.some((c) => c.ean) && !h.includes('"gtin13"')) fautes.push(`${p.ref} : gtin13 absent`);
    if (p.type !== 'machine' && h.includes('En stock à Saint-Martin-de-Crau')) fautes.push(`${p.ref} : annonce un stock`);
    if (p.type !== 'machine' && h.includes('lors de sa prochaine tournée')) fautes.push(`${p.ref} : promet la tournée`);
  }
  verifier('fiches Miele : lien fabricant, GTIN, et aucune promesse de stock', !fautes.length, fautes.slice(0, 6).join(' · '));
  verifier('chaque fiche Miele a sa photo', produitsMiele.every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)),
    produitsMiele.filter((p) => !p.photo).map((p) => p.ref).join(', '));
  const avec3d = produitsMiele.filter((p) => p.vue3d);
  verifier(`${avec3d.length} vues 3D, toutes lues chez Miele (media.miele.com)`,
    avec3d.length > 0 && avec3d.every((p) => /^https:\/\/media\.miele\.com\/.+\.glb$/.test(p.vue3d.glb)));
  verifier('le lecteur 3D est servi depuis nos fichiers', fs.existsSync('static/assets/vendor/model-viewer-4.0.0.min.js'));
  const f3d = fs.readFileSync(fichier(avec3d[0]), 'utf8');
  verifier('la fiche avec vue 3D porte le bouton et le crédit Miele', f3d.includes('vue3d-btn') && f3d.includes('© Miele'));
}

console.log('\n═══ Sélection RATIONAL ═══');
{
  const fs = await import('node:fs');
  const { refsRationalManquantes, produitsRational } = await import('../data/rational.mjs');
  const { tarifRational } = await import('../data/rational-tarif.mjs');
  const { photosRational, fichesRational } = await import('../data/rational-visuels.mjs');

  verifier('toutes les références RATIONAL sont au tarif généré', !refsRationalManquantes.length, refsRationalManquantes.join(', '));
  // Prix public et libellé, rien d'autre : un champ de plus, c'est peut-être
  // le prix d'achat qui fuit sur le site.
  const champs = new Set(Object.values(tarifRational).flatMap((t) => Object.keys(t)));
  verifier('le tarif RATIONAL généré ne contient que prix public et libellé', [...champs].every((c) => ['prix', 'libelle'].includes(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/rational-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de prix de revient dans le tarif RATIONAL', !/cost|revient|achat|-39|remise/i.test(brut));

  const conds = produitsRational.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions RATIONAL, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence RATIONAL et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  verifier('aucun libellé de version en double dans une fiche',
    produitsRational.every((p) => new Set(p.conditionnements.map((c) => c.label)).size === p.conditionnements.length));
  verifier('ni gaz naturel L ni 20-2/1 dans la sélection (décision du 30/10/2026)',
    !Object.values(tarifRational).some((t) => /GAZ NATUREL L\b|20-2\/1 VERSION/.test(t.libelle)));

  const machines = produitsRational.filter((p) => p.type === 'machine');
  verifier(`${machines.length} machines RATIONAL, chacune avec sa fiche technique d'origine`,
    machines.length >= 13 && machines.every((p) => p.conditionnements.every((c) => c.ficheFabricant && fs.existsSync(`static${c.ficheFabricant}`))));
  verifier('les fiches techniques RATIONAL sont des PDF',
    Object.values(fichesRational).every((f) => fs.readFileSync(`static/assets/fiches/${f}`).subarray(0, 5).toString() === '%PDF-'));
  verifier('chaque fiche RATIONAL a sa photo', produitsRational.every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)),
    produitsRational.filter((p) => !p.photo).map((p) => p.ref).join(', '));
  // Photos sans métadonnées : pas de segment EXIF.
  verifier('photos RATIONAL sans métadonnées EXIF',
    Object.values(photosRational).every((f) => !fs.readFileSync(`static/assets/produits/${f}.jpg`).includes('Exif')));

  const fautes = [];
  for (const p of produitsRational) {
    const h = fs.readFileSync(fichier(p), 'utf8');
    if (!h.includes('© RATIONAL')) fautes.push(`${p.ref} : crédit absent`);
    if (p.type === 'machine' && !h.includes('/assets/fiches/rational/')) fautes.push(`${p.ref} : fiche technique absente`);
    if (p.type !== 'machine' && h.includes('En stock à Saint-Martin-de-Crau')) fautes.push(`${p.ref} : annonce un stock`);
    if (p.type !== 'machine' && h.includes('lors de sa prochaine tournée')) fautes.push(`${p.ref} : promet la tournée`);
  }
  verifier('fiches RATIONAL : crédit, fiche technique, et aucune promesse de stock', !fautes.length, fautes.slice(0, 6).join(' · '));
  const l = fs.readFileSync(fichier(produitsRational.find((p) => p.ref === 'iVario Pro L')), 'utf8');
  verifier('iVario Pro L : une fiche technique par variante, sans doublon',
    (l.match(/href="[^"]+fiche-technique-rational\.pdf"/g) || []).length === 2 && l.includes('sur soubassement'));
  verifier('chaque machine RATIONAL a son forfait', machines.every((m) => forfaitDe(m)));
  // Grille de la direction du 30/10/2026 : 6 et 10 niveaux 550 €, 20 niveaux 850 €, iVario 750 € ;
  // iCombi Pro XS 350 € (03/12/2026).
  const attendu = (m) => (/^iVario/.test(m.ref) ? 750 : /XS/.test(m.ref) ? 350 : /20-/.test(m.ref) ? 850 : 550);
  const ecarts = machines.filter((m) => forfaitDe(m)?.conditionnements[0].prix !== attendu(m));
  verifier('forfaits RATIONAL conformes à la grille (350 / 550 / 850 / 750 € HT)', !ecarts.length, ecarts.map((m) => m.ref).join(', '));
}

console.log('\n═══ Sélection Foster ═══');
{
  const fs = await import('node:fs');
  const { refsFosterManquantes, produitsFoster } = await import('../data/foster.mjs');
  const { tarifFoster } = await import('../data/foster-tarif.mjs');
  const { visuelsFoster } = await import('../data/foster-visuels.mjs');

  verifier('toutes les références Foster sont au tarif généré', !refsFosterManquantes.length, refsFosterManquantes.join(', '));
  const champs = new Set(Object.values(tarifFoster).flatMap((t) => Object.keys(t)));
  verifier('le tarif Foster généré ne contient que prix public et libellé', [...champs].every((c) => ['prix', 'libelle'].includes(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/foster-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de prix de revient dans le tarif Foster', !/cost|revient|achat|-50|remise|éco-participation/i.test(brut));

  const conds = produitsFoster.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions Foster, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence Foster et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  verifier('aucun libellé de version en double dans une fiche',
    produitsFoster.every((p) => new Set(p.conditionnements.map((c) => c.label)).size === p.conditionnements.length));
  verifier('ni gamme Xtra ni version sans groupe dans la sélection (décision du 30/10/2026)',
    !Object.values(tarifFoster).some((t) => /^XR\d|SANS GROUPE|-SG\b/.test(t.libelle)));

  const machines = produitsFoster.filter((p) => p.type === 'machine');
  verifier(`${machines.length} machines Foster, chacune avec sa photo`,
    machines.length >= 23 && machines.every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)),
    machines.filter((p) => !p.photo).map((p) => p.ref).join(', '));
  verifier('photos Foster sans métadonnées EXIF',
    Object.values(visuelsFoster).filter((v) => v.photo).every((v) => !fs.readFileSync(`static/assets/produits/${v.photo}.jpg`).includes('Exif')));
  const liens = conds.flatMap(({ c }) => [c.ficheFabricant, c.etiquetteEnergie]).filter(Boolean);
  verifier('documents Foster : uniquement des liens vers fosterrefrigerator.com',
    liens.length > 40 && liens.every((u) => /^https:\/\/www\.fosterrefrigerator\.com\/Files\/Product%20assets\/[^\s"<>]+\.pdf$/.test(u)));
  verifier('chaque machine Foster a un document du fabricant', machines.every((p) => p.conditionnements.every((c) => c.ficheFabricant)));
  // Étiquette énergie : obligatoire pour les armoires et meubles bas de stockage.
  const g3 = conds.filter(({ c }) => /^4[13]-/.test(c.refFabricant));
  verifier(`étiquette énergie sur les ${g3.length} versions EcoPro G3`, g3.length === 24 && g3.every(({ c }) => c.etiquetteEnergie));

  const fautes = [];
  for (const p of produitsFoster) {
    const h = fs.readFileSync(fichier(p), 'utf8');
    if (p.photo && !h.includes('© Foster')) fautes.push(`${p.ref} : crédit absent`);
    if (p.type === 'machine' && !h.includes('fosterrefrigerator.com/Files/')) fautes.push(`${p.ref} : document absent`);
    if (p.conditionnements.some((c) => c.etiquetteEnergie) && !h.includes('Étiquette énergie')) fautes.push(`${p.ref} : étiquette absente`);
    if (p.type !== 'machine' && h.includes('En stock à Saint-Martin-de-Crau')) fautes.push(`${p.ref} : annonce un stock`);
    if (p.type !== 'machine' && h.includes('lors de sa prochaine tournée')) fautes.push(`${p.ref} : promet la tournée`);
  }
  verifier('fiches Foster : crédit, documents, étiquette, et aucune promesse de stock', !fautes.length, fautes.slice(0, 6).join(' · '));
  verifier('chaque machine Foster a son forfait', machines.every((m) => forfaitDe(m)));
  // Grille de la direction du 30/10/2026 : armoire 1 porte 150 €, 2 portes 250 €, table 150 €, cellule 150 €,
  // armoire à chariots 750 €.
  const attendu = (m) => (m.categorie === 'armoires-a-chariots' ? 750 : ['EP1440H', 'EP1440L'].includes(m.ref) ? 250 : 150);
  const ecarts = machines.filter((m) => forfaitDe(m)?.conditionnements[0].prix !== attendu(m));
  verifier('forfaits Foster conformes à la grille (150 / 250 / 750 € HT)', !ecarts.length, ecarts.map((m) => m.ref).join(', '));
}

console.log('\n═══ Sélection Infrico ═══');
{
  const fs = await import('node:fs');
  const { refsInfricoManquantes, produitsInfrico } = await import('../data/infrico.mjs');
  const { tarifInfrico } = await import('../data/infrico-tarif.mjs');
  const { photosInfrico } = await import('../data/infrico-visuels.mjs');

  verifier('toutes les références Infrico sont au tarif généré', !refsInfricoManquantes.length, refsInfricoManquantes.join(', '));
  const champs = new Set(Object.values(tarifInfrico).flatMap((t) => Object.keys(t)));
  verifier('le tarif Infrico généré ne contient que prix public et libellé', [...champs].every((c) => ['prix', 'libelle'].includes(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/infrico-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de prix de revient dans le tarif Infrico', !/cost|revient|achat|-50|remise/i.test(brut));

  const conds = produitsInfrico.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions Infrico, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence Infrico et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  verifier('aucun libellé de version en double dans une fiche',
    produitsInfrico.every((p) => new Set(p.conditionnements.map((c) => c.label)).size === p.conditionnements.length));
  // Décision du 30/10/2026 : pas de machines à glaçons Infrico (Codigel, Hoshizaki ou Scotsman à venir), pas d'iLine.
  verifier('ni machine à glaçons ni gamme iLine Infrico dans la sélection',
    !conds.some(({ c }) => /^(FH|IM\d|IAG|IABT)/.test(c.refFabricant) && !/^HF/.test(c.refFabricant)));
  verifier('aucun libellé du tarif (traduit de l’espagnol) affiché sur les fiches',
    produitsInfrico.every((p) => !/REFRIGERACI|CONGELACI|ARMARIO|MESA |BAJA TEMP/i.test(JSON.stringify([p.nom, p.resume, p.description, p.caracteristiques, p.conditionnements.map((c) => c.label)]))));

  verifier(`${produitsInfrico.length} fiches Infrico, chacune avec sa photo`,
    produitsInfrico.length >= 60 && produitsInfrico.every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)),
    produitsInfrico.filter((p) => !p.photo).map((p) => p.ref).join(', '));
  verifier('photos Infrico sans métadonnées EXIF',
    Object.values(photosInfrico).every((f) => !fs.readFileSync(`static/assets/produits/${f}.jpg`).includes('Exif')));
  const liens = conds.map(({ c }) => c.ficheFabricant).filter(Boolean);
  verifier('documents Infrico : uniquement des liens vers infricodocuments.com',
    liens.length > 150 && liens.every((u) => /^https:\/\/infricodocuments\.com\/[\w./%()-]+\.pdf$/.test(u)));

  const fautes = [];
  for (const p of produitsInfrico) {
    const h = fs.readFileSync(fichier(p), 'utf8');
    if (!h.includes('© Infrico')) fautes.push(`${p.ref} : crédit absent`);
    if (p.conditionnements.some((c) => c.ficheFabricant) && !h.includes('infricodocuments.com')) fautes.push(`${p.ref} : document absent`);
  }
  verifier('fiches Infrico : crédit et documents', !fautes.length, fautes.slice(0, 6).join(' · '));
  const machines = produitsInfrico.filter((p) => p.type === 'machine');
  verifier('chaque machine Infrico a son forfait', machines.every((m) => forfaitDe(m)));
  // Grille de la direction du 30/10/2026 : 2 portes 250 €, le reste 150 €.
  const deux = ['AGB 1302', 'AGB 1402', 'AGN 602', 'AN 902 PAST', 'AGB 1402 PAST', 'AEX 1000', 'NEC1002RV', 'NEC1002FV'];
  const ecarts = machines.filter((m) => forfaitDe(m)?.conditionnements[0].prix !== (deux.includes(m.ref) ? 250 : 150));
  verifier('forfaits Infrico conformes à la grille (150 / 250 € HT)', !ecarts.length, ecarts.map((m) => m.ref).join(', '));
}

console.log('\n═══ Sélection ITV (CODIGEL) ═══');
{
  const fs = await import('node:fs');
  const { refsCodigelManquantes, produitsCodigel } = await import('../data/codigel.mjs');
  const { tarifCodigel } = await import('../data/codigel-tarif.mjs');
  const { photosCodigel } = await import('../data/codigel-visuels.mjs');

  verifier('toutes les références CODIGEL sont au tarif généré', !refsCodigelManquantes.length, refsCodigelManquantes.join(', '));
  const champs = new Set(Object.values(tarifCodigel).flatMap((t) => Object.keys(t)));
  verifier('le tarif CODIGEL généré ne contient que des données publiques',
    [...champs].every((c) => ['prix', 'libelle', 'fiche', 'ean', 'eco'].includes(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/codigel-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de prix de revient dans le tarif CODIGEL', !/cost|revient|achat|-\s?50\s?%|remise|\d+\s?%/i.test(brut));

  const conds = produitsCodigel.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions ITV, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence ITV et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  verifier('aucun libellé de version en double dans une fiche',
    produitsCodigel.every((p) => new Set(p.conditionnements.map((c) => c.label)).size === p.conditionnements.length));
  // Décision du 30/10/2026 : l'éco-participation DEEE est affichée avec le prix.
  const machines = produitsCodigel.filter((p) => p.type === 'machine');
  verifier('chaque machine ITV porte son éco-participation',
    machines.every((m) => m.conditionnements.every((c) => typeof c.ecoPart === 'number' && c.ecoPart > 0 && c.ecoPart < c.prix / 20)));
  verifier('ni refroidissement par eau ni tête de production dans la sélection',
    !conds.some(({ c }) => /\dE(-|$)|^(SCALA|NG|MAC|KITCHEN)/.test(c.refFabricant)), conds.map(({ c }) => c.refFabricant).join(','));
  verifier('aucun libellé du tarif (en majuscules) affiché sur les fiches',
    produitsCodigel.every((p) => !/MACHINE À GLAÇONS|DE MARQUE|PROD\. \(/.test(JSON.stringify([p.nom, p.resume, p.description, p.caracteristiques, p.conditionnements.map((c) => c.label)]))));

  verifier(`${produitsCodigel.length} fiches ITV, chacune avec sa photo`,
    produitsCodigel.every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)),
    produitsCodigel.filter((p) => !p.photo).map((p) => p.ref).join(', '));
  verifier('photos ITV sans métadonnées EXIF',
    Object.values(photosCodigel).every((f) => !fs.readFileSync(`static/assets/produits/${f}.jpg`).includes('Exif')));
  const liens = conds.map(({ c }) => c.ficheFabricant).filter(Boolean);
  verifier('fiches techniques ITV : uniquement des PDF du serveur CODIGEL',
    liens.length > 40 && liens.every((u) => /^https:\/\/cdnapi\.interactiv-database\.fr\/[\w/.-]+\.pdf$/.test(u)));

  const fautes = [];
  for (const p of produitsCodigel) {
    const h = fs.readFileSync(fichier(p), 'utf8');
    if (!h.includes('© ITV')) fautes.push(`${p.ref} : crédit absent`);
    if (p.type === 'machine' && !h.includes('éco-part.')) fautes.push(`${p.ref} : éco-participation absente`);
  }
  verifier('fiches ITV : crédit et éco-participation affichés', !fautes.length, fautes.slice(0, 6).join(' · '));
  verifier('chaque machine ITV a son forfait de 150 € HT (grille du froid)',
    machines.length === 7 && machines.every((m) => forfaitDe(m)?.conditionnements[0].prix === 150));
  verifier('les accessoires ITV sont sur commande, sans forfait',
    produitsCodigel.filter((p) => p.type !== 'machine').every((p) => p.surCommande && !forfaitDe(p)));
}

console.log('\n═══ Sélection Gamko ═══');
{
  const fs = await import('node:fs');
  const { refsGamkoManquantes, produitsGamko } = await import('../data/gamko.mjs');
  const { tarifGamko } = await import('../data/gamko-tarif.mjs');
  const { visuelsGamko } = await import('../data/gamko-visuels.mjs');

  verifier('toutes les références Gamko sont au tarif généré', !refsGamkoManquantes.length, refsGamkoManquantes.join(', '));
  const champs = new Set(Object.values(tarifGamko).flatMap((t) => Object.keys(t)));
  verifier('le tarif Gamko généré ne contient que des données publiques', [...champs].every((c) => ['prix', 'libelle', 'eco'].includes(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/gamko-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de prix de revient dans le tarif Gamko', !/cost|revient|achat|remise|\d+\s?%/i.test(brut));

  const conds = produitsGamko.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions Gamko, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence Gamko et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  verifier('aucun libellé du tarif (en majuscules) affiché sur les fiches',
    produitsGamko.every((p) => !/DE MARQUE|REFROIDISSEUR DE|VITRINE BOISSONS|PTES/.test(JSON.stringify([p.nom, p.resume, p.description, p.caracteristiques, p.conditionnements.map((c) => c.label)]))));
  // Décision du 09/11/2026 : ni E3 sans groupe, ni machines à glaçons Gamko (ITV en boutique).
  verifier('ni E3 sans groupe ni machine à glaçons Gamko', !conds.some(({ c }) => /VS(CS)?84$|^GS\d|^G\d{3}SB/.test(c.refFabricant)));
  const machines = produitsGamko.filter((p) => p.type === 'machine');
  verifier('chaque machine Gamko porte son éco-participation',
    machines.every((m) => m.conditionnements.every((c) => typeof c.ecoPart === 'number' && c.ecoPart > 0 && c.ecoPart < c.prix / 20)));
  const sansPhoto = produitsGamko.filter((p) => !p.photo).map((p) => p.ref);
  verifier('fiches Gamko sans photo : seulement les options E3 et le module plonge', sansPhoto.every((r) => ['Options E3', 'XCB'].includes(r)), sansPhoto.join(', '));
  verifier('photos Gamko présentes et sans EXIF',
    produitsGamko.filter((p) => p.photo).every((p) => fs.existsSync(`static/assets/produits/${p.photo}.jpg`) && !fs.readFileSync(`static/assets/produits/${p.photo}.jpg`).includes('Exif')));
  const liens = conds.flatMap(({ c }) => [c.ficheFabricant, c.etiquetteEnergie]).filter(Boolean);
  verifier('documents Gamko : uniquement des liens gamko.com',
    liens.length > 100 && liens.every((u) => u.startsWith('https://www.gamko.com/')));
  // Grille du froid (09/11/2026).
  const deux = ['Maxiglass 250', 'Maxiglass 275', 'Maxiglass 315', 'Maxiglass 500 haute', 'XC1000', 'XC1350', 'XC1700 / XC2200', 'XCB'];
  const ecarts = machines.filter((m) => forfaitDe(m)?.conditionnements[0].prix !== (deux.includes(m.ref) ? 250 : 150));
  verifier('forfaits Gamko conformes à la grille (150 / 250 € HT)', !ecarts.length, ecarts.map((m) => m.ref).join(', '));
  verifier('options Gamko sur commande, sans forfait', produitsGamko.filter((p) => p.type !== 'machine').every((p) => p.surCommande && !forfaitDe(p)));
}

console.log('\n═══ Sélection Winterhalter ═══');
{
  const fs = await import('node:fs');
  const { produitsWinterhalter, versionsSansPrix, articlesLessivielsWinterhalter } = await import('../data/winterhalter.mjs');
  const { tarifWinterhalter } = await import('../data/winterhalter-tarif.mjs');
  const { photosWinterhalter } = await import('../data/winterhalter-visuels.mjs');

  verifier('toutes les versions Winterhalter ont un prix lu dans le tarif', !versionsSansPrix.length, versionsSansPrix.join(', '));
  verifier('le tarif Winterhalter généré ne contient que des montants',
    Object.values(tarifWinterhalter).every((x) => Number.isInteger(x) && x > 0));
  const brut = fs.readFileSync('data/winterhalter-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de prix d’achat dans le tarif Winterhalter', !/cost|revient|achat|remise|\d+\s?%/i.test(brut));

  const conds = produitsWinterhalter.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions Winterhalter, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence Winterhalter et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  // Prix composés : machine + options, deux montants du tarif.
  const prixDe = (ref) => conds.find(({ c }) => c.refFabricant === ref)?.c.prix;
  const T = tarifWinterhalter;
  verifier('UC-M Energy + adoucisseur = UC-M + UC-ERG_10 + UC-WAUF_10',
    prixDe('UC-M Energy + adoucisseur') === T['UC-M'] + T['UC-ERG_10'] + T['UC-WAUF_10']);
  verifier('hors sélection absents : avancement, tunnels, PT Utensil, Ver’net',
    !conds.some(({ c }) => /^(CTR|MTR|MTF|STR)|Utensil|Ver.?net|PT-A_75/i.test(c.refFabricant)));

  const machines = produitsWinterhalter.filter((p) => p.type === 'machine');
  // Grille de la direction (09/11/2026).
  const grille = { 'UC-S': 350, 'UC-M': 350, 'UC-L': 350, 'UC-XL': 350, 'UC Excellence': 350, 'GS 630': 350,
    'PT-M': 550, 'PT-L': 550, 'PT-XL': 550, 'UF-M': 750, 'UF-L': 750, 'UF-XL': 750,
    'MonoMatik 3': 750, 'DuoMatik 3': 750, 'AT Excellence': 750, 'BiBloc Compact': 750, 'Pack CARSAT': 750 };
  const ecarts = machines.filter((m) => forfaitDe(m)?.conditionnements[0].prix !== grille[m.ref]);
  verifier(`forfaits Winterhalter conformes à la grille (${machines.length} machines)`,
    machines.length === Object.keys(grille).length && !ecarts.length, ecarts.map((m) => m.ref).join(', '));
  verifier('options et consommables Winterhalter sur commande, sans forfait',
    produitsWinterhalter.filter((p) => p.type !== 'machine').every((p) => p.surCommande && !forfaitDe(p)));
  verifier('lave-ustensiles et traitement de l’eau dans le rayon Laverie',
    ['lave-ustensiles', 'traitement-eau-laverie'].every((s) => categoriesPubliques.find((c) => c.slug === s)?.rayon === 'laverie'));

  // BiBloc Compact : pas de visuel exploitable (seule image : celle du tarif, cotée).
  verifier('chaque fiche Winterhalter a sa photo (sauf BiBloc), sans EXIF',
    produitsWinterhalter.filter((p) => p.ref !== 'BiBloc Compact').every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)
      && !fs.readFileSync(`static/assets/produits/${p.photo}.jpg`).includes('Exif')));

  // Pack CARSAT (10/11/2026) : composition du devis type de la direction.
  verifier('pack CARSAT UC-M = UC-M + 2 cannes + AT Excellence-S + BiBloc + 2 paniers (12 395 € HT)',
    prixDe('UC-M pack CARSAT') === T['UC-M'] + T['UC-SL_30'] + T['200V0001'] + T['20006716'] + 2 * T['85000436']
      && prixDe('UC-M pack CARSAT') === 12395);
  const h = fs.readFileSync('public/eshop/lave-vaisselle-professionnel/winterhalter-uc-m-lave-verres-lave-vaisselle-frontal/index.html', 'utf8');
  verifier('les fiches UC renvoient vers le pack CARSAT',
    h.includes('href="/eshop/lave-vaisselle-professionnel/winterhalter-pack-carsat-lave-verres-osmoseur-adoucisseur"'));
  const utilisees = new Set(produitsWinterhalter.map((p) => p.photo));
  verifier('aucune photo Winterhalter inutilisée', Object.values(photosWinterhalter).every((f) => utilisees.has(f)));
  const liens = conds.map(({ c }) => c.ficheFabricant).filter(Boolean);
  verifier('documents Winterhalter : brochures publiques media.winterhalter.com',
    liens.length > 50 && liens.every((u) => u.startsWith('https://media.winterhalter.com/mc/mediabase?assetId=')));

  // Lessiviels déjà en ligne : prix public du tarif 2026 (A15MC : boîte de 25 pastilles, 20 € HT, 03/12/2026).
  const lessiviels = produits.filter((p) => p.marque === 'Winterhalter' && articlesLessivielsWinterhalter[p.ref]);
  verifier(`${lessiviels.length} lessiviels Winterhalter au prix public, avec leur n° d’article`,
    lessiviels.length === Object.keys(articlesLessivielsWinterhalter).length
      && lessiviels.every((p) => p.conditionnements.every((c) => typeof c.prix === 'number' && c.prix > 0 && c.refFabricant)));
  verifier('B220e proposé aussi en bidon de 10 L',
    produits.find((p) => p.marque === 'Winterhalter' && p.ref === 'B220e')?.conditionnements.some((c) => c.label === 'Bidon de 10 L'));
}

console.log('\n═══ Rayon Consommables : arrivée du QR code, filtre par marque ═══');
{
  const fs = await import('node:fs');
  const qr = fs.readFileSync('public/qr/index.html', 'utf8');
  // Demande de la direction du 04/11/2026 : « Commander mes produits lessiviels » mène
  // directement aux consommables.
  verifier('le QR code mène à /eshop/consommables', /class="act produits" href="\/eshop\/consommables"/.test(qr));
  const h = fs.readFileSync('public/eshop/consommables/index.html', 'utf8');
  const conso = categoriesPubliques.filter((c) => c.rayon === 'consommables').flatMap((c) => produitsDeCategorie(c.slug));
  const marquesConso = [...new Set(conso.map((p) => p.marque))];
  verifier(`filtre par marque sur les consommables (${marquesConso.length} marques)`,
    h.includes('id="fl-panneau"') && marquesConso.every((m) => h.includes(`data-f="marque" data-v="${m}"`)));
  verifier('les produits passent avant les catégories sur les consommables',
    h.indexOf('id="catalogue"') > 0 && h.indexOf('id="catalogue"') < h.indexOf('Les catégories'));
}

console.log('\n═══ Froid médical Infrico Medcare ═══');
{
  const fs = await import('node:fs');
  const { refsMedcareManquantes, produitsMedcare } = await import('../data/medcare.mjs');
  const { tarifMedcare } = await import('../data/medcare-tarif.mjs');
  const { photosMedcare } = await import('../data/medcare-visuels.mjs');

  verifier('toutes les références Medcare sont au tarif généré', !refsMedcareManquantes.length, refsMedcareManquantes.join(', '));
  const champs = new Set(Object.values(tarifMedcare).flatMap((t) => Object.keys(t)));
  verifier('le tarif Medcare généré ne contient que des données publiques',
    [...champs].every((c) => ['prix', 'volume', 'niveaux', 'temp'].includes(c)), [...champs].join(', '));
  const brut = fs.readFileSync('data/medcare-tarif.mjs', 'utf8').split('\n').filter((l) => !l.startsWith('//')).join('\n');
  verifier('aucune trace de remise ou de prix d’achat dans le tarif Medcare', !/cost|revient|achat|remise|\d+\s?%/i.test(brut));

  const conds = produitsMedcare.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
  verifier(`${conds.length} versions Medcare, toutes avec un prix public`, conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
  verifier('chaque libellé commence par la référence Infrico et tient dans 80 caractères',
    conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80));
  verifier('toutes les fiches Medcare sont dans la collection Froid médical (rayon Froid)',
    produitsMedcare.every((p) => p.categorie === 'froid-medical') && categoriesPubliques.find((c) => c.slug === 'froid-medical')?.rayon === 'froid');
  // LTF80SD : prix du tarif 2026 incohérent, retiré en attendant Infrico.
  verifier('LTF80SD absente tant que son prix n’est pas confirmé', !conds.some(({ c }) => c.refFabricant === 'LTF80SD'));
  const machines = produitsMedcare.filter((p) => p.type === 'machine');
  verifier(`${machines.length} enceintes Medcare, chacune avec sa photo`,
    machines.length === 15 && machines.every((p) => p.photo && fs.existsSync(`static/assets/produits/${p.photo}.jpg`)));
  verifier('photos Medcare sans métadonnées EXIF',
    Object.values(photosMedcare).every((f) => !fs.readFileSync(`static/assets/produits/${f}.jpg`).includes('Exif')));
  verifier('fiches techniques Medcare : uniquement des PDF infricodocuments.com/medcare',
    machines.every((m) => m.conditionnements.every((c) => /^https:\/\/infricodocuments\.com\/medcare\/ficha-tecnica\/[A-Z0-9]+\.pdf$/.test(c.ficheFabricant))));
  // Grille de la direction du 04/11/2026 : 1 porte 150 €, 2 portes 250 € HT.
  const deux = ['PTR130', 'LTR130', 'LTF130', 'LERF / LTRF', 'BBMD130'];
  const ecarts = machines.filter((m) => forfaitDe(m)?.conditionnements[0].prix !== (deux.includes(m.ref) ? 250 : 150));
  verifier('forfaits Medcare conformes à la grille (150 / 250 € HT)', !ecarts.length, ecarts.map((m) => m.ref).join(', '));
  verifier('le datalogger est une option sur commande, sans forfait',
    produitsMedcare.filter((p) => p.type !== 'machine').every((p) => p.surCommande && !forfaitDe(p)));
}

console.log('\n═══ En-tête de la boutique ═══');
{
  const fs = await import('node:fs');
  const pagesBoutique = ['public/eshop/index.html', 'public/eshop/catalogue/index.html', 'public/eshop/panier/index.html', fichier(produits[0])];
  const sansTete = pagesBoutique.filter((f) => {
    const h = fs.readFileSync(f, 'utf8');
    return !(h.includes('class="shop-nav"') && h.includes('action="/eshop/catalogue"') && h.includes('href="/"'));
  });
  verifier('chaque page boutique a l’en-tête e-shop (rayons, recherche, retour au site)', !sansTete.length, sansTete.join(', '));
  const accueilBoutique = fs.readFileSync('public/eshop/index.html', 'utf8');
  const nav = accueilBoutique.slice(accueilBoutique.indexOf('class="shop-nav"'), accueilBoutique.indexOf('</nav>', accueilBoutique.indexOf('class="shop-nav"')));
  verifier('les rayons mènent à toutes les collections publiques',
    categoriesPubliques.every((c) => nav.includes(`href="${urlCollection(c.slug)}"`)));
  const vitrine = ['public/index.html', 'public/contact/index.html', 'public/marques/index.html'].map((f) => fs.readFileSync(f, 'utf8'));
  verifier('le site vitrine garde son en-tête (pas de rayons e-shop)', vitrine.every((h) => !h.includes('class="shop-nav"') && h.includes('id="burger"')));
  verifier('la recherche du catalogue est branchée', fs.readFileSync('public/eshop/catalogue/index.html', 'utf8').includes('id="recherche"'));
}

console.log('\n═══ Réalisations en photos ═══');
{
  const fs = await import('node:fs');
  const { realisations } = await import('../data/realisations.mjs');
  const photos = realisations.flatMap((r) => r.photos);
  verifier(`${photos.length} photos de réalisation, toutes présentes`, photos.every((ph) => fs.existsSync(`static/assets/realisations/${ph.fichier}`)));
  // Une photo d'iPhone porte la position GPS du chantier, donc du client.
  // On cherche les segments EXIF (APP1 « Exif ») dans les JPEG publiés.
  const avecExif = photos.filter((ph) => fs.readFileSync(`static/assets/realisations/${ph.fichier}`).includes(Buffer.from('Exif\0\0')));
  verifier('aucune photo publiée ne contient de métadonnées EXIF (GPS)', !avecExif.length, avecExif.map((ph) => ph.fichier).join(', '));
  verifier('chaque photo a un texte alternatif', photos.every((ph) => ph.alt && ph.alt.length > 20));
  // Règle de la direction : on reste vague, jamais de nom d'établissement.
  verifier('clients désignés de façon générique (« un domaine », « un hôtel »…)',
    realisations.every((r) => r.client === null || /^(un|une|des) /i.test(r.client)), realisations.map((r) => r.client).join(', '));
  verifier('les produits cités par une réalisation existent en boutique',
    realisations.every((r) => (r.produits || []).every((ref) => produits.some((p) => p.ref === ref))));
}

console.log('\n═══ Forfaits : grille de la direction ═══');
{
  const forfaits = tousProduits.filter((p) => p.type === 'forfait');
  const prixDe = (ref) => forfaits.find((f) => f.pour === ref)?.conditionnements[0].prix;
  verifier('lave-linge et sèche-linge jusqu’à 10 kg : 350 €', ['PWM 507', 'PWM 909', 'PWM 1108', 'PDR 508', 'PDR 910'].every((r) => prixDe(r) === 350));
  verifier('lave-linge et sèche-linge de 11 à 25 kg : 550 €', ['PWM 511', 'PWM 520', 'PDR 514', 'PDR 522'].every((r) => prixDe(r) === 550));
  verifier('calandres : 850 €', ['HM 16-83', 'PRI 210'].every((r) => prixDe(r) === 850));
  verifier('chaque machine de blanchisserie a un forfait chiffré',
    produits.filter((p) => p.type === 'machine' && /linge|repassage/.test(p.categorie)).every((m) => typeof prixDe(m.ref) === 'number'));
}

console.log('\n═══ Bandeau des prix retiré, barre de tri ═══');
{
  const fs = await import('node:fs');
  // Décision du 10/11/2026 : presque tous les prix sont en ligne.
  const pages = ['public/eshop/index.html', 'public/eshop/laverie/index.html', 'public/eshop/catalogue/index.html',
    'public/eshop/lave-vaisselle-professionnel/index.html', 'public/eshop/lave-vaisselle-professionnel/winterhalter-uc-m-lave-verres-lave-vaisselle-frontal/index.html'];
  verifier('plus de bandeau « Tous les tarifs ne sont pas encore en ligne »',
    pages.every((f) => !/notice-prix|Tous les tarifs ne sont pas encore en ligne|Tarifs en cours de mise en ligne/.test(fs.readFileSync(f, 'utf8'))));
  const ray = fs.readFileSync('public/eshop/froid/index.html', 'utf8');
  verifier('rayon : barre de tri avec marque et prix', ray.includes('id="fl-barre"') && ray.includes('data-f="marque"') && ray.includes('value="prix-asc"') && ray.includes('id="fl-pmax"'));
  const cat = fs.readFileSync('public/eshop/catalogue/index.html', 'utf8');
  verifier('catalogue : tri par prix, sans second filtre de marque', cat.includes('value="prix-desc"') && !cat.includes('id="tri-marque"'));
  const cartes = [...cat.matchAll(/data-produit data-ref="[^"]*" data-prix="([^"]*)"/g)].map((m) => m[1]);
  verifier(`chaque carte porte son prix de tri (${cartes.length} cartes)`,
    cartes.length === produits.length && cartes.every((v) => v === '' || Number(v) > 0));
}

console.log('\n═══ Pose groupée lave-verres + traitement de l’eau ═══');
{
  const { POSES_GROUPEES, remisePose } = await import('../data/pose-groupee.mjs');
  const r = POSES_GROUPEES[0];
  const f = (ref) => forfaitDe(tousProduits.find((p) => p.ref === ref)).conditionnements[0].prix;
  const pack = f('Pack CARSAT');
  const L = (...x) => x.map(([ref, qte = 1]) => ({ ref, qte, forfaitPrix: f(ref) }));
  verifier('toutes les références de la règle existent et ont un forfait chiffré',
    [...r.machines, ...r.traitements, r.forfaitDe].every((ref) => typeof f(ref) === 'number'));
  verifier('UC-M + osmoseur + adoucisseur : 1 850 € ramenés au forfait du pack',
    f('UC-M') + f('AT Excellence') + f('MonoMatik 3') - remisePose(r, L(['UC-M'], ['AT Excellence'], ['MonoMatik 3']), pack) === pack);
  verifier('UC-M + adoucisseur seul : forfait du pack',
    f('UC-M') + f('MonoMatik 3') - remisePose(r, L(['UC-M'], ['MonoMatik 3']), pack) === pack);
  verifier('traitement d’eau sans lave-verres : pas de remise', remisePose(r, L(['AT Excellence'], ['MonoMatik 3']), pack) === 0);
  verifier('lave-verres seul : pas de remise', remisePose(r, L(['UC-M', 2]), pack) === 0);
  verifier('2 lave-verres + 2 osmoseurs + 2 adoucisseurs : deux forfaits de pack',
    2 * (f('UC-M') + f('AT Excellence') + f('MonoMatik 3')) - remisePose(r, L(['UC-M', 2], ['AT Excellence', 2], ['MonoMatik 3', 2]), pack) === 2 * pack);
  const fs = await import('node:fs');
  const js = fs.readFileSync('static/assets/panier.js', 'utf8');
  const h = fs.readFileSync('public/eshop/panier/index.html', 'utf8');
  verifier('le panier affiche la remise (configuration transmise par le build)',
    js.includes('remisesPose(lignes, corps)') && /id="panier-lignes" data-poses="[^"]*Pack|id="panier-lignes" data-poses="\[\{&quot;libelle/.test(h));
  verifier('les cartes prennent le prix de l’administration et relancent le tri',
    js.includes("c.dataset.prix = String(p)") && js.includes('window.sodilameTri.trier()'));
}

verifier('A15MC vendu à la boîte de 25 pastilles, au prix public',
  tousProduits.find((p) => p.ref === 'A15MC')?.conditionnements.map((c) => `${c.label}=${c.prix}`).join() === 'Boîte de 25 pastilles de 8 g=20');

console.log('\n═══ À commander avec ═══');
{
  const fs = await import('node:fs');
  const { complements } = await import('../data/complements.mjs');
  const inconnues = Object.entries(complements).flatMap(([m, l]) => [m, ...l].filter((r) => !tousProduits.some((p) => p.ref === r)).map((r) => `${m} → ${r}`));
  verifier('chaque référence de « À commander avec » existe', !inconnues.length, inconnues.join(', '));
  verifier('les clés sont des machines, les produits proposés n’en sont pas',
    Object.entries(complements).every(([m, l]) => tousProduits.find((p) => p.ref === m)?.type === 'machine' && l.every((r) => tousProduits.find((p) => p.ref === r)?.type !== 'machine')));
  const h = fs.readFileSync('public/eshop/lave-vaisselle-professionnel/winterhalter-uc-m-lave-verres-lave-vaisselle-frontal/index.html', 'utf8');
  verifier('la fiche UC-M propose détergent, rinçage et pastilles', h.includes('À commander avec') && ['F420e', 'B100N', 'A15MC'].every((r) => h.includes(`class="compl" href="`) && h.includes(`data-ref="${r}"`)));
}

console.log('\n═══ Miele buanderie : ajouts du 03/12/2026 ═══');
{
  const { produitsMiele } = await import('../data/miele.mjs');
  const f = (ref) => forfaitDe(tousProduits.find((p) => p.ref === ref))?.conditionnements[0].prix;
  verifier('grosses machines (27/35 kg, séchoirs 28 à 44 kg) : forfait 850 €',
    ['PWM 927', 'PWM 935', 'PDR 928', 'PDR 944', 'PDR 528', 'PDR 544'].every((r) => f(r) === 850));
  verifier('libre-service, SlimLine et séchoirs 14 à 22 kg : grille 350 / 550 €',
    f('PWM 907 SeS') === 350 && ['PWM 511 SES', 'PWM 514 / 520 SeS', 'PDR 914', 'PDR 918', 'PDR 922', 'PDR 511 SlimLine', 'PDR 516 SlimLine'].every((r) => f(r) === 550));
  const col = produitsMiele.find((p) => p.ref === 'PDW 909 + PDR 909');
  verifier('colonne PDW 909 : prix = lave-linge + sèche-linge du tarif', col?.conditionnements.map((c) => c.prix).join() === '14055,14763');
  verifier('pas de lave-linge barrière (hors sélection)', !produitsMiele.some((p) => /^PW 6/.test(p.ref)));
}

{
  // 04/12/2026 : un prix vide en base ne remplace plus le prix du build par
  // « Prix sur demande » (500 lignes vides masquaient les prix des machines).
  const js = readFileSync('static/assets/panier.js', 'utf8');
  verifier('un prix vide en base laisse le prix du build affiché', !js.includes("textContent = 'Prix sur demande'"));
}

console.log('\n═══ Lave-vaisselle Miele retirés (03/12/2026) ═══');
{
  verifier('plus aucun lave-vaisselle Miele en vente',
    !tousProduits.some((p) => p.marque.startsWith('Miele') && p.categorie === 'lave-vaisselle-professionnel'));
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));
  verifier('leurs anciennes adresses redirigent vers la collection',
    ['ptd-702', 'ptd-703', 'pfd-101', 'pfd-404', 'pfd-407'].every((m) => vercel.redirects.some((x) => x.source.includes(`miele-${m}`) && x.destination === '/eshop/lave-vaisselle-professionnel')));
}

// Fiches Danube sans photo publiée par le fabricant.
const DANUBE_SANS_PHOTO = ['DPR HPi'];
console.log('\n═══ Atosa, groupe Furnotel, Angelo Po, Bartscher, Danube ═══');
{
  const fs = await import('node:fs');
  // Grille des forfaits de pose décidée par la direction, par fiche.
  const lots = [
    { nom: 'Atosa', mod: 'atosa', exp: 'Atosa', fiches: /^https:\/\/atosafr\.fr\//, sansPhoto: [],
      forfait: (r) => (/2-3 portes/.test(r) ? 250 : 150) },
    { nom: 'groupe Furnotel', mod: 'furnotel', exp: 'Furnotel', fiches: /^https:\/\/(www\.(furnotel\.fr|isotech\.fr|nosem\.mc|sofraca\.fr)|cdnapi\.interactiv-database\.fr)\//, sansPhoto: [],
      forfait: (r) => (r === 'Four Caruso' ? 850 : /^Four /.test(r) ? 250 : 150) },
    { nom: 'Angelo Po', mod: 'angelo-po', exp: 'AngeloPo', fiches: null, sansPhoto: [],
      forfait: (r) => (/^(Marmite|Sauteuse) /.test(r) ? 550 : 350) },
    { nom: 'Bartscher', mod: 'bartscher', exp: 'Bartscher', fiches: /^https:\/\/bartscher\.com\//, sansPhoto: ['Grill contact'],
      forfait: (r) => (r === 'Four pizza NT' ? 250 : 150) },
    // Danube (11/12/2026) : grille de la buanderie, tables et générateurs à 150 €.
    { nom: 'Danube', mod: 'danube', exp: 'Danube', fiches: /^\/assets\/fiches\/danube\/[\w.-]+\.pdf$/, sansPhoto: DANUBE_SANS_PHOTO,
      forfait: (r) => (/^(WPR|DPR)/.test(r) ? 350 : /^(WED-28|DD-28|DD-35|R2D)/.test(r) ? 850 : /^(Table|Générateur)/.test(r) ? 150 : 550) },
  ];
  for (const l of lots) {
    const m = await import(`../data/${l.mod}.mjs`);
    const liste = m[`produits${l.exp}`];
    const manquantes = m[`refs${l.exp}Manquantes`];
    verifier(`${l.nom} : toutes les versions sont au tarif généré`, !manquantes.length, manquantes.join(', '));
    const brut = fs.readFileSync(`data/${l.mod}-tarif.mjs`, 'utf8').split('\n').filter((x) => !x.startsWith('//')).join('\n');
    const { tarif } = await import(`../data/${l.mod}-tarif.mjs`);
    const champs = new Set(Object.values(tarif).flatMap((t) => Object.keys(t)));
    verifier(`${l.nom} : le tarif ne contient que prix public et fiche technique`,
      [...champs].every((c) => ['prix', 'fiche'].includes(c)) && !/cost|revient|achat|remise|note/i.test(brut.replace(/"https:[^"]*"/g, '')), [...champs].join(', '));
    const conds = liste.flatMap((p) => p.conditionnements.map((c) => ({ p, c })));
    verifier(`${l.nom} : ${liste.length} fiches, ${conds.length} versions, toutes avec un prix public`,
      conds.every(({ c }) => typeof c.prix === 'number' && c.prix > 0));
    verifier(`${l.nom} : libellés « réf · précision » de 80 caractères au plus, sans doublon`,
      conds.every(({ c }) => c.label.startsWith(c.refFabricant + ' · ') && c.label.length <= 80)
      && liste.every((p) => new Set(p.conditionnements.map((c) => c.label)).size === p.conditionnements.length));
    if (l.fiches) {
      const liens = conds.map(({ c }) => c.ficheFabricant).filter(Boolean);
      verifier(`${l.nom} : fiches techniques uniquement chez le fabricant`, liens.length && liens.every((u) => l.fiches.test(u)));
    }
    const sans = liste.filter((p) => !p.photo).map((p) => p.ref);
    verifier(`${l.nom} : chaque fiche a sa photo (sauf ${l.sansPhoto.join(', ') || 'aucune'})`,
      sans.join() === l.sansPhoto.join() && liste.every((p) => !p.photo || fs.existsSync(`static/assets/produits/${p.photo}.jpg`)), sans.join(', '));
    verifier(`${l.nom} : photos sans métadonnées EXIF`,
      liste.filter((p) => p.photo).every((p) => !fs.readFileSync(`static/assets/produits/${p.photo}.jpg`).includes('Exif')));
    const ecarts = liste.filter((p) => p.type === 'machine' && forfaitDe(p)?.conditionnements[0].prix !== l.forfait(p.ref));
    verifier(`${l.nom} : chaque machine a son forfait de pose, conforme à la grille`, !ecarts.length, ecarts.map((p) => p.ref).join(', '));
    const fautes = liste.filter((p) => !fs.existsSync(fichier(p)) || (p.photo && !fs.readFileSync(fichier(p), 'utf8').includes(`© ${p.creditVisuel}`)));
    verifier(`${l.nom} : fiches générées, avec le crédit du visuel`, !fautes.length, fautes.map((p) => p.ref).join(', '));
  }
  // Logos transmis par la direction le 04/12/2026.
  const { logosSansPage } = await import('../data/marques.mjs');
  verifier('logos Bartscher, Furnotel et Italforni présents (marques sans page)',
    ['Bartscher', 'Furnotel', 'Italforni'].every((n) => logosSansPage[n] && fs.existsSync(`static/assets/marques/${logosSansPage[n].fichier}`)));
  const vCaruso = fs.readFileSync('public/eshop/fours-a-pizza/index.html', 'utf8');
  verifier('pastille Italforni et Bartscher sur les vignettes des fours à pizza, Furnotel sur les pétrins',
    vCaruso.includes('/assets/marques/italforni.png') && vCaruso.includes('/assets/marques/bartscher.png')
    && fs.readFileSync('public/eshop/petrins/index.html', 'utf8').includes('/assets/marques/furnotel.png'));
  // 04/12/2026 : Tekno et Caruso sont des fours Italforni distribués par Furnotel.
  const { produitsFurnotel: pf } = await import('../data/furnotel.mjs');
  verifier('Tekno et Caruso vendus sous la marque Italforni, visuel crédité Furnotel',
    ['Four Tekno', 'Four Caruso'].every((r) => { const p = pf.find((x) => x.ref === r); return p.marque === 'Italforni' && p.creditVisuel === 'Furnotel' && p.slug.startsWith('italforni-'); }));
  const vj = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
  verifier('anciennes adresses furnotel-tekno et furnotel-caruso redirigées (301)',
    ['tekno-four-a-pizza-electrique', 'caruso-four-a-pizza-napolitaine'].every((x) => vj.redirects.some((r) => r.source === `/eshop/fours-a-pizza/furnotel-${x}` && r.destination === `/eshop/fours-a-pizza/italforni-${x}` && r.permanent)));
  verifier('pastille Atosa et Angelo Po sur leurs vignettes',
    fs.readFileSync('public/eshop/tables-refrigerees/index.html', 'utf8').includes('/assets/marques/atosa.png')
    && fs.readFileSync('public/eshop/fourneaux/index.html', 'utf8').includes('/assets/marques/angelo-po.png'));
  verifier('Atosa : pas de gamme MBF (hors sélection)', !tousProduits.some((p) => p.marque === 'Atosa' && /MBF/.test(JSON.stringify(p.conditionnements))));
  verifier('Elettrobar absent tant que son tarif n’est pas fourni', !tousProduits.some((p) => /elettrobar/i.test(p.marque)));
}

console.log('\n═══ Article subvention lave-verres (page d’arrivée Ads, 07/12/2026) ═══');
{
  const h = readFileSync('public/conseils/subvention-lave-verres-osmoseur/index.html', 'utf8');
  const { tarifWinterhalter: T } = await import('../data/winterhalter-tarif.mjs');
  // Le tableau du reste à charge doit suivre le tarif : 70 % du matériel hors
  // cannes d'aspiration, forfait de pose non subventionné (750 €).
  const fr = (n) => n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');
  const lignes = [['UC-S', '5501178'], ['UC-M', '85000436'], ['UC-L', '85000436']].map(([m, p]) => {
    const total = T[m] + T['UC-SL_30'] + T['200V0001'] + T['20006716'] + 2 * T[p];
    const sub = Math.round((total - T['UC-SL_30']) * 0.7);
    return [total, sub, total + 750 - sub];
  });
  const texte = h.replace(/&nbsp;|\u202f|\u00a0/g, ' ');
  verifier('reste à charge du pack conforme au tarif Winterhalter (3 tailles)',
    lignes.every((l) => l.every((n) => texte.includes(`${fr(n)} €`))), JSON.stringify(lignes));
  verifier('appel à l’action « devis » vers le formulaire au bon sujet, et téléphone',
    h.includes('href="/contact?sujet=subvention"') && h.includes('tel:+33490939888'));
  verifier('plus de seuil « 1 à 49 salariés » (pas de condition d’effectif)', !/1 à 49 salariés/.test(texte));
  verifier('date de mise à jour affichée et dans les données structurées', h.includes('mis à jour le 7 décembre 2026') && h.includes('"dateModified":"2026-12-07"'));
}

console.log('\n═══ Pages frigoriste (07/12/2026) ═══');
{
  const page = (c) => readFileSync(`public${c}/index.html`, 'utf8');
  const fr = page('/services/frigoriste-professionnel');
  const dep = page('/services/depannage-chambre-froide');
  verifier('page frigoriste : titre, habilitation, climatisation et commerces',
    /<title>Frigoriste professionnel/.test(fr) && fr.includes('attestation de capacité') && /climatisation/i.test(fr) && /boucheries/i.test(fr));
  // 07/12/2026 : l'objectif de ces pages est l'appel (dépannage et vente de
  // matériel froid) — ni bouton de devis ni formulaire.
  const corpsDe = (h) => h.slice(h.indexOf('<main'), h.indexOf('</main>'));
  verifier('pages froid : appel en premier, sans bouton de devis ni formulaire',
    [fr, dep].every((h) => !/Demander un devis/.test(corpsDe(h)) && !corpsDe(h).includes('id="form-devis"')
      && (corpsDe(h).match(/href="tel:\+33490939888"/g) || []).length >= 4 && h.includes('class="page-appel"')));
  verifier('page frigoriste : la vente de matériel froid passe en premier', fr.indexOf('Vente et installation de matériel froid') > 0
    && fr.indexOf('Vente et installation de matériel froid') < fr.indexOf('Dépannage : quand le froid lâche') && fr.includes('href="/eshop/froid"'));
  verifier('aucune promesse d’astreinte ni de délai chiffré', ![fr, dep].some((h) => /24\s?h\/24|7\s?j\/7|astreinte|sous \d+ ?h(eures)? d'intervention|en moins de \d/i.test(h.replace(/n'assurons pas d'astreinte/g, ''))));
  verifier('pages hors grille : absentes du menu et de la grille d’accueil, mais reliées',
    !page('').includes('<h3>Frigoriste</h3>') && page('').includes('href="/services/frigoriste-professionnel"')
    && page('/services/froid-professionnel').includes('href="/services/depannage-chambre-froide"')
    && page('/zone-intervention/arles').includes('href="/services/frigoriste-professionnel"'));
  verifier('les deux pages sont dans le sitemap', ['frigoriste-professionnel', 'depannage-chambre-froide'].every((x) => readFileSync('public/sitemap.xml', 'utf8').includes(`/services/${x}`)));
}

console.log('\n═══ Filtres par version des collections (décembre 2026) ═══');
{
  const fs = await import('node:fs');
  const { filtresCollections, facettesObligatoires } = await import('../data/filtres.mjs');
  const { preparerFiltres } = await import('../src/filtres.mjs');
  // Chaque version d'une collection filtrée a une valeur sur ses facettes
  // principales : un produit ajouté sans libellé exploitable est signalé ici.
  const manques = [];
  for (const [slug, cles] of Object.entries(facettesObligatoires)) {
    const cfg = filtresCollections[slug];
    for (const p of produitsDeCategorie(slug)) {
      for (const v of p.conditionnements) {
        const a = cfg.attributs(p, v);
        for (const k of cles) if (a[k] === undefined) manques.push(`${slug} · ${v.label} · ${k}`);
        for (const [k, val] of Object.entries(a)) {
          const f = cfg.facettes.find((x) => x.cle === k);
          for (const x of [].concat(val ?? []))
            if (!f || !f.options.some(([o]) => o === x)) manques.push(`${slug} · ${v.label} · ${k}=${x} hors options`);
        }
      }
    }
  }
  verifier(`chaque version des collections filtrées a ses facettes${manques.length ? ' — ' + manques.slice(0, 4).join(' | ') : ''}`, manques.length === 0);

  // Armoires : chiffres relevés sur la maquette validée.
  const arm = produitsDeCategorie('armoires-refrigerees');
  const f = preparerFiltres(arm, filtresCollections['armoires-refrigerees']);
  const n = (cle, v) => f.facettes.find((x) => x.cle === cle).options.find((o) => o.v === v).n;
  verifier('armoires : 23 fiches, 15 avec une version négative', arm.length === 23 && n('temp', 'negative') === 15);
  verifier('armoires : bi-température = EP700HL et AGN602MX', n('temp', 'bi') === 2);
  const neg = f.donnees.flatMap((d) => d.v.filter((v) => v[3].temp === 'negative').map((v) => v[2]));
  verifier('armoires négatives de 2 854 à 8 276 € HT', Math.min(...neg) === 2854 && Math.max(...neg) === 8276);
  const agb = f.donnees[arm.findIndex((p) => p.slug === 'infrico-agb-651-armoire-1-porte-gn-2-1')];
  verifier('AGB 651 : la version négative est AGB651BT', agb.v.find((v) => v[3].temp === 'negative')[1].startsWith('AGB651BT'));

  const h = fs.readFileSync('public/eshop/armoires-refrigerees/index.html', 'utf8');
  verifier('page armoires : puces Positives / Négatives / Bi-température / Porte vitrée / Pâtisserie',
    ['Positives', 'Négatives', 'Bi-température', 'Porte vitrée', 'Pâtisserie'].every((x) => h.includes(`aria-pressed="false">${x} <span`)));
  verifier('page armoires : barre Filtrer · Trier et panneau', h.includes('class="fl-ouvrir"') && h.includes('id="fl-panneau"') && h.includes('id="fl-tri"'));
  const cartes = [...h.matchAll(/<article class="pc"/g)].length;
  verifier(`page armoires : une carte par fiche, avec bouton Ajouter (${cartes})`, cartes === 23 && [...h.matchAll(/class="btn btn-primary btn-sm ajout"/g)].length === 23);
  verifier('page armoires : forfait de pose affiché sur la carte', h.includes('+ pose 150\u00a0€ HT') && h.includes('+ pose 250\u00a0€ HT'));
  verifier('page armoires : aucune balise </script> dans les données', !/<\/script>/i.test((h.match(/id="fl-data">([\s\S]*?)<\/script>/) || [, ''])[1]));
  const ray = fs.readFileSync('public/eshop/froid/index.html', 'utf8');
  verifier('rayon Froid : 12 collections en vignettes, filtre par catégorie', [...ray.matchAll(/<a class="rt" /g)].length === 12 && ray.includes('data-f="col" data-v="armoires-refrigerees"'));
  const menu = fs.readFileSync('public/eshop/index.html', 'utf8');
  verifier('menu mobile : accordéon des rayons avec leurs collections', menu.includes('class="sn-mob"') && /<details[^>]*>\s*<summary>Froid<span>12<\/span><\/summary>/.test(menu));
}

console.log('\n═══ Accueil boutique, fiches allégées, filtres des autres rayons (11/12/2026) ═══');
{
  const fs = await import('node:fs');
  const h = fs.readFileSync('public/eshop/index.html', 'utf8');
  verifier('accueil : « Vous commandez, nos techniciens installent »', h.includes('Vous commandez,<br>nos techniciens installent.'));
  const lignes = [...h.matchAll(/class="cond-row bx-ligne"/g)].length;
  verifier(`accueil : commande express de lessiviels, 4 onglets (${lignes} produits)`,
    ['vaisselle', 'fours', 'linge', 'eau'].every((o) => h.includes(`class="bx-onglet" data-onglet="${o}"`)) && lignes >= 12);
  verifier('accueil : chaque ligne express a son bouton Ajouter', [...h.matchAll(/class="btn btn-primary btn-sm ajout"/g)].length === lignes);
  verifier('accueil : la gamme en images, un lien par rayon en ligne', [...h.matchAll(/<a class="rt" href="\/eshop\/[a-z-]+">/g)].length === 6);
  const f = fs.readFileSync('public/eshop/armoires-refrigerees/infrico-agb-651-armoire-1-porte-gn-2-1/index.html', 'utf8');
  verifier('fiche : livraison et facturation repliées, contenu conservé',
    f.includes('<details class="fiche-plus">') && f.includes('Commande et facturation') && f.includes('Fiche technique AGB651BT'));
  verifier('fiche : produits voisins en cartes avec Ajouter', /fl-grille fiche-voisins[\s\S]*?class="btn btn-primary btn-sm ajout"/.test(f));
  const pj = fs.readFileSync('static/assets/panier.js', 'utf8');
  verifier('panier.js : barre Panier et signal sodilame:panier', pj.includes("'sodilame:panier'") && pj.includes('barre-panier'));
  // Chaque collection de matériel ou de consommables a ses filtres.
  const { filtresCollections } = await import('../data/filtres.mjs');
  const sans = categoriesPubliques.filter((c) => !filtresCollections[c.slug] && produitsDeCategorie(c.slug).length > 3).map((c) => c.slug);
  verifier('toutes les collections de plus de 3 fiches ont leurs filtres', !sans.length, sans.join(', '));
  const conso = fs.readFileSync('public/eshop/consommables/index.html', 'utf8');
  verifier('rayon Consommables : filtre « Pour quelle machine » et puces', conso.includes('data-f="machine" data-v="lave-verres"') && conso.includes('class="fl-puce" data-f="col" data-v="traitement-eau"'));
  const cui = fs.readFileSync('public/eshop/cuisson/index.html', 'utf8');
  verifier('rayon Cuisson : gaz / électrique et lignes 700 / 900', cui.includes('data-f="energie" data-v="gaz"') && cui.includes('data-f="ligne" data-v="900"'));
}

console.log('\n═══ Redirections des anciennes URL ═══');
{
  const vercel = JSON.parse(readFileSync('vercel.json', 'utf8'));

  // Simulation fidèle à l'ordre de Vercel : la première règle qui correspond
  // l'emporte, `has` filtre sur la query, les groupes nommés passent dans la
  // destination.
  const resoudre = (chemin) => {
    const [p, qs = ''] = chemin.split('?');
    const q = new URLSearchParams(qs);
    for (const r of vercel.redirects) {
      const params = {};
      const motif = '^' + r.source.replace(/:(\w+)\*/g, (_, n) => `(?<${n}>.*)`).replace(/:(\w+)/g, (_, n) => `(?<${n}>[^/]+)`) + '$';
      const m = p.match(new RegExp(motif));
      if (!m) continue;
      Object.assign(params, m.groups || {});
      let ok = true;
      for (const h of r.has || []) {
        if (h.type !== 'query' || !q.has(h.key)) { ok = false; break; }
        if (h.value) {
          const mv = q.get(h.key).match(new RegExp('^' + h.value + '$'));
          if (!mv) { ok = false; break; }
          Object.assign(params, mv.groups || {});
        }
      }
      if (!ok) continue;
      return { dest: r.destination.replace(/:(\w+)\*?/g, (_, n) => params[n] ?? ''), permanent: r.permanent };
    }
    return null;
  };

  const cas = [
    ['/produits', '/eshop'],
    ['/boutique', '/eshop'],
    ['/produits/ma-commande', '/eshop/panier'],
    ['/produits?famille=traitement-eau', '/eshop/traitement-eau'],
    ['/produits?marque=Winterhalter', '/eshop/catalogue'],
    ['/produits/detergents-lave-vaisselle', '/eshop/detergents-lave-vaisselle'],
    ...produits.filter((p) => p.type !== 'machine').slice(0, 3).map((p) => [`/produits/${p.categorie}/${p.slug}`, urlProduit(p)]),
  ];
  for (const [de, vers] of cas) {
    const r = resoudre(de);
    verifier(`${de} → ${vers} (301)`, r && r.dest === vers && r.permanent === true, r ? r.dest : 'aucune');
  }
  verifier('aucune redirection ne capte /eshop', !['/eshop', '/eshop/catalogue', '/eshop/panier', urlProduit(produits[0])].some((x) => resoudre(x)));
}

console.log(`\n${'─'.repeat(56)}\n${ok} tests passés, ${ko} échec${ko > 1 ? 's' : ''}\n`);
process.exit(ko ? 1 : 0);

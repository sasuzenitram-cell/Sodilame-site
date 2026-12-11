// ---------------------------------------------------------------------------
// FILTRES DES COLLECTIONS DE LA BOUTIQUE (décembre 2026)
//
// Principe validé avec la direction : on filtre des VERSIONS, pas des fiches.
// Une fiche « Armoire AGB 651 » a une version positive et une version
// négative : filtrée sur « Négative », elle reste visible, avec le prix de sa
// version négative, et « Ajouter » met cette version-là au panier.
//
// Chaque collection déclare :
//   — `facettes` : les critères proposés, dans l'ordre d'affichage. Chaque
//     option est [valeur, libellé]. Une facette dont une seule option est
//     représentée dans la collection n'est pas affichée (src/filtres.mjs) ;
//   — `raccourcis` : les puces au-dessus de la grille, [facette, valeur,
//     libellé] — les choix les plus fréquents, en un geste ;
//   — `attributs(p, v)` : la valeur de chaque facette pour la version `v`
//     (un conditionnement) du produit `p`. `undefined` = sans objet (une
//     machine à glaçons n'a pas de « porte ») : la version n'apparaît alors
//     sous aucune option de cette facette.
//
// Les valeurs sont DÉDUITES des libellés de version et des noms de fiche. Un
// produit ajouté à une collection passe automatiquement dans les filtres ; le
// test tests/catalogue.mjs vérifie qu'aucune version d'une collection filtrée
// ne reste sans valeur sur ses facettes principales.
//
// Marque et prix HT sont communs à toutes les collections : ils ne sont pas
// déclarés ici.
// ---------------------------------------------------------------------------

const txt = (p, v) => `${p.slug} ${p.nom} ${v.label}`.toLowerCase();
const lib = (v) => v.label.toLowerCase();

/** Nombre de portes lu dans le libellé de version, sinon dans le nom de fiche. */
function nbPortes(p, v) {
  const m = lib(v).match(/(\d)\s+portes?\b/) || p.nom.toLowerCase().match(/(\d)\s+portes?\b/);
  return m ? Number(m[1]) : undefined;
}

/** Première quantité « N L » du libellé (volume utile). */
function litres(v) {
  const m = v.label.match(/(\d[\d   ]*)\s*L\b/);
  return m ? Number(m[1].replace(/[\s  ]/g, '')) : undefined;
}

/** Première quantité « N mm » du libellé (longueur). */
function millimetres(v) {
  const m = v.label.match(/(\d[\d   ]*)\s*mm\b/);
  return m ? Number(m[1].replace(/[\s  ]/g, '')) : undefined;
}

const TEMP = { nom: 'Température', cle: 'temp' };

export const filtresCollections = {
  // -------------------------------------------------------------------------
  'armoires-refrigerees': {
    nom: ['armoire', 'armoires'],
    facettes: [
      { ...TEMP, options: [['positive', 'Positive'], ['negative', 'Négative'], ['bi', 'Bi-température']] },
      {
        cle: 'usage', nom: 'Usage', aide: 'format des grilles',
        options: [
          ['gn21', 'Cuisine GN 2/1'],
          ['gn11', 'Étroite GN 1/1'],
          ['patisserie', 'Pâtisserie 600 × 400 / 800 × 600'],
          ['presentation', 'Présentation vitrée'],
          ['maturation', 'Maturation de la viande'],
        ],
      },
      { cle: 'porte', nom: 'Porte', options: [['pleine', 'Pleine'], ['vitree', 'Vitrée']] },
      { cle: 'portes', nom: 'Nombre de portes', options: [['1', '1 porte'], ['2', '2 portes et plus']] },
    ],
    raccourcis: [
      ['temp', 'positive', 'Positives'],
      ['temp', 'negative', 'Négatives'],
      ['temp', 'bi', 'Bi-température'],
      ['porte', 'vitree', 'Porte vitrée'],
      ['usage', 'patisserie', 'Pâtisserie'],
    ],
    attributs(p, v) {
      const t = txt(p, v);
      const s = p.slug;
      const temp = /bi-temp/.test(t) ? 'bi' : /n[ée]gati(ve|f)/.test(t) ? 'negative' : 'positive';
      const usage = /maturation/.test(s)
        ? 'maturation'
        : /patiss|past|800-x-600/.test(s)
          ? 'patisserie'
          : /atosa-mcf|aex-/.test(s)
            ? 'presentation'
            : /-agn-/.test(s)
              ? 'gn11'
              : 'gn21';
      const porte = /vitr[ée]e/.test(lib(v)) || usage === 'presentation' || usage === 'maturation' ? 'vitree' : 'pleine';
      // L'EP700HL a deux demi-portes, une par compartiment.
      const n = temp === 'bi' ? 2 : nbPortes(p, v) || 1;
      return { temp, usage, porte, portes: n >= 2 ? '2' : '1' };
    },
  },

  // -------------------------------------------------------------------------
  'armoires-a-chariots': {
    nom: ['armoire', 'armoires'],
    facettes: [
      { cle: 'chariots', nom: 'Chariots', options: [['1', '1 chariot'], ['2', '2 chariots']] },
      { cle: 'format', nom: 'Format', options: [['gn11', 'GN 1/1'], ['gn21', 'GN 2/1']] },
      { cle: 'acces', nom: 'Accès', options: [['simple', 'Accès simple'], ['traversante', 'Traversante']] },
    ],
    raccourcis: [
      ['chariots', '1', '1 chariot'],
      ['chariots', '2', '2 chariots'],
      ['acces', 'traversante', 'Traversante'],
    ],
    attributs(p, v) {
      return {
        chariots: /2 chariots/.test(p.nom) ? '2' : '1',
        format: /GN 2\/1/.test(p.nom) ? 'gn21' : 'gn11',
        acces: /traversante/.test(lib(v)) ? 'traversante' : 'simple',
      };
    },
  },

  // -------------------------------------------------------------------------
  'tables-refrigerees': {
    nom: ['table', 'tables'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [
          ['table', 'Table réfrigérée'],
          ['saladette', 'Saladette'],
          ['pizza', 'Table à pizza'],
          ['tiroirs', 'À tiroirs'],
          ['bas', 'Meuble bas et table basse'],
          ['patisserie', 'Pâtissière 600 × 400'],
        ],
      },
      { ...TEMP, options: [['positive', 'Positive'], ['negative', 'Négative']] },
      { cle: 'portes', nom: 'Nombre de portes', options: [['1', '1 porte'], ['2', '2 portes'], ['3', '3 portes'], ['4', '4 portes']] },
    ],
    raccourcis: [
      ['type', 'table', 'Tables'],
      ['type', 'saladette', 'Saladettes'],
      ['type', 'pizza', 'Tables à pizza'],
      ['type', 'tiroirs', 'Tiroirs'],
      ['type', 'bas', 'Meubles bas'],
      ['temp', 'negative', 'Négatives'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const t = txt(p, v);
      const type = /saladette/.test(s)
        ? 'saladette'
        : /pizza/.test(s)
          ? 'pizza'
          : /tiroirs/.test(s)
            ? 'tiroirs'
            : /meuble-bas|table-basse/.test(s)
              ? 'bas'
              : /patissiere/.test(s)
                ? 'patisserie'
                : 'table';
      const temp = /n[ée]gati(ve|f)/.test(t) || /\bBT\b|BT$/.test(v.refFabricant || '') ? 'negative' : 'positive';
      // Tables basses sous grill et soubassements à tiroirs : pas de portes.
      const n = type === 'tiroirs' || /msg/.test(s) ? undefined : nbPortes(p, v) ?? (/hr150|hr200/.test(s) ? 1 : undefined);
      return { type, temp, portes: n ? String(Math.min(n, 4)) : undefined };
    },
  },

  // -------------------------------------------------------------------------
  'cellules-refroidissement': {
    nom: ['cellule', 'cellules'],
    facettes: [
      {
        cle: 'niveaux', nom: 'Capacité', aide: 'niveaux de grilles',
        options: [['3', '3 niveaux'], ['5', '5 et 6 niveaux'], ['7', '7 niveaux'], ['10', '10 niveaux'], ['12', '12 à 14 niveaux']],
      },
    ],
    raccourcis: [
      ['niveaux', '3', '3 niveaux'],
      ['niveaux', '5', '5-6 niveaux'],
      ['niveaux', '10', '10 niveaux'],
      ['niveaux', '12', '12-14 niveaux'],
    ],
    attributs(p) {
      const n = Number((p.nom.match(/(\d+) niveaux/) || [])[1]);
      const niveaux = n <= 3 ? '3' : n <= 6 ? '5' : n <= 7 ? '7' : n <= 10 ? '10' : '12';
      return { niveaux: n ? niveaux : undefined };
    },
  },

  // -------------------------------------------------------------------------
  'arrieres-bars': {
    nom: ['article', 'articles'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [
          ['bouteilles', 'Arrière-bar et refroidisseur de bouteilles'],
          ['cocktail', 'Poste cocktail'],
          ['givreur', 'Givreur de verres'],
          ['cafe', 'Meuble machine à café'],
          ['accessoire', 'Accessoire'],
        ],
      },
      {
        cle: 'acces', nom: 'Accès',
        options: [['vitrees', 'Portes vitrées'], ['pleines', 'Portes pleines'], ['tiroirs', 'Tiroirs'], ['dessus', 'Par le dessus']],
      },
      { cle: 'portes', nom: 'Nombre de portes', options: [['1', '1 porte'], ['2', '2 portes'], ['3', '3 portes'], ['4', '4 portes']] },
    ],
    raccourcis: [
      ['type', 'bouteilles', 'Refroidisseurs de bouteilles'],
      ['acces', 'vitrees', 'Portes vitrées'],
      ['type', 'cocktail', 'Postes cocktail'],
      ['type', 'givreur', 'Givreurs'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const l = lib(v);
      const type = /bst-|flexbar-(poste|ensemble|module)/.test(s)
        ? 'cocktail'
        : /givreur/.test(s)
          ? 'givreur'
          : /mcaf/.test(s)
            ? 'cafe'
            : /blocs-tiroirs|etagere/.test(s)
              ? 'accessoire'
              : 'bouteilles';
      let acces;
      if (type === 'bouteilles' || type === 'givreur') {
        if (/tiroir/.test(l) || /tiroirs/.test(s)) acces = 'tiroirs';
        else if (/-eb-|-efp-/.test(s)) acces = 'dessus';
        else if (/vitr[ée]e/.test(l) || /fmpp/.test(s)) acces = 'vitrees';
        else if (/pleine/.test(l)) acces = 'pleines';
      }
      const n = acces === 'vitrees' || acces === 'pleines' ? nbPortes(p, v) ?? 1 : undefined;
      return { type, acces, portes: n ? String(Math.min(n, 4)) : undefined };
    },
  },

  // -------------------------------------------------------------------------
  'vitrines-refrigerees': {
    nom: ['vitrine', 'vitrines'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [
          ['boissons', 'Vitrine à boissons'],
          ['surgeles', 'Vitrine négative'],
          ['comptoir', 'Vitrine de comptoir et à tapas'],
          ['ingredients', 'Vitrine à ingrédients'],
        ],
      },
      { ...TEMP, options: [['positive', 'Positive'], ['negative', 'Négative']] },
      { cle: 'porte', nom: 'Porte', options: [['vitree', 'Vitrée'], ['pleine', 'Pleine']] },
      { cle: 'portes', nom: 'Nombre de portes', options: [['1', '1 porte'], ['2', '2 portes'], ['3', '3 portes']] },
    ],
    raccourcis: [
      ['type', 'boissons', 'Boissons'],
      ['temp', 'negative', 'Négatives'],
      ['type', 'comptoir', 'Comptoir et tapas'],
      ['type', 'ingredients', 'Ingrédients'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const l = lib(v);
      const negative = /negative|n[ée]gative/.test(s + ' ' + l);
      const type = /vet-|veb-/.test(s) ? 'comptoir' : /vip-/.test(s) ? 'ingredients' : negative ? 'surgeles' : 'boissons';
      const vitrine = type === 'boissons' || type === 'surgeles';
      const porte = !vitrine ? undefined : /pleine/.test(l) ? 'pleine' : 'vitree';
      const n = vitrine ? nbPortes(p, v) ?? 1 : undefined;
      return { type, temp: negative ? 'negative' : 'positive', porte, portes: n ? String(Math.min(n, 3)) : undefined };
    },
  },

  // -------------------------------------------------------------------------
  'vitrines-patisserie-glaces': {
    nom: ['vitrine', 'vitrines'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [
          ['patisserie', 'Vitrine pâtissière'],
          ['libre-service', 'Libre-service'],
          ['glaces', 'Vitrine et conservateur à glaces'],
          ['coffre', 'Congélateur coffre'],
        ],
      },
      { ...TEMP, options: [['positive', 'Positive'], ['negative', 'Négative']] },
      {
        cle: 'longueur', nom: 'Longueur',
        options: [['1000', 'Jusqu’à 1 m'], ['1600', '1 à 1,6 m'], ['2500', 'Plus de 1,6 m']],
      },
    ],
    raccourcis: [
      ['type', 'patisserie', 'Pâtisserie'],
      ['type', 'glaces', 'Glaces'],
      ['type', 'libre-service', 'Libre-service'],
      ['type', 'coffre', 'Congélateurs coffre'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const type = /coffre/.test(s) ? 'coffre' : /glaces/.test(s) ? 'glaces' : /libre-service/.test(s) ? 'libre-service' : 'patisserie';
      const mm = millimetres(v);
      const longueur = mm === undefined ? undefined : mm <= 1000 ? '1000' : mm <= 1650 ? '1600' : '2500';
      return { type, temp: type === 'glaces' || type === 'coffre' ? 'negative' : 'positive', longueur };
    },
  },

  // -------------------------------------------------------------------------
  'caves-a-vin': {
    nom: ['cave', 'caves'],
    facettes: [
      { cle: 'zones', nom: 'Température', options: [['mono', 'Une température'], ['multi', 'Plusieurs zones']] },
      { cle: 'pose', nom: 'Installation', options: [['comptoir', 'Sous comptoir'], ['libre', 'Pose libre']] },
    ],
    raccourcis: [
      ['zones', 'multi', 'Multizone'],
      ['pose', 'comptoir', 'Sous comptoir'],
    ],
    attributs(p, v) {
      const t = txt(p, v);
      return {
        zones: /multizone|2 zones/.test(t) ? 'multi' : 'mono',
        pose: /sous comptoir|sous-comptoir/.test(t) ? 'comptoir' : 'libre',
      };
    },
  },

  // -------------------------------------------------------------------------
  buffets: {
    nom: ['buffet', 'buffets'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [['cuve', 'Cuve réfrigérée'], ['plaque', 'Plaque réfrigérée'], ['bain-marie', 'Bain-marie'], ['neutre', 'Neutre']],
      },
      { cle: 'format', nom: 'Format', options: [['2', '2 GN'], ['3', '3 GN'], ['4', '4 GN']] },
    ],
    raccourcis: [
      ['type', 'cuve', 'Cuve réfrigérée'],
      ['type', 'plaque', 'Plaque réfrigérée'],
      ['type', 'bain-marie', 'Bain-marie'],
      ['type', 'neutre', 'Neutres'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const type = /cuve/.test(s) ? 'cuve' : /plaque/.test(s) ? 'plaque' : /bain-marie/.test(s) ? 'bain-marie' : 'neutre';
      const m = v.label.match(/(\d)\s*(bacs )?GN/);
      return { type, format: m ? m[1] : undefined };
    },
  },

  // -------------------------------------------------------------------------
  'machines-a-glacons': {
    nom: ['article', 'articles'],
    facettes: [
      {
        cle: 'glacon', nom: 'Glaçons',
        options: [
          ['pleins', 'Pleins'],
          ['cylindriques', 'Cylindriques'],
          ['cubes', 'Cubes'],
          ['palettes', 'Palettes'],
          ['grains', 'En grains'],
          ['accessoire', 'Accessoires et entretien'],
        ],
      },
      {
        cle: 'production', nom: 'Production', aide: 'par 24 h',
        options: [['30', 'Moins de 30 kg'], ['60', '30 à 60 kg'], ['100', '60 à 100 kg'], ['200', 'Plus de 100 kg']],
      },
      { cle: 'vidange', nom: 'Vidange', options: [['pompe', 'Avec pompe de vidange'], ['gravite', 'Écoulement naturel']] },
    ],
    raccourcis: [
      ['glacon', 'cubes', 'Cubes'],
      ['glacon', 'cylindriques', 'Cylindriques'],
      ['glacon', 'palettes', 'Palettes'],
      ['glacon', 'grains', 'En grains'],
      ['glacon', 'accessoire', 'Accessoires'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const glacon = /stella|delta-max|elegance/.test(s)
        ? 'pleins'
        : /gala/.test(s)
          ? 'cylindriques'
          : /spika/.test(s)
            ? 'cubes'
            : /quasar/.test(s)
              ? 'palettes'
              : /ice-queen/.test(s)
                ? 'grains'
                : 'accessoire';
      if (glacon === 'accessoire') return { glacon };
      const kg = Number((v.label.match(/(\d+)\s*kg\/24/) || [])[1]);
      const production = !kg ? undefined : kg < 30 ? '30' : kg <= 60 ? '60' : kg <= 100 ? '100' : '200';
      return { glacon, production, vidange: /pompe de vidange|-DP$/.test(v.label + ' ' + (v.refFabricant || '')) ? 'pompe' : 'gravite' };
    },
  },

  // -------------------------------------------------------------------------
  'froid-medical': {
    nom: ['article', 'articles'],
    facettes: [
      {
        cle: 'usage', nom: 'Usage',
        options: [
          ['pharmacie', 'Pharmacie'],
          ['laboratoire', 'Laboratoire'],
          ['sang', 'Banque de sang et plasma'],
          ['ultra', 'Ultra-basse température'],
          ['accessoire', 'Accessoires'],
        ],
      },
      {
        ...TEMP,
        options: [['positive', '+2 / +8 °C'], ['negative', 'Congélation −10 à −40 °C'], ['ultra', '−86 °C'], ['mixte', 'Mixte'],],
      },
      { cle: 'porte', nom: 'Porte', options: [['pleine', 'Pleine'], ['vitree', 'Vitrée']] },
      {
        cle: 'volume', nom: 'Volume',
        options: [['150', 'Jusqu’à 150 L'], ['400', '150 à 400 L'], ['800', '400 à 800 L'], ['2000', 'Plus de 800 L']],
      },
    ],
    raccourcis: [
      ['usage', 'pharmacie', 'Pharmacie'],
      ['usage', 'laboratoire', 'Laboratoire'],
      ['temp', 'negative', 'Congélation'],
      ['usage', 'ultra', 'Ultra-basse'],
      ['usage', 'sang', 'Banque de sang'],
    ],
    attributs(p, v) {
      const s = p.slug;
      const l = lib(v);
      const usage = /datalogger/.test(s)
        ? 'accessoire'
        : /pharmacie/.test(s)
          ? 'pharmacie'
          : /bbmd|pfmd/.test(s)
            ? 'sang'
            : /ult/.test(s)
              ? 'ultra'
              : 'laboratoire';
      if (usage === 'accessoire') return { usage };
      const temp = usage === 'ultra'
        ? 'ultra'
        : /mixte/.test(s)
          ? 'mixte'
          : /congel|lef|ltf|pfmd/.test(s)
            ? 'negative'
            : 'positive';
      const porte = /vitr[ée]e/.test(l) ? 'vitree' : /pleine/.test(l) ? 'pleine' : undefined;
      const L = litres(v);
      const volume = L === undefined ? undefined : L <= 150 ? '150' : L <= 400 ? '400' : L <= 800 ? '800' : '2000';
      return { usage, temp, porte, volume };
    },
  },
};

/** Facettes dont chaque version d'une collection filtrée doit avoir une valeur. */
export const facettesObligatoires = {
  'armoires-refrigerees': ['temp', 'usage', 'porte', 'portes'],
  'armoires-a-chariots': ['chariots', 'format', 'acces'],
  'tables-refrigerees': ['type', 'temp'],
  'cellules-refroidissement': ['niveaux'],
  'arrieres-bars': ['type'],
  'vitrines-refrigerees': ['type', 'temp'],
  'vitrines-patisserie-glaces': ['type', 'temp'],
  'caves-a-vin': ['zones', 'pose'],
  buffets: ['type', 'format'],
  'machines-a-glacons': ['glacon'],
  'froid-medical': ['usage'],
};

// ===========================================================================
// AUTRES RAYONS (11/12/2026) — Cuisson, Fours, Préparation, Laverie,
// Buanderie, Consommables. Même principe : des valeurs déduites des libellés.
// ===========================================================================

/** Énergie d'une version de cuisson : le libellé d'abord, le nom de fiche ensuite. */
function energie(p, v) {
  const l = lib(v);
  if (/\bgaz\b|propane/.test(l)) return 'gaz';
  if (/électrique|induction|vitrocéramique|fonte/.test(l)) return 'electrique';
  const n = p.nom.toLowerCase();
  if (/\bgaz\b/.test(n) && !/électrique/.test(n)) return 'gaz';
  return 'electrique';
}
const ENERGIE = { cle: 'energie', nom: 'Énergie', options: [['gaz', 'Gaz'], ['electrique', 'Électrique']] };

/** Ligne de cuisson Angelo Po (700 / 900) ou appareil à poser. */
function ligne(p, v) {
  const t = `${p.nom} ${v.label}`;
  if (/ligne 700/.test(v.label)) return '700';
  if (/ligne 900/.test(v.label)) return '900';
  if (/ligne 700 et 900|lignes 700 et 900/.test(p.nom)) return undefined;
  if (/ligne 700/.test(t)) return '700';
  if (/ligne 900/.test(t)) return '900';
  if (p.marque === 'Bartscher') return 'poser';
  return undefined;
}
const LIGNE = { cle: 'ligne', nom: 'Gamme', options: [['700', 'Ligne 700'], ['900', 'Ligne 900'], ['poser', 'À poser (comptoir)']] };

/** Capacité de linge en kg : libellé, nom, puis numéro de modèle (PWM 508 → 8 kg). */
function kgLinge(p, v) {
  const m = v.label.match(/(\d+)(?: à \d+)? kg/) || p.nom.match(/(\d+)(?: à \d+)? kg/) || p.nom.match(/P[WD][RMW] ?\d*?(\d\d)\b/);
  return m ? Number(m[1]) : undefined;
}

/** Contenance d'un consommable, en L ou kg (le premier nombre suivi de L ou kg). */
function contenance(v) {
  const m = v.label.match(/(\d+(?:,\d+)?)\s*(l|kg)\b/i);
  return m ? Number(m[1].replace(',', '.')) : undefined;
}

const MACHINES_CONSO = [
  ['lave-vaisselle', 'Lave-vaisselle'],
  ['lave-verres', 'Lave-verres'],
  ['four', 'Four mixte'],
  ['lave-batterie', 'Lave-batterie'],
  ['adoucisseur', 'Adoucisseur'],
  ['lave-linge', 'Lave-linge'],
];
const FACETTES_CONSO = [
  { cle: 'machine', nom: 'Pour quelle machine', options: MACHINES_CONSO },
  { cle: 'format', nom: 'Format', options: [['5', 'Jusqu’à 6 L ou kg'], ['12', '10 à 12 L ou kg'], ['25', '20 à 25 L ou kg']] },
  {
    cle: 'special', nom: 'Usage particulier',
    options: [['eau-dure', 'Eau dure'], ['verres', 'Spécial verres'], ['chlore', 'Chloré'], ['plastiques', 'Plastiques']],
  },
];
function attributsConso(p, v) {
  const L = contenance(v);
  const n = `${p.nom}`.toLowerCase();
  const special = [];
  if (/eau dure/.test(n)) special.push('eau-dure');
  if (/verres/.test(n)) special.push('verres');
  if (/chlor/.test(n)) special.push('chlore');
  if (/plastique/.test(n)) special.push('plastiques');
  return {
    machine: (p.machines || []).filter((m) => MACHINES_CONSO.some(([x]) => x === m)),
    format: L === undefined ? undefined : L <= 6 ? '5' : L <= 12 ? '12' : L <= 25 ? '25' : undefined,
    special,
  };
}
const conso = (nom) => ({ nom, facettes: FACETTES_CONSO, raccourcis: [], attributs: attributsConso });

Object.assign(filtresCollections, {
  // ---- Cuisson -------------------------------------------------------------
  'sauteuses-multifonctions': {
    nom: ['sauteuse', 'sauteuses'],
    facettes: [
      { cle: 'pression', nom: 'Cuisson sous pression', options: [['oui', 'Avec'], ['non', 'Sans']] },
      { cle: 'pose', nom: 'Installation', options: [['sol', 'Au sol ou sur table'], ['soubassement', 'Sur soubassement']] },
    ],
    raccourcis: [['pression', 'oui', 'Sous pression']],
    attributs(p, v) {
      return { pression: /pression/.test(lib(v)) ? 'oui' : 'non', pose: /soubassement/.test(lib(v)) ? 'soubassement' : 'sol' };
    },
  },
  fourneaux: {
    nom: ['fourneau', 'fourneaux'],
    facettes: [
      ENERGIE,
      LIGNE,
      { cle: 'type', nom: 'Type', options: [['feux', 'Feux vifs'], ['coup-de-feu', 'Plaque coup de feu'], ['plaques', 'Plaques électriques']] },
      { cle: 'feux', nom: 'Feux ou zones', options: [['2', '2'], ['4', '4'], ['6', '6']] },
      { cle: 'dessous', nom: 'Dessous', options: [['four', 'Sur four'], ['placard', 'Sur placard'], ['poser', 'À poser']] },
    ],
    raccourcis: [['energie', 'gaz', 'Gaz'], ['energie', 'electrique', 'Électrique'], ['ligne', '700', 'Ligne 700'], ['ligne', '900', 'Ligne 900'], ['dessous', 'four', 'Sur four']],
    attributs(p, v) {
      const l = lib(v);
      const type = /coup-de-feu/.test(p.slug) ? 'coup-de-feu' : /electrique/.test(p.slug) ? 'plaques' : 'feux';
      const m = l.match(/(\d) (feux|zones|plaques)/);
      return {
        energie: energie(p, v),
        ligne: ligne(p, v),
        type,
        feux: m ? m[1] : undefined,
        dessous: /four/.test(l) ? 'four' : /placard/.test(l) ? 'placard' : 'poser',
      };
    },
  },
  friteuses: {
    nom: ['friteuse', 'friteuses'],
    facettes: [
      ENERGIE,
      LIGNE,
      { cle: 'cuves', nom: 'Cuves', options: [['1', '1 cuve'], ['2', '2 cuves']] },
      { cle: 'litres', nom: 'Contenance par cuve', options: [['8', '8 à 10 L'], ['15', '15 à 16 L'], ['21', '21 à 22 L']] },
    ],
    raccourcis: [['energie', 'gaz', 'Gaz'], ['energie', 'electrique', 'Électrique'], ['cuves', '2', '2 cuves'], ['ligne', 'poser', 'À poser']],
    attributs(p, v) {
      const l = lib(v);
      const L = Number((l.match(/(\d+)(?: \+ \d+)? l\b|de (\d+) l/) || []).slice(1).find(Boolean));
      return {
        energie: energie(p, v),
        ligne: ligne(p, v),
        cuves: /2 cuves/.test(l) ? '2' : '1',
        litres: !L ? undefined : L <= 10 ? '8' : L <= 16 ? '15' : '21',
      };
    },
  },
  'planchas-grillades': {
    nom: ['appareil', 'appareils'],
    facettes: [
      { cle: 'type', nom: 'Type', options: [['plancha', 'Plancha'], ['contact', 'Grill contact'], ['lave', 'Grillade et pierre de lave']] },
      ENERGIE,
      LIGNE,
      { cle: 'largeur', nom: 'Largeur', options: [['400', 'Jusqu’à 400 mm'], ['800', '650 à 800 mm'], ['980', '980 mm']] },
    ],
    raccourcis: [['type', 'plancha', 'Planchas'], ['type', 'contact', 'Grills contact'], ['type', 'lave', 'Pierre de lave'], ['energie', 'gaz', 'Gaz']],
    attributs(p, v) {
      const s = p.slug;
      const mm = millimetres(v);
      return {
        type: /plancha/.test(s) ? 'plancha' : /contact/.test(s) ? 'contact' : 'lave',
        energie: energie(p, v),
        ligne: ligne(p, v),
        largeur: mm === undefined ? undefined : mm <= 400 ? '400' : mm <= 800 ? '800' : '980',
      };
    },
  },
  'marmites-sauteuses': {
    nom: ['appareil', 'appareils'],
    facettes: [
      { cle: 'type', nom: 'Type', options: [['marmite', 'Marmite'], ['sauteuse', 'Sauteuse basculante']] },
      ENERGIE,
      LIGNE,
      { cle: 'capacite', nom: 'Capacité', options: [['60', '60 L'], ['100', '100 L'], ['140', '140 L']] },
    ],
    raccourcis: [['type', 'marmite', 'Marmites'], ['type', 'sauteuse', 'Sauteuses'], ['energie', 'gaz', 'Gaz'], ['energie', 'electrique', 'Électrique']],
    attributs(p, v) {
      const L = (lib(v).match(/(\d+) l\b/) || [])[1];
      return { type: /marmite/.test(p.slug) ? 'marmite' : 'sauteuse', energie: energie(p, v), ligne: ligne(p, v), capacite: L };
    },
  },
  'bains-marie-maintien-chaud': {
    nom: ['appareil', 'appareils'],
    facettes: [LIGNE, { cle: 'type', nom: 'Type', options: [['gn', 'Bacs GN'], ['pots', 'Pots (Hotpot)']] }],
    raccourcis: [],
    attributs(p, v) {
      return { ligne: ligne(p, v), type: /hotpot/i.test(v.label) ? 'pots' : 'gn' };
    },
  },
  'induction-snacking': {
    nom: ['appareil', 'appareils'],
    facettes: [{ cle: 'type', nom: 'Type', options: [['induction', 'Induction et wok'], ['salamandre', 'Salamandre'], ['micro-ondes', 'Micro-ondes']] }],
    raccourcis: [['type', 'induction', 'Induction'], ['type', 'salamandre', 'Salamandres'], ['type', 'micro-ondes', 'Micro-ondes']],
    attributs(p) {
      return { type: /induction/.test(p.slug) ? 'induction' : /salamandre/.test(p.slug) ? 'salamandre' : 'micro-ondes' };
    },
  },
  'accessoires-ivario': {
    nom: ['accessoire', 'accessoires'],
    facettes: [{ cle: 'pour', nom: 'Pour', options: [['2-s', 'iVario 2-S'], ['l', 'iVario L et XL']] }],
    raccourcis: [],
    attributs(p, v) {
      return { pour: /2-s/i.test(p.slug + ' ' + v.label) ? '2-s' : 'l' };
    },
  },

  // ---- Fours ---------------------------------------------------------------
  'fours-mixtes': {
    nom: ['four', 'fours'],
    facettes: [
      { cle: 'niveaux', nom: 'Niveaux', options: [['xs', 'XS (6 × 2/3)'], ['6', '6 niveaux'], ['10', '10 niveaux'], ['20', '20 niveaux']] },
      { cle: 'gamme', nom: 'Gamme', options: [['pro', 'iCombi Pro'], ['classic', 'iCombi Classic']] },
      { cle: 'energie', nom: 'Énergie', options: [['electrique', 'Électrique'], ['gaz', 'Gaz naturel'], ['propane', 'Propane']] },
      { cle: 'gn', nom: 'Format des grilles', options: [['1-1', 'GN 1/1'], ['2-1', 'GN 2/1'], ['2-3', 'GN 2/3']] },
    ],
    raccourcis: [['niveaux', '6', '6 niveaux'], ['niveaux', '10', '10 niveaux'], ['niveaux', '20', '20 niveaux'], ['energie', 'electrique', 'Électriques'], ['energie', 'gaz', 'Gaz']],
    attributs(p, v) {
      const m = p.nom.match(/(XS )?(\d+)-(\d)\/(\d)/);
      const l = lib(v);
      return {
        niveaux: !m ? undefined : m[1] ? 'xs' : m[2],
        gamme: /classic/i.test(p.nom) ? 'classic' : 'pro',
        energie: /propane/.test(l) ? 'propane' : /gaz/.test(l) ? 'gaz' : 'electrique',
        gn: m ? `${m[3]}-${m[4]}` : undefined,
      };
    },
  },
  'accessoires-fours-mixtes': {
    nom: ['accessoire', 'accessoires'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [['pose', 'Soubassement et superposition'], ['hotte', 'Hotte et condenseur'], ['cuisson', 'Plaques, grilles et bacs'], ['fumoir', 'Fumoir']],
      },
      { cle: 'gn', nom: 'Format', options: [['1-1', 'GN 1/1'], ['2-1', 'GN 2/1'], ['2-3', 'GN 2/3'], ['1-3', 'GN 1/3']] },
    ],
    raccourcis: [['type', 'pose', 'Soubassements'], ['type', 'hotte', 'Hottes'], ['type', 'cuisson', 'Plaques et grilles']],
    attributs(p, v) {
      const s = p.slug;
      const type = /soubassement|combi-duo/.test(s) ? 'pose' : /ultravent|condenseur/.test(s) ? 'hotte' : /smoker/.test(s) ? 'fumoir' : 'cuisson';
      const m = v.label.match(/(\d)\/(\d) GN/);
      return { type, gn: type === 'cuisson' && m ? `${m[1]}-${m[2]}` : undefined };
    },
  },
  'fours-a-pizza': {
    nom: ['four', 'fours'],
    facettes: [
      { cle: 'type', nom: 'Type', options: [['electrique', 'Four électrique'], ['napolitain', 'Napolitain']] },
      { cle: 'chambres', nom: 'Chambres', options: [['1', '1 chambre'], ['2', '2 chambres']] },
      { cle: 'pizzas', nom: 'Pizzas à la fois', options: [['5', '4 ou 5'], ['9', '6 à 9'], ['18', '12 à 18']] },
      { cle: 'diametre', nom: 'Diamètre des pizzas', options: [['25', 'Ø 25 cm'], ['30', 'Ø 30 cm'], ['35', 'Ø 35 cm']] },
    ],
    raccourcis: [['chambres', '1', '1 chambre'], ['chambres', '2', '2 chambres'], ['type', 'napolitain', 'Napolitain']],
    attributs(p, v) {
      const l = lib(v);
      const napo = /napolitaine/.test(p.slug);
      const double = l.match(/2 x (\d+) pizzas/);
      const simple = l.match(/(\d+) pizzas/);
      const n = double ? 2 * Number(double[1]) : simple ? Number(simple[1]) : undefined;
      const d = (l.match(/ø (\d+)/) || [])[1];
      return {
        type: napo ? 'napolitain' : 'electrique',
        chambres: napo ? undefined : /2 (chambres|enceintes)/.test(l) ? '2' : /1 (chambre|enceinte)/.test(l) ? '1' : undefined,
        pizzas: n === undefined ? undefined : n <= 5 ? '5' : n <= 9 ? '9' : '18',
        diametre: d,
      };
    },
  },

  // ---- Préparation ---------------------------------------------------------
  petrins: {
    nom: ['pétrin', 'pétrins'],
    facettes: [
      { cle: 'tete', nom: 'Tête et cuve', options: [['fixe', 'Tête et cuve fixes'], ['relevable', 'Tête relevable, cuve amovible']] },
      { cle: 'cuve', nom: 'Cuve', options: [['22', '10 à 22 L'], ['42', '25 à 42 L'], ['120', '53 L et plus']] },
      { cle: 'tension', nom: 'Alimentation', options: [['230', '230 V monophasé'], ['400', '400 V triphasé']] },
    ],
    raccourcis: [['tete', 'fixe', 'Tête fixe'], ['tete', 'relevable', 'Tête relevable'], ['tension', '230', '230 V']],
    attributs(p, v) {
      const L = Number((v.label.match(/(\d+) L/) || [])[1]);
      return {
        tete: /relevable/.test(p.slug) ? 'relevable' : /fixe/.test(p.slug) ? 'fixe' : undefined,
        cuve: !L ? undefined : L <= 22 ? '22' : L <= 42 ? '42' : '120',
        tension: (v.label.match(/(230|400) V/) || [])[1],
      };
    },
  },
  'machines-a-chantilly': {
    nom: ['machine', 'machines'],
    facettes: [
      { cle: 'cuve', nom: 'Cuve', options: [['2', '2 L'], ['5', '5 L']] },
      { cle: 'commande', nom: 'Commandes', options: [['mecanique', 'Mécaniques'], ['portions', 'Électroniques, dosage des portions']] },
    ],
    raccourcis: [['cuve', '2', '2 L'], ['cuve', '5', '5 L']],
    attributs(p, v) {
      const l = lib(v);
      return { cuve: (l.match(/(\d) l\b/) || [])[1], commande: /continuo/.test(l) ? undefined : /mécanique/.test(l) ? 'mecanique' : 'portions' };
    },
  },

  // ---- Laverie -------------------------------------------------------------
  'lave-vaisselle-professionnel': {
    nom: ['machine', 'machines'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [['lave-verres', 'Lave-verres'], ['frontal', 'Lave-vaisselle frontal'], ['capot', 'Lave-vaisselle à capot'], ['pack', 'Pack subventionné'], ['option', 'Option']],
      },
      { cle: 'taille', nom: 'Taille', options: [['S', 'S'], ['M', 'M'], ['L', 'L'], ['XL', 'XL']] },
      {
        cle: 'equipement', nom: 'Équipement',
        options: [
          ['standard', 'Version standard'],
          ['energy', 'Récupération de chaleur (Energy)'],
          ['cool', 'Rinçage à 65 °C (Cool)'],
          ['adoucisseur', 'Adoucisseur intégré'],
          ['osmoseur', 'Osmoseur'],
          ['climate', 'Pompe à chaleur (ClimatePlus)'],
        ],
      },
    ],
    raccourcis: [['type', 'lave-verres', 'Lave-verres'], ['type', 'frontal', 'Frontaux'], ['type', 'capot', 'À capot'], ['type', 'pack', 'Pack subventionné']],
    attributs(p, v) {
      const s = p.slug;
      const l = lib(v);
      if (/options/.test(s)) return { type: 'option' };
      const type = /pack/.test(s)
        ? ['lave-verres', 'pack']
        : /excellence/.test(s)
          ? 'lave-verres'
          : /uc-s|uc-m/.test(s)
            ? ['lave-verres', 'frontal']
            : /uc-/.test(s)
              ? 'frontal'
              : 'capot';
      const taille = (v.label.match(/(?:UC|PT)-(S|M|L|XL)\b/) || [])[1];
      const eq = [];
      if (/energy|récupération/.test(l)) eq.push('energy');
      if (/cool/.test(l)) eq.push('cool');
      if (/adoucisseur|iplus|bibloc/.test(l)) eq.push('adoucisseur');
      if (/osmoseur|excellence|pack/.test(l + s)) eq.push('osmoseur');
      if (/climate/.test(l)) eq.push('climate');
      if (!eq.length) eq.push('standard');
      return { type, taille, equipement: eq };
    },
  },
  'lave-ustensiles': {
    nom: ['machine', 'machines'],
    facettes: [
      { cle: 'type', nom: 'Type', options: [['uf', 'Lave-ustensiles UF'], ['gs', 'GS 630'], ['option', 'Option']] },
      { cle: 'taille', nom: 'Taille', options: [['M', 'M'], ['L', 'L'], ['XL', 'XL']] },
      { cle: 'equipement', nom: 'Équipement', options: [['standard', 'Version standard'], ['energy', 'Condenseur de buées (Energy)']] },
    ],
    raccourcis: [],
    attributs(p, v) {
      const s = p.slug;
      if (/options/.test(s)) return { type: 'option' };
      return {
        type: /gs-630/.test(s) ? 'gs' : 'uf',
        taille: (v.label.match(/UF-(M|L|XL)\b/) || [])[1],
        equipement: /energy/i.test(v.label) ? 'energy' : 'standard',
      };
    },
  },
  'traitement-eau-laverie': {
    nom: ['appareil', 'appareils'],
    facettes: [{ cle: 'type', nom: 'Type', options: [['adoucisseur', 'Adoucisseur'], ['osmoseur', 'Osmoseur']] }],
    raccourcis: [['type', 'adoucisseur', 'Adoucisseurs'], ['type', 'osmoseur', 'Osmoseurs']],
    attributs(p) {
      return { type: /osmoseur/.test(p.slug) ? 'osmoseur' : 'adoucisseur' };
    },
  },

  // ---- Buanderie -----------------------------------------------------------
  'lave-linge-professionnels': {
    nom: ['lave-linge', 'lave-linge'],
    facettes: [
      { cle: 'kg', nom: 'Capacité', options: [['8', '6 à 8 kg'], ['12', '9 à 12 kg'], ['20', '14 à 25 kg'], ['35', '27 à 35 kg']] },
      {
        cle: 'usage', nom: 'Usage',
        options: [['pro', 'Professionnel'], ['ses', 'Libre-service'], ['smartbiz', 'Semi-professionnel'], ['colonne', 'Colonne lavage + séchage']],
      },
      { cle: 'chauffage', nom: 'Chauffage', options: [['electrique', 'Électrique'], ['vapeur', 'Vapeur'], ['eau-chaude', 'Eau chaude, sans chauffage']] },
      { cle: 'vidange', nom: 'Vidange', options: [['pompe', 'Pompe de vidange'], ['clapet', 'Clapet ou vanne (gravitaire)']] },
    ],
    raccourcis: [['kg', '8', '6-8 kg'], ['kg', '12', '9-12 kg'], ['kg', '20', '14-25 kg'], ['kg', '35', '27-35 kg'], ['usage', 'ses', 'Libre-service']],
    attributs(p, v) {
      const kg = kgLinge(p, v);
      const t = txt(p, v);
      const l = lib(v);
      return {
        kg: kg === undefined ? undefined : kg <= 8 ? '8' : kg <= 12 ? '12' : kg <= 25 ? '20' : '35',
        usage: /colonne/.test(t) ? 'colonne' : /libre-service|\bses\b/.test(t) ? 'ses' : /smartbiz/.test(t) ? 'smartbiz' : 'pro',
        chauffage: /vapeur/.test(l) ? 'vapeur' : /sans chauffage/.test(l) ? 'eau-chaude' : 'electrique',
        vidange: /pompe de vidange|vidange par pompe/.test(l) ? 'pompe' : /clapet de vidange|vidange par vanne/.test(l) ? 'clapet' : undefined,
      };
    },
  },
  'seche-linge-professionnels': {
    nom: ['sèche-linge', 'sèche-linge'],
    facettes: [
      { cle: 'energie', nom: 'Énergie', options: [['electrique', 'Électrique'], ['gaz', 'Gaz'], ['pac', 'Pompe à chaleur'], ['vapeur', 'Vapeur']] },
      { cle: 'kg', nom: 'Capacité', options: [['11', '8 à 12 kg'], ['18', '14 à 18 kg'], ['22', '22 à 24 kg'], ['44', '28 à 44 kg']] },
      {
        cle: 'commande', nom: 'Commande',
        options: [['rop', 'Sonde d’humidité (ROP)'], ['top', 'Minuterie (TOP)'], ['cop', 'Libre-service (COP)'], ['tactile', 'Écran tactile'], ['em', 'Électromécanique']],
      },
      { cle: 'largeur', nom: 'Encombrement', options: [['etroit', 'Étroit (SlimLine)'], ['standard', 'Standard']] },
    ],
    raccourcis: [['energie', 'electrique', 'Électriques'], ['energie', 'gaz', 'Gaz'], ['energie', 'pac', 'Pompe à chaleur'], ['commande', 'cop', 'Libre-service']],
    attributs(p, v) {
      const kg = kgLinge(p, v);
      const l = lib(v);
      const r = v.label;
      return {
        energie: /pompe à chaleur|\bHP\b|HPi/.test(r + ' ' + p.nom) ? 'pac' : /vapeur/.test(l) ? 'vapeur' : /gaz|\bG\b/.test(r) ? 'gaz' : 'electrique',
        kg: kg === undefined ? undefined : kg <= 12 ? '11' : kg <= 18 ? '18' : kg <= 24 ? '22' : '44',
        commande: /\bROP\b/.test(r) || /sonde/.test(l) ? 'rop' : /\bTOP\b/.test(r) ? 'top' : /\bCOP\b/.test(r) ? 'cop' : /écran tactile|HPi/.test(r) ? 'tactile' : /électromécanique/.test(l) ? 'em' : undefined,
        largeur: /slimline|étroit/i.test(p.nom) ? 'etroit' : 'standard',
      };
    },
  },
  'repassage-finition': {
    nom: ['appareil', 'appareils'],
    facettes: [{ cle: 'type', nom: 'Type', options: [['cylindre', 'Repasseuse à cylindre'], ['table', 'Table de repassage'], ['generateur', 'Générateur de vapeur'], ['centre', 'Centre de repassage']] }],
    raccourcis: [],
    attributs(p) {
      return { type: /centre/.test(p.slug) ? 'centre' : /table/.test(p.slug) ? 'table' : /generateur/.test(p.slug) ? 'generateur' : 'cylindre' };
    },
  },
  'accessoires-blanchisserie': {
    nom: ['accessoire', 'accessoires'],
    facettes: [
      {
        cle: 'type', nom: 'Type',
        options: [['socle', 'Socle et superposition'], ['paiement', 'Monnayeur et paiement'], ['chariot', 'Chariot à linge'], ['dosage', 'Dosage et options'], ['repassage', 'Accessoire de repassage']],
      },
    ],
    raccourcis: [['type', 'socle', 'Socles'], ['type', 'paiement', 'Paiement'], ['type', 'dosage', 'Dosage']],
    attributs(p) {
      const s = p.slug;
      return {
        type: /monnayeur|paiement|jetons/.test(s) ? 'paiement' : /repassage/.test(s) ? 'repassage' : /chariot/.test(s) ? 'chariot' : /pompes|dos/.test(s) ? 'dosage' : 'socle',
      };
    },
  },

  // ---- Consommables --------------------------------------------------------
  'detergents-lave-vaisselle': conso(['détergent', 'détergents']),
  'liquides-de-rincage': conso(['produit', 'produits']),
  'entretien-machine-laverie': conso(['produit', 'produits']),
  'entretien-four-rational': conso(['produit', 'produits']),
  'granules-lave-batterie': conso(['produit', 'produits']),
  'traitement-eau': conso(['produit', 'produits']),
  'lessives-blanchisserie': conso(['produit', 'produits']),
});

Object.assign(facettesObligatoires, {
  fourneaux: ['energie', 'type', 'dessous'],
  friteuses: ['energie', 'cuves'],
  'planchas-grillades': ['type', 'energie'],
  'marmites-sauteuses': ['type', 'energie'],
  'fours-mixtes': ['niveaux', 'gamme', 'energie', 'gn'],
  'fours-a-pizza': ['type'],
  petrins: ['cuve'],
  'lave-vaisselle-professionnel': ['type'],
  'lave-linge-professionnels': ['kg', 'usage'],
  'seche-linge-professionnels': ['energie', 'kg'],
  'accessoires-blanchisserie': ['type'],
});

// ---------------------------------------------------------------------------
// Filtres d'un RAYON entier (en plus de la catégorie, de la marque et du prix).
// Consommables : la page d'arrivée du QR code ; on y cherche d'abord « pour
// quelle machine ». Cuisson : gaz ou électrique, ligne 700 / 900.
// ---------------------------------------------------------------------------
export const filtresRayons = {
  consommables: {
    facettes: FACETTES_CONSO,
    raccourcis: [
      ['machine', 'lave-vaisselle', 'Lave-vaisselle'],
      ['machine', 'lave-verres', 'Lave-verres'],
      ['machine', 'four', 'Four'],
      ['machine', 'lave-linge', 'Linge'],
      ['col', 'traitement-eau', 'Sel'],
    ],
    attributs: attributsConso,
  },
  cuisson: {
    facettes: [ENERGIE, LIGNE],
    raccourcis: [['energie', 'gaz', 'Gaz'], ['energie', 'electrique', 'Électrique'], ['ligne', '700', 'Ligne 700'], ['ligne', '900', 'Ligne 900'], ['ligne', 'poser', 'À poser']],
    attributs(p, v) {
      if (p.marque === 'Rational') return { energie: 'electrique' };
      return { energie: energie(p, v), ligne: ligne(p, v) };
    },
  },
};

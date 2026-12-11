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

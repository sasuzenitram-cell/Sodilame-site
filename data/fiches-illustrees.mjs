// ---------------------------------------------------------------------------
// FICHES PRODUIT ILLUSTRÉES — modèle validé par Mathieu le 31/12/2026
//
// Une machine passe sur la fiche illustrée dès qu'elle a une entrée ici, clé =
// sa référence (p.ref). Les autres fiches gardent leur présentation. Un bloc
// sans données ne s'affiche pas : on n'invente jamais un chiffre.
//
// 11 lave-linge Miele depuis le 31/12/2026 (PWM 906, 507, 508, 908, 509, 909,
// 511, 912, 514, 916, 520). Attention, les cotes changent d'une version à
// l'autre (inox plus large, vanne plus profonde, WP plus haute) : `cotes` suit
// l'ordre des conditionnements du catalogue, vérifié sur les fiches Miele.
//
// SOURCES : chaque chiffre vient de la fiche officielle du fabricant (lien
// `ficheMiele` des versions dans data/miele.mjs). Les prix, eux, ne sont PAS
// ici : ils viennent du catalogue (data/miele-tarif.mjs), comme partout.
//
// RÈGLES (brief du 31/12/2026, décisions de Mathieu) :
// — garantie affichée : « Garantie SODILAME 2 ans, pièces et main-d'œuvre » ;
//   la prise en charge du déplacement n'est JAMAIS écrite sur le site ;
// — délai RATIONAL : 4 à 10 jours (Mathieu, 31/12/2026) ;
// — délai Miele : 2 à 4 semaines (exception voulue à la règle « pas de
//   promesse de délai ») ;
// — pas d'équivalence « nombre de chambres » : Miele n'en publie pas ;
// — calculateur : le coût d'UN cycle, jamais un total annuel ;
// — photos Miele utilisables (SODILAME est revendeur Miele) ;
// — textes écrits pour SODILAME : ni copie de Miele, ni d'Expert Blanchisserie.
// ---------------------------------------------------------------------------

import { secheLingeMiele } from './illustrees/miele-seche-linge.mjs';
import { autresMiele } from './illustrees/miele-autres.mjs';
import { rational } from './illustrees/rational.mjs';

export const GARANTIE = 'Garantie SODILAME 2 ans, pièces et main-d’œuvre';
export const DELAIS = { 'Miele Professional': '2 à 4 semaines', Rational: '4 à 10 jours' };

/** Tarifs proposés au départ du calculateur : le client met les siens. */
export const TARIFS_EXEMPLE = { eau: 4.5, kwh: 0.22 };

const IMG = '/assets/fiches-illustrees/';

// ---------------------------------------------------------------------------
// Briques communes aux lave-linge Miele. Elles ne contiennent AUCUN chiffre :
// chaque valeur vient des fiches officielles, passées modèle par modèle.
// ---------------------------------------------------------------------------
const fr = (n, d) => n.toLocaleString('fr-FR', { minimumFractionDigits: d ?? 0, maximumFractionDigits: d ?? 3 }).replace(/\u202f/g, ' ');
const NOTE = 'Les vues de détail montrent la gamme Miele Professional, pas forcément ce modèle exact.';
const vue = {
  flex: { src: IMG + 'miele-ecran-flex.jpg', alt: 'Bandeau de commande M Touch Flex d’un lave-linge Miele Professional' },
  select: { src: IMG + 'miele-ecran-select.jpg', alt: 'Bandeau de commande M Select à sélecteur d’un lave-linge Miele Professional' },
  tactile: { src: IMG + 'miele-ecran-tactile.jpg', alt: 'Écran tactile couleur et arrêt d’urgence d’un lave-linge Miele Professional' },
  porte: { src: IMG + 'miele-porte.jpg', alt: 'Hublot ouvert sur un tambour inox Miele' },
  nid: { src: IMG + 'miele-tambour-nid.jpg', alt: 'Tambour inox Miele à surface alvéolée' },
  hublot: { src: IMG + 'miele-tambour-hublot.jpg', alt: 'Intérieur du tambour inox d’un lave-linge Miele, hublot ouvert' },
  colonne: { src: IMG + 'miele-colonne.jpg', alt: 'Lave-linge et sèche-linge Miele Professional superposés en colonne' },
};
const carteImg = (v, titre, texte) => ({ img: v.src, alt: v.alt, titre, texte });
const carte = (chiffre, sous, titre, texte) => ({ chiffre, sous, titre, texte });

/** f / c : [litres, kWh, minutes] par cycle, en eau froide / eau froide et chaude. */
const socle = (m) => ({
  titre: `Lave-linge professionnel Miele ${m.ref}, ${m.kg} kg`,
  gamme: `Miele Professional · gamme ${m.gamme}`,
  chiffres: [
    [`${m.kg} kg`, `par cycle, tambour de ${m.tambour} L`],
    [`${m.f[2]} min`, `le cycle en eau froide, ${m.c[2]} en eau chaude`],
    ['30 000 h', 'de fonctionnement testées par Miele'],
  ],
  noteGalerie: NOTE,
  journee: { kg: m.kg, minutes: m.f[2], cycles: 6, max: 10 },
  cycles: [
    ['Eau froide', m.f[0], m.f[1]],
    ['Eau froide et chaude', m.c[0], m.c[1]],
  ],
  sourceCycles: `fiche technique Miele ${m.ref}, numéro de matériel ${m.fs}`,
});
const carteEauChaude = (m, titre, texte) =>
  carte(`${m.c[2]} min`, `au lieu de ${m.f[2]}, en eau chaude`, titre, `${texte} L’électricité du cycle passe de ${fr(m.f[1], 2)} à ${fr(m.c[1], 2)} kWh.`);

// Raccordements des trois formats de carrosserie.
const EAU_1 = [
  ['Eau froide', '1 tuyau 1/2 pouce, raccord fileté 3/4 de pouce.'],
  ['Eau chaude, si vous la raccordez', '1 tuyau 1/2 pouce, raccord fileté 3/4 de pouce.'],
];
const EAU_3 = [
  ['Eau froide', '3 tuyaux 1/2 pouce, raccords filetés 3/4 de pouce.'],
  ['Eau chaude, si vous la raccordez', '1 tuyau 1/2 pouce, raccord 3/4 de pouce. En option : 2 arrivées d’eau dure.'],
];
const VIDANGE_2 = ['Évacuation', 'Version à pompe : sortie DN 22. Version à vanne : DN 70, par gravité, vers un siphon de sol.'];
const VIDANGE_1 = ['Évacuation', 'Vanne de vidange DN 70, par gravité : un siphon de sol est nécessaire. Pas de pompe.'];
const DOSAGE = ['Dosage automatique', 'Jusqu’à 6 pompes doseuses raccordables, en option. Prévoyez la place des bidons à côté de la machine.'];
const preparer60 = (sol) => [
  ['Électricité', '400 V, deux phases et neutre : 5,5 kW, protection 16 A. En 230 V monophasé : 2,85 kW, protection 16 A.'],
  ...EAU_1, VIDANGE_2, ['Sol', sol], DOSAGE,
];
const preparer70 = (sol) => [
  ['Électricité', 'Triphasé 400 V + neutre. Puissance totale 8,2 kW, dont 7,95 kW de chauffage. Protection 16 A.'],
  ...EAU_1, VIDANGE_2, ['Sol', sol], DOSAGE,
];

const Q_POMPE = {
  q: 'Pompe ou vanne de vidange ?',
  r: 'Tout dépend de votre évacuation. Avec un siphon de sol derrière la machine, la version à vanne se vide par gravité. Sans siphon, prenez la version à pompe. Les deux sont au même prix : nous regardons votre buanderie avant de commander.',
};
const Q_230 = {
  q: 'Peut-on la brancher en 230 V ?',
  r: 'Oui. Miele prévoit un raccordement en 230 V monophasé, avec 2,85 kW au lieu de 5,5 kW en 400 V. L’eau chauffe alors moins vite : si vous enchaînez les cycles, préférez le 400 V.',
};
const Q_DELAI = {
  q: 'Quel est le délai ?',
  r: 'Comptez {delai} entre la commande et la livraison de la machine. La date de pose est confirmée sur votre devis.',
};
const qEauChaude = (m, fin) => ({
  q: 'Faut-il un raccordement à l’eau chaude ?',
  r: `Non, la machine fonctionne en eau froide seule. Avec l’eau chaude en plus, le cycle passe de ${m.f[2]} à ${m.c[2]} minutes et consomme ${fr(m.c[1], 2)} kWh au lieu de ${fr(m.f[1], 2)}. ${fin}`,
});

const VERSIONS_4 = ['Pompe, blanc', 'Vanne, blanc', 'Pompe, inox', 'Vanne, inox'];
const emb = (l, p, h) => ({ l, p, h });

const M906 = { ref: 'PWM 906', kg: 6, tambour: 57, gamme: 'Performance Plus', fs: '11094050', f: [45, 0.95, 59], c: [42, 0.38, 49] };
const M507 = { ref: 'PWM 507', kg: 7, tambour: 64, gamme: 'Performance', fs: '11093990', f: [49, 0.98, 59], c: [46, 0.44, 49] };
const M508 = { ref: 'PWM 508', kg: 8, tambour: 73, gamme: 'Performance', fs: '11921280', f: [51, 1.05, 59], c: [48, 0.5, 49] };
const M908 = { ref: 'PWM 908', kg: 8, tambour: 73, gamme: 'Performance Plus', fs: '11094170', f: [51, 1.05, 59], c: [48, 0.5, 49] };
const M509 = { ref: 'PWM 509', kg: 9, tambour: 80, gamme: 'Performance', fs: '12004750', f: [61.3, 1.3, 54], c: [64.6, 0.3, 49] };
const M909 = { ref: 'PWM 909', kg: 9, tambour: 80, gamme: 'Performance Plus', fs: '11776170', f: [56.2, 1.2, 49], c: [59.3, 0.23, 45] };
const M511 = { ref: 'PWM 511', kg: 11, tambour: 100, gamme: 'Performance', fs: '11776110', f: [78.4, 1.37, 54], c: [75.7, 0.32, 49] };
const M514 = { ref: 'PWM 514', kg: 14, tambour: 130, gamme: 'Performance', fs: '11512020', f: [109.2, 2.8, 56], c: [100.8, 0.98, 49] };
const M916 = { ref: 'PWM 916', kg: 16, tambour: 140, gamme: 'Performance Plus', fs: '11512050', f: [99.2, 2.24, 49], c: [94.4, 0.96, 43] };
const M520 = { ref: 'PWM 520', kg: 20, tambour: 180, gamme: 'Performance', fs: '11512030', f: [156, 4, 58], c: [144, 1.4, 49] };

export const fichesIllustrees = {
  'PWM 906': {
    ...socle(M906),
    versions: VERSIONS_4,
    galerie: [vue.flex, vue.hublot, vue.colonne],
    cartes: [
      carteImg(vue.flex, 'Un écran, vos programmes', 'La commande tactile M Touch Flex se programme : chacun retrouve à l’écran les cycles prévus pour l’établissement.'),
      carteEauChaude(M906, 'Dix minutes de moins par cycle', 'Il suffit de raccorder aussi l’eau chaude.'),
      carteImg(vue.hublot, 'Le linge sort peu mouillé', 'L’essorage monte à 1 600 tr/min. Il reste 48 % d’humidité dans le linge, 45 % après un rinçage chaud.'),
      carteImg(vue.colonne, 'Lave et sèche sur un seul emplacement', 'Avec ses 60 cm de large, elle s’installe en colonne sous un sèche-linge Miele du même format.'),
    ],
    nePasFaire: 'elle ne pèse pas le linge. Dans notre catalogue, la pesée automatique commence avec la version WP du {lien:PWM 912}, 12 kg.',
    cotes: [
      { l: 596, p: 714, h: 850, poids: 99, emb: emb(660, 768, 940) },
      { l: 596, p: 714, h: 850, poids: 100, emb: emb(660, 768, 940) },
      { l: 605, p: 714, h: 850, poids: 99, emb: emb(660, 768, 940) },
      { l: 605, p: 714, h: 850, poids: 100, emb: emb(660, 768, 940) },
    ],
    preparer: preparer60('Charge au sol de 2 820 N, soit environ 290 kg. Machine de 99 à 100 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 908', titre: 'Sèche-linge Miele PDR 908, 8 kg', texte: 'Même largeur et même gamme que le PWM 906, avec un tambour de 130 litres. Il se pose à côté ou au-dessus.' },
    questions: [
      {
        q: 'PWM 906 ou PWM 908 ?',
        barres: [['PWM 906', 6, '6 kg · 57 L'], ['PWM 908', 8, '8 kg · 73 L']],
        r: 'Même encombrement, même écran, même durée de cycle : le PWM 908 lave 2 kg de plus à chaque fois, pour {prix:PWM 908} au lieu de {prix:PWM 906}. Le PWM 906 convient aux petites charges fréquentes. Si vos machines sont toujours pleines, prenez le PWM 908.',
      },
      Q_POMPE, Q_230, qEauChaude(M906, 'C’est intéressant si votre eau chaude est produite à bon prix.'), Q_DELAI,
    ],
  },

  'PWM 507': {
    ...socle(M507),
    versions: VERSIONS_4,
    galerie: [vue.select, vue.hublot, vue.colonne],
    cartes: [
      carteImg(vue.select, 'On tourne, on lance', 'La commande M Select tient en un sélecteur et un afficheur. Un nouvel employé la prend en main tout de suite.'),
      carteEauChaude(M507, 'Plus rapide en eau chaude', 'Un second raccordement, à l’eau chaude, raccourcit chaque lavage.'),
      carteImg(vue.hublot, 'Moins de temps au séchoir', 'À 1 600 tr/min, l’essorage ne laisse que 48 % d’humidité dans le linge, 45 % après un rinçage chaud.'),
      carteImg(vue.colonne, 'Une colonne de 60 cm', 'La place manque ? Le sèche-linge Miele du même format se pose au-dessus.'),
    ],
    nePasFaire: 'elle n’a pas d’écran tactile, les programmes se choisissent au sélecteur. Pour un écran tactile dans le même format, regardez le {lien:PWM 906} ou le {lien:PWM 908}.',
    cotes: [
      { l: 596, p: 714, h: 850, poids: 98, emb: emb(651, 768, 944) },
      { l: 605, p: 714, h: 850, poids: 98, emb: emb(660, 768, 944) },
      { l: 605, p: 714, h: 850, poids: 100, emb: emb(660, 768, 944) },
      { l: 605, p: 714, h: 850, poids: 100, emb: emb(660, 768, 944) },
    ],
    preparer: preparer60('Charge au sol de 2 820 N, soit environ 290 kg. Machine de 98 à 100 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 508', titre: 'Sèche-linge Miele PDR 508, 8 kg', texte: 'La même commande M Select que le PWM 507, et un tambour de 130 litres pour sécher toute la charge.' },
    questions: [
      {
        q: 'PWM 507 ou PWM 508 ?',
        barres: [['PWM 507', 7, '7 kg · 64 L'], ['PWM 508', 8, '8 kg · 73 L']],
        r: 'Le PWM 508 lave 1 kg de plus par cycle, pour {prix:PWM 508} au lieu de {prix:PWM 507}. Commande, essorage et durée sont identiques. Le PWM 507 est le lave-linge professionnel Miele le plus accessible de notre catalogue.',
      },
      Q_POMPE, Q_230, qEauChaude(M507, 'À voir selon la façon dont votre eau chaude est produite.'), Q_DELAI,
    ],
  },

  'PWM 508': {
    ...socle(M508),
    versions: ['À pompe', 'À vanne'],
    galerie: [vue.select, vue.hublot, vue.colonne],
    cartes: [
      carteImg(vue.select, 'Simple pour toute l’équipe', 'Un sélecteur, un afficheur, des programmes professionnels : la commande M Select se passe de formation.'),
      carteEauChaude(M508, 'Un cycle raccourci de dix minutes', 'Raccordée aussi à l’eau chaude, la machine chauffe moins.'),
      carteImg(vue.hublot, '8 kg dans un tambour de 73 litres', 'Et un essorage à 1 600 tr/min : il reste 48 % d’humidité dans le linge, 45 % après un rinçage chaud.'),
      carteImg(vue.colonne, 'Le séchoir se pose dessus', 'Lavage et séchage tiennent sur 60 cm de large avec un sèche-linge Miele du même format.'),
    ],
    nePasFaire: 'elle n’a pas d’écran tactile. Le {lien:PWM 908} lave la même charge avec la commande tactile M Touch Flex.',
    cotes: [
      { l: 596, p: 714, h: 850, poids: 103, emb: emb(660, 768, 940) },
      { l: 596, p: 714, h: 850, poids: 103, emb: emb(660, 768, 940) },
    ],
    preparer: preparer60('Charge au sol de 2 820 N, soit environ 290 kg. Machine de 103 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 508', titre: 'Sèche-linge Miele PDR 508, 8 kg', texte: 'Même capacité, même largeur, même commande M Select. Il existe en évacuation ou à pompe à chaleur.' },
    questions: [
      {
        q: 'PWM 508 ou PWM 908 ?',
        r: 'La charge, la durée du cycle et les consommations sont les mêmes. La différence tient à la commande : sélecteur M Select sur le PWM 508, écran tactile M Touch Flex sur le PWM 908. Comptez {prix:PWM 508} pour l’un et {prix:PWM 908} pour l’autre. Le PWM 908 existe aussi en inox.',
      },
      Q_POMPE, Q_230, qEauChaude(M508, 'Le gain dépend du coût de votre eau chaude.'), Q_DELAI,
    ],
  },

  'PWM 908': {
    ...socle(M908),
    versions: VERSIONS_4,
    galerie: [vue.flex, vue.hublot, vue.colonne],
    cartes: [
      carteImg(vue.flex, 'Un programme par type de linge', 'Draps, éponge, tenues : la commande tactile M Touch Flex se programme selon ce que vous lavez.'),
      carteEauChaude(M908, 'L’eau chaude accélère le lavage', 'Avec un raccordement à l’eau chaude en plus, le cycle perd dix minutes.'),
      carteImg(vue.hublot, 'Un essorage à 1 600 tours', 'Le linge garde 48 % d’humidité, 45 % après un rinçage chaud. Le séchoir travaille moins longtemps.'),
      carteImg(vue.colonne, 'En colonne, elle libère le sol', 'Un sèche-linge Miele de 60 cm se pose au-dessus. Utile quand la buanderie est petite.'),
    ],
    nePasFaire: 'elle ne pèse pas le linge. Pour doser sur la charge réelle, il faut passer à la version WP du {lien:PWM 912}, 12 kg.',
    cotes: [
      { l: 596, p: 714, h: 850, poids: 103, emb: emb(660, 768, 940) },
      { l: 596, p: 714, h: 850, poids: 103, emb: emb(660, 768, 940) },
      { l: 605, p: 714, h: 850, poids: 103, emb: emb(660, 768, 940) },
      { l: 605, p: 714, h: 850, poids: 103, emb: emb(660, 768, 940) },
    ],
    preparer: preparer60('Charge au sol de 2 820 N, soit environ 290 kg. Machine de 103 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 908', titre: 'Sèche-linge Miele PDR 908, 8 kg', texte: 'Même capacité et même écran tactile que le PWM 908. Il existe en évacuation ou à pompe à chaleur.' },
    questions: [
      {
        q: 'PWM 908 ou PWM 909 ?',
        barres: [['PWM 908', 8, '8 kg · 73 L'], ['PWM 909', 9, '9 kg · 80 L']],
        r: 'Le PWM 909 lave 1 kg de plus, en 49 minutes au lieu de 59, pour {prix:PWM 909} au lieu de {prix:PWM 908}. Il est plus large (700 mm au lieu de 596) et demande du triphasé, 8,2 kW. Le PWM 908 garde l’avantage dans une petite buanderie, en colonne avec son séchoir.',
      },
      Q_POMPE, Q_230, qEauChaude(M908, 'C’est rentable si vous avez déjà une production d’eau chaude économique.'), Q_DELAI,
    ],
  },

  'PWM 509': {
    ...socle(M509),
    versions: ['À pompe', 'À vanne'],
    galerie: [vue.porte, vue.nid, vue.hublot],
    cartes: [
      carte('34 min', 'le programme ECO, en eau froide', 'Un cycle court pour les pics', 'En programme ECO, elle lave en 34 minutes avec 54,2 litres d’eau et 0,9 kWh.'),
      carteEauChaude(M509, 'Quatre fois moins d’électricité', 'L’eau arrive déjà chaude, la machine n’a presque plus rien à chauffer.'),
      carteImg(vue.porte, 'Facile à charger', 'La porte s’ouvre à 180° sur une ouverture de 370 mm : le linge entre et sort sans forcer.'),
      carte('70 cm', 'de large, 1,02 m de haut', '9 kg sans machine géante', 'Un vrai format professionnel, triphasé, qui passe par une porte de 80 cm.'),
    ],
    nePasFaire: 'elle essore à 1 200 tr/min, contre 1 300 pour le {lien:PWM 909}. Si le séchage est votre point faible, comparez les deux.',
    enUneFois: [[1, 'couette synthétique'], [2, 'oreillers synthétiques'], [1, 'couette en plumes'], [2, 'oreillers en plumes']],
    cotes: [
      { l: 700, p: 718, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
      { l: 700, p: 730, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
    ],
    preparer: preparer70('Charge au sol de 2 421 N, soit environ 250 kg. Machine de 140 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 510', titre: 'Sèche-linge Miele PDR 510, 10 kg', texte: 'Un tambour de 180 litres pour sécher la charge complète du PWM 509. La version ROP s’arrête quand le linge est sec, grâce à sa sonde d’humidité.' },
    questions: [
      {
        q: 'PWM 509 ou PWM 909 ?',
        r: 'Les deux lavent 9 kg dans un tambour de 80 litres. Le PWM 909 va plus vite (49 minutes au lieu de 54), essore plus fort et existe en inox. Comptez {prix:PWM 509} pour le PWM 509 et {prix:PWM 909} pour le PWM 909. Au-delà de quelques cycles par jour, l’écart se justifie.',
      },
      Q_POMPE, qEauChaude(M509, 'Il utilise en revanche un peu plus d’eau : 64,6 litres au lieu de 61,3.'), Q_DELAI,
    ],
  },

  'PWM 909': {
    ...socle(M909),
    versions: ['Pompe, gris', 'Vanne, gris', 'Pompe, inox', 'Vanne, inox', 'Pompe, inox, prélèvement', 'Vanne, inox, prélèvement'],
    galerie: [vue.porte, vue.nid, vue.hublot],
    cartes: [
      carte('49 min', 'le cycle, 34 en programme ECO', 'Plus de cycles dans la journée', 'Elle lave 9 kg en 49 minutes en eau froide. En programme ECO, comptez 34 minutes et 49,7 litres.'),
      carteEauChaude(M909, 'L’eau chaude fait presque tout', 'Raccordée aussi à l’eau chaude, elle ne chauffe presque plus.'),
      carteImg(vue.nid, 'Un linge mieux essoré', 'À 1 300 tr/min, il reste 47 % d’humidité dans le linge, 44 % après un rinçage chaud.'),
      carte('ST', 'version avec robinet de prélèvement', 'Prête pour vos contrôles d’hygiène', 'En inox, une version permet de prélever l’eau du bain. C’est utile en établissement de santé.'),
    ],
    nePasFaire: 'elle ne pèse pas le linge. La pesée automatique commence avec la version WP du {lien:PWM 912}, 12 kg.',
    enUneFois: [[204, 'torchons de 22 g'], [42, 'serpillières coton de 40 cm'], [55, 'carrés microfibre de 100 g'], [1, 'couette synthétique'], [2, 'oreillers synthétiques']],
    cotes: [
      { l: 700, p: 718, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
      { l: 700, p: 730, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
      { l: 700, p: 718, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
      { l: 700, p: 730, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
      { l: 733, p: 718, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
      { l: 733, p: 730, h: 1020, poids: 140, emb: emb(750, 817, 1214) },
    ],
    preparer: preparer70('Charge au sol de 2 421 N, soit environ 250 kg. Machine de 140 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 910', titre: 'Sèche-linge Miele PDR 910, 10 kg', texte: 'La même gamme Performance Plus et un tambour de 180 litres. Il existe en gris acier et en inox, comme le PWM 909.' },
    questions: [
      {
        q: 'PWM 909 ou PWM 511 ?',
        barres: [['PWM 909', 9, '9 kg · 80 L'], ['PWM 511', 11, '11 kg · 100 L']],
        r: 'Le PWM 511 lave 2 kg de plus par cycle dans la même largeur de 70 cm, pour {prix:PWM 511} au lieu de {prix:PWM 909}. Le PWM 909 est plus rapide (49 minutes au lieu de 54) et essore mieux : le linge garde 47 % d’humidité, contre 54 %.',
      },
      {
        q: 'À quoi sert la version avec prélèvement ?',
        r: 'Un robinet permet de prendre un échantillon de l’eau de lavage pour la faire analyser. C’est utile si votre établissement doit prouver l’hygiène de son linge, en santé par exemple. Ailleurs, la version sans robinet suffit.',
      },
      { ...Q_POMPE, r: 'Tout dépend de votre évacuation. Avec un siphon de sol derrière la machine, la version à vanne se vide par gravité. Sans siphon, prenez la version à pompe. Nous regardons votre buanderie avant de commander.' },
      qEauChaude(M909, 'Il utilise un peu plus d’eau : 59,3 litres au lieu de 56,2.'), Q_DELAI,
    ],
  },

  'PWM 511': {
    ...socle(M511),
    versions: ['À pompe', 'À vanne'],
    galerie: [vue.porte, vue.nid, vue.hublot],
    cartes: [
      carte('70 cm', 'de large pour 11 kg de linge', 'Plus de linge, pas plus large', 'Elle garde la largeur d’une machine de 9 kg avec un tambour de 100 litres. Pratique quand la buanderie ne peut pas s’agrandir.'),
      carteEauChaude(M511, 'Peu d’électricité en eau chaude', 'Avec les deux arrivées d’eau, la résistance travaille peu.'),
      carteImg(vue.porte, 'Une porte qui s’efface', 'Elle s’ouvre à 180°, sur une ouverture de 370 mm. On charge et on décharge sans la contourner.'),
      carte('34 min', 'le programme ECO, en eau froide', 'Un programme court au quotidien', 'En ECO, comptez 67,8 litres et 0,87 kWh pour un cycle de 34 minutes.'),
    ],
    nePasFaire: 'elle essore à 1 100 tr/min et laisse 54 % d’humidité dans le linge, contre 46 % pour le {lien:PWM 912}. Prévoyez un séchoir assez grand.',
    enUneFois: [[1, 'couette synthétique'], [2, 'oreillers synthétiques'], [1, 'couette en plumes'], [2, 'oreillers en plumes']],
    cotes: [
      { l: 700, p: 818, h: 1020, poids: 148, emb: emb(750, 917, 1214) },
      { l: 700, p: 845, h: 1020, poids: 148, emb: emb(750, 917, 1214) },
    ],
    preparer: preparer70('Charge au sol de 2 577 N, soit environ 265 kg. Machine de 148 kg, à poser sur un sol plat et stable.'),
    associe: { ref: 'PDR 514', titre: 'Sèche-linge Miele PDR 514, 14 kg', texte: 'Un tambour de 250 litres, qui prend toute la charge du PWM 511 avec de la marge.' },
    questions: [
      {
        q: 'PWM 511 ou PWM 912 ?',
        barres: [['PWM 511', 11, '11 kg · 100 L'], ['PWM 912', 12, '12 kg · 110 L']],
        r: 'Pour 1 kg d’écart, ce sont deux machines différentes. Le PWM 511 fait 70 cm de large, pèse 148 kg et existe avec une pompe. Le PWM 912 pèse 271 kg, demande un siphon de sol et essore mieux. Comptez {prix:PWM 511} pour le PWM 511 et {prix:PWM 912} pour le PWM 912.',
      },
      Q_POMPE, qEauChaude(M511, 'C’est quatre fois moins d’électricité.'), Q_DELAI,
    ],
  },

  'PWM 514': {
    ...socle(M514),
    galerie: [vue.tactile, vue.porte, vue.nid],
    cartes: [
      carteImg(vue.tactile, 'Des programmes à votre main', 'L’écran tactile se programme selon votre linge. L’équipe choisit un cycle, sans régler l’eau ni la température.'),
      carteEauChaude(M514, 'Sept minutes gagnées à chaque cycle', 'Sur une journée de lavage, l’eau chaude compte.'),
      carteImg(vue.porte, 'Les draps entrent facilement', 'L’ouverture mesure 415 mm et la porte s’ouvre à 180°.'),
      carte('12', 'pompes doseuses raccordables', 'Le dosage automatique est prévu', 'La machine accepte jusqu’à 12 pompes, en plus de sa boîte à produits à 4 compartiments.'),
    ],
    nePasFaire: 'elle n’a pas de pompe de vidange et laisse 53 % d’humidité dans le linge, contre 46 % pour le {lien:PWM 916}. Il faut un siphon de sol et un séchoir bien dimensionné.',
    enUneFois: [[1, 'couette synthétique'], [3, 'oreillers synthétiques'], [1, 'couette en plumes'], [3, 'oreillers en plumes']],
    cotes: [{ l: 799, p: 995, h: 1350, poids: 276, emb: emb(1090, 1130, 1480) }],
    preparer: [
      ['Électricité', 'Triphasé 400 V + neutre. Puissance totale 9,6 kW, dont 9 kW de chauffage. Protection 16 A.'],
      ...EAU_3, VIDANGE_1,
      ['Sol', 'Charge au sol de 4 453 N, soit environ 455 kg. Machine de 276 kg à poser sur un sol porteur et plan.'],
      ['Ventilation', 'La machine dégage 6,48 MJ de chaleur par heure dans la pièce : la buanderie doit être aérée.'],
    ],
    associe: { ref: 'PDR 514', titre: 'Sèche-linge Miele PDR 514, 14 kg', texte: 'La même capacité que le PWM 514, avec un tambour de 250 litres. Trois commandes possibles, dont une à sonde d’humidité.' },
    questions: [
      {
        q: 'PWM 514 ou PWM 916 ?',
        barres: [['PWM 514', 14, '14 kg · 130 L'], ['PWM 916', 16, '16 kg · 140 L']],
        r: 'Le PWM 916 lave 2 kg de plus, plus vite (49 minutes au lieu de 56) et avec moins d’eau : 99,2 litres par cycle au lieu de 109,2. Il coûte {prix:PWM 916} au lieu de {prix:PWM 514} et demande une protection de 25 A. Le PWM 514 se défend si vous faites peu de cycles par jour.',
      },
      {
        q: 'Et si la buanderie n’a pas d’évacuation au sol ?',
        r: 'Le PWM 514 se vide par une vanne DN 70, par gravité : il lui faut un siphon de sol. Sans siphon, il faut créer l’évacuation ou choisir un modèle à pompe, comme le {lien:PWM 511}, 11 kg.',
      },
      qEauChaude(M514, 'Plus vous faites de cycles, plus l’écart compte.'), Q_DELAI,
    ],
  },

  'PWM 916': {
    ...socle(M916),
    versions: ['Standard', 'WP, pesée intégrée'],
    galerie: [vue.tactile, vue.porte, vue.nid],
    cartes: [
      carteImg(vue.tactile, 'Une commande entièrement libre', 'La commande M Touch Pro Plus laisse créer vos propres programmes. Ils s’affichent en couleur, prêts à lancer.'),
      carteEauChaude(M916, '16 kg lavés en trois quarts d’heure', 'C’est ce que permet le raccordement à l’eau chaude.'),
      carteImg(vue.nid, 'Un linge bien essoré', 'Il reste 46 % d’humidité après un rinçage froid, 42 % après un rinçage chaud. Le séchoir finit plus tôt.'),
      carte('12', 'pompes doseuses raccordables', 'Le dosage se branche dessus', 'Jusqu’à 12 pompes, et une boîte à produits à 4 compartiments pour dépanner.'),
    ],
    nePasFaire: 'elle n’a pas de pompe de vidange. L’eau part par gravité vers un siphon de sol, qu’il faut prévoir avant la pose.',
    video: {
      youtube: 'yvbXCCqbTg0',
      poster: IMG + 'miele-video.jpg',
      alt: 'Lave-linge et sèche-linge Miele Professional dans une buanderie, image de la vidéo',
      intro: 'La présentation Miele des lave-linge et sèche-linge Performance Plus, dont fait partie le PWM 916.',
    },
    enUneFois: [[355, 'torchons de 22 g'], [82, 'serpillières coton de 40 cm'], [160, 'carrés microfibre de 100 g'], [1, 'couette synthétique'], [3, 'oreillers synthétiques']],
    porteDepart: 1000,
    cotes: [
      { l: 924, p: 835, h: 1450, poids: 337, emb: emb(1090, 1130, 1585) },
      { l: 924, p: 835, h: 1705, poids: 387, emb: emb(1090, 1130, 1862) },
    ],
    preparer: [
      ['Électricité', 'Triphasé 400 V + neutre. Puissance totale 14,6 kW, dont 14 kW de chauffage. Protection 25 A.'],
      ...EAU_3, VIDANGE_1,
      ['Sol', 'Charge au sol de 5 091 N, soit environ 520 kg. Machine de 337 kg à poser sur un sol porteur et plan. Version WP : 387 kg et 5 581 N.'],
      ['Ventilation', 'La machine dégage 6,48 MJ de chaleur par heure dans la pièce : la buanderie doit être aérée.'],
    ],
    associe: { ref: 'PDR 918', titre: 'Sèche-linge Miele PDR 918, 18 kg', texte: 'Un tambour de 325 litres, pour sécher la charge complète du PWM 916. Il existe en électrique ou au gaz.' },
    questions: [
      {
        q: 'PWM 916 ou PWM 520 ?',
        barres: [['PWM 916', 16, '16 kg · 140 L'], ['PWM 520', 20, '20 kg · 180 L']],
        r: 'Le PWM 520 lave 4 kg de plus, pour {prix:PWM 520} au lieu de {prix:PWM 916}. En échange, le cycle dure 58 minutes au lieu de 49, consomme 156 litres au lieu de 99,2, et le linge sort plus humide : 53 % au lieu de 46 %. Si le séchage vous ralentit déjà, restez sur le PWM 916.',
      },
      {
        q: 'Version standard ou WP ?',
        r: 'La version WP pèse le linge avant le lavage et dose l’eau et les produits sur la charge réelle. Elle coûte {ecart} de plus et mesure 1 705 mm de haut au lieu de 1 450. Elle se justifie si vos charges varient beaucoup d’un cycle à l’autre.',
      },
      qEauChaude(M916, 'C’est intéressant si votre eau chaude est produite à bon prix.'), Q_DELAI,
    ],
  },

  'PWM 520': {
    ...socle(M520),
    galerie: [vue.tactile, vue.porte, vue.nid],
    cartes: [
      carteImg(vue.tactile, 'Un gros volume, une commande simple', 'L’écran tactile affiche les programmes de l’établissement. On choisit, on lance, on passe à autre chose.'),
      carteEauChaude(M520, 'Neuf minutes de moins en eau chaude', 'Le raccordement à l’eau chaude se rentabilise surtout sur les grosses charges.'),
      carteImg(vue.nid, 'Un tambour de 180 litres', 'De quoi laver 20 kg de draps ou d’éponge à la fois, avec un chargement par une ouverture de 415 mm.'),
      carte('12', 'pompes doseuses raccordables', 'Pensée pour doser seule', 'Elle accepte jusqu’à 12 pompes. La boîte à produits a 4 compartiments.'),
    ],
    nePasFaire: 'elle n’a pas de pompe de vidange, et laisse 53 % d’humidité dans le linge, contre 46 % pour le {lien:PWM 916}. Il lui faut un siphon de sol et un grand séchoir.',
    enUneFois: [[2, 'couettes synthétiques'], [4, 'oreillers synthétiques'], [2, 'couettes en plumes'], [4, 'oreillers en plumes']],
    porteDepart: 1000,
    cotes: [{ l: 924, p: 935, h: 1450, poids: 389, emb: emb(1090, 1130, 1585) }],
    preparer: [
      ['Électricité', 'Triphasé 400 V + neutre. Puissance totale 16 kW, dont 15 kW de chauffage. Protection 25 A.'],
      ...EAU_3, VIDANGE_1,
      ['Sol', 'Charge au sol de 5 755 N, soit environ 590 kg. Machine de 389 kg à poser sur un sol porteur et plan.'],
      ['Ventilation', 'La machine dégage 6,48 MJ de chaleur par heure dans la pièce : la buanderie doit être aérée.'],
    ],
    associe: { ref: 'PDR 522', titre: 'Sèche-linge Miele PDR 522, 22 kg', texte: 'Un tambour de 400 litres, pour sécher les 20 kg du PWM 520 en une seule fois.' },
    questions: [
      {
        q: 'Un PWM 520 ou deux machines plus petites ?',
        r: 'Une seule machine de 20 kg demande moins de manipulations. Deux machines vous laissent laver deux types de linge en même temps, et continuer si l’une s’arrête. À titre de repère, un PWM 520 coûte {prix:PWM 520}, un {lien:PWM 511} de 11 kg {prix:PWM 511}. Dites-nous vos volumes, nous comparons avec vous.',
      },
      {
        q: 'PWM 520 ou PWM 916 ?',
        barres: [['PWM 520', 20, '20 kg · 180 L'], ['PWM 916', 16, '16 kg · 140 L']],
        r: 'Le PWM 520 lave plus à chaque cycle. Le PWM 916 lave plus vite (49 minutes au lieu de 58), essore mieux et utilise moins d’eau par kilo : 6,2 litres au lieu de 7,8. Comptez {prix:PWM 520} pour l’un et {prix:PWM 916} pour l’autre.',
      },
      {
        q: 'Et si la buanderie n’a pas d’évacuation au sol ?',
        r: 'Le PWM 520 se vide par une vanne DN 70, par gravité : il lui faut un siphon de sol. Sans siphon, l’évacuation est à créer avant la pose. Nous le voyons ensemble lors de la visite.',
      },
      Q_DELAI,
    ],
  },

  'PWM 912': {
    // Fiche Miele FS 11496730 (standard) et FS 11778000 (WP).
    titre: 'Lave-linge professionnel Miele PWM 912, 12 kg',
    gamme: 'Miele Professional · gamme Performance Plus',
    chiffres: [
      ['12 kg', 'par cycle, tambour de 110 L'],
      ['49 min', 'le cycle en eau froide, 42 en eau chaude'],
      ['30 000 h', 'de fonctionnement testées par Miele'],
    ],
    // Libellé du bouton de version, dans l'ordre des conditionnements.
    versions: ['Standard', 'WP, pesée intégrée'],
    galerie: [
      // La première photo est celle du produit (p.photo).
      { src: IMG + 'miele-ecran-tactile.jpg', alt: 'Écran tactile couleur et arrêt d’urgence d’un lave-linge Miele Professional' },
      { src: IMG + 'miele-porte.jpg', alt: 'Hublot ouvert à 180° sur un tambour inox Miele' },
      { src: IMG + 'miele-tambour-nid.jpg', alt: 'Tambour inox Miele à surface alvéolée' },
    ],
    noteGalerie: 'Les vues de détail montrent la gamme Miele Professional, pas forcément ce modèle exact.',

    journee: { kg: 12, minutes: 49, cycles: 6, max: 10 },

    cartes: [
      {
        img: IMG + 'miele-ecran-tactile.jpg',
        alt: 'Écran tactile couleur d’un lave-linge Miele Professional, avec l’arrêt d’urgence',
        titre: 'Vos programmes, sans erreur',
        texte: 'L’écran tactile couleur se programme librement. Vous enregistrez les cycles de l’établissement, l’équipe n’a plus qu’à choisir.',
      },
      {
        chiffre: '42 min',
        sous: 'au lieu de 49, en eau chaude',
        titre: 'L’eau chaude fait gagner du temps',
        texte: 'Raccordée aussi à l’eau chaude, elle lave plus vite, et l’électricité du cycle passe de 1,68 à 0,72 kWh.',
      },
      {
        img: IMG + 'miele-tambour-nid.jpg',
        alt: 'Tambour inox Miele à surface alvéolée, vu de trois quarts',
        titre: 'Un linge qui sèche plus vite',
        texte: 'Essorage à 1 150 tr/min : il reste 46 % d’humidité dans le linge, 42 % après un rinçage chaud. Le séchoir a moins d’eau à évaporer.',
      },
      {
        chiffre: '12',
        sous: 'pompes doseuses raccordables',
        titre: 'Prête pour le dosage automatique',
        texte: 'Vous passez au dosage automatique des produits sans changer de machine. La boîte à produits a 4 compartiments.',
      },
    ],
    nePasFaire:
      'elle n’a pas de pompe de vidange. L’eau part par gravité vers une évacuation au sol. Sans siphon de sol, prenez un modèle à pompe : le {lien:PWM 511}, 11 kg, existe avec pompe de vidange.',

    // [libellé, litres, kWh] par cycle standard, d'après la fiche Miele.
    cycles: [
      ['Eau froide', 74.4, 1.68],
      ['Eau froide et chaude', 70.8, 0.72],
    ],
    sourceCycles: 'fiche technique Miele PWM 912, numéro de matériel 11496730',

    video: {
      youtube: 'yvbXCCqbTg0',
      poster: IMG + 'miele-video.jpg',
      alt: 'Lave-linge et sèche-linge Miele Professional dans une buanderie, image de la vidéo',
      intro: 'La présentation Miele des lave-linge et sèche-linge Performance Plus, dont fait partie le PWM 912.',
    },

    // Quantités par cycle publiées par Miele.
    enUneFois: [
      [289, 'torchons de 22 g'],
      [64, 'serpillières coton de 40 cm'],
      [120, 'carrés microfibre de 100 g'],
      [1, 'couette synthétique'],
      [2, 'oreillers synthétiques'],
    ],

    // Cotes en mm et poids en kg, par version (même ordre que les conditionnements).
    cotes: [
      { l: 799, p: 924, h: 1350, poids: 271, emb: { l: 1090, p: 1130, h: 1480 } },
      { l: 799, p: 924, h: 1640, poids: 316, emb: { l: 1090, p: 1130, h: 1792 } },
    ],

    preparer: [
      ['Électricité', 'Triphasé 400 V + neutre. Puissance totale 9,6 kW, dont 9 kW de chauffage. Protection 16 A.'],
      ['Eau froide', '3 tuyaux 1/2 pouce, raccords filetés 3/4 de pouce.'],
      ['Eau chaude, si vous la raccordez', '1 tuyau 1/2 pouce, raccord 3/4 de pouce. En option : 2 arrivées d’eau dure.'],
      ['Évacuation', 'Vanne de vidange DN 70, par gravité : un siphon de sol est nécessaire. Pas de pompe.'],
      ['Sol', 'Charge au sol de 4 402 N, soit environ 450 kg. Machine de 271 kg à poser sur un sol porteur et plan. Version WP : 316 kg et 4 843 N.'],
      ['Ventilation', 'La machine dégage 6,48 MJ de chaleur par heure dans la pièce : la buanderie doit être aérée.'],
    ],

    associe: {
      ref: 'PDR 514',
      titre: 'Sèche-linge Miele PDR 514, 14 kg',
      texte: 'Un tambour de 250 litres, pour sécher la charge complète du PWM 912 sans la partager. Version TOP à minuterie, la plus simple.',
    },

    questions: [
      {
        q: 'PWM 912 ou PWM 916 ?',
        barres: [['PWM 912', 12, '12 kg · 110 L'], ['PWM 916', 16, '16 kg · 140 L']],
        r: 'Le PWM 916 lave 4 kg de plus par cycle, pour {prix:PWM 916} au lieu de {prix:PWM 912}. Il est plus large (924 mm au lieu de 799) et demande une protection de 25 A au lieu de 16 A. Si votre linge tient en six à huit cycles par jour, le PWM 912 suffit : gardez la différence pour le séchoir.',
      },
      {
        q: 'Version standard ou WP ?',
        r: 'La version WP pèse le linge avant le lavage et dose l’eau et les produits sur la charge réelle. Elle coûte {ecart} de plus et mesure 1 640 mm de haut au lieu de 1 350. Elle se justifie si vos charges varient beaucoup d’un cycle à l’autre.',
      },
      {
        q: 'Faut-il un raccordement à l’eau chaude ?',
        r: 'Non, la machine fonctionne en eau froide seule. Avec l’eau chaude en plus, le cycle passe de 49 à 42 minutes et consomme 0,72 kWh au lieu de 1,68. C’est intéressant si votre eau chaude est produite à bon prix.',
      },
      {
        q: 'Et si la buanderie n’a pas d’évacuation au sol ?',
        r: 'Le PWM 912 se vide par une vanne DN 70, par gravité : il lui faut un siphon de sol. Sans siphon, il faut créer l’évacuation ou choisir un modèle à pompe, comme le {lien:PWM 511}. Nous le voyons ensemble lors de la visite.',
      },
      {
        q: 'Quel est le délai ?',
        r: 'Comptez {delai} entre la commande et la livraison de la machine. La date de pose est confirmée sur votre devis.',
      },
    ],
  },

  ...secheLingeMiele({ IMG, NOTE, fr, vue, carte, carteImg, emb, Q_DELAI }),
  ...autresMiele({ IMG, NOTE, fr, vue, carte, carteImg, carteEauChaude, emb, socle, VERSIONS_4, preparer60, EAU_1, VIDANGE_1, DOSAGE, Q_POMPE, Q_230, Q_DELAI, qEauChaude }),
  ...rational({ IMG }),
};

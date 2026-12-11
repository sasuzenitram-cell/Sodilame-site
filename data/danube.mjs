// ---------------------------------------------------------------------------
// DANUBE — blanchisserie fabriquée en France (Lamotte-Beuvron), société
// ONNERA LAUNDRY FRANCE depuis 2025, marque Danube conservée.
//
// Textes écrits pour SODILAME à partir du tarif Danube 2026 (descriptifs
// reconstitués d'après les fiches techniques du constructeur) et des fiches
// techniques 2026 du portail revendeur. Prix publics : data/danube-tarif.mjs,
// généré par
//     python3 outils/tarif-dolibarr.py danube 1_Import_Produits_DANUBE_2026_creation.csv
// Photos : data/danube-visuels.mjs (médiathèque du portail revendeur Danube,
// décision de la direction, sous sa responsabilité). Le DPR HPi n'a pas de
// photo au portail : fiche sans photo.
//
// ⚠️  PRIX AFFICHÉ = PRIX PUBLIC DANUBE 2026, HT. Le prix d'achat SODILAME
//     n'apparaît nulle part dans ce dépôt.
//
// ⚠️  SÉLECTION de la direction (11/12/2026) : lave-linge WPR 8-10 kg et WED
//     11 à 28 (essorage élevé, posés sans scellement) ; séchoirs DPR 8-10 kg,
//     DD 11 à 35 kg (électrique, gaz, vapeur ; Basic, Bronze, Silver, Gold)
//     et DD / DPR à pompe à chaleur ; repasseuses R2D, tables à repasser,
//     générateurs de vapeur ; socles, options et monnayeurs euro. Versions
//     vapeur en ligne. Hors ligne, sur devis : WEN (à sceller), laveuses à
//     barrière, au-delà de 35 kg, calandres industrielles, presses.
//
// Forfaits : grille de la buanderie (jusqu'à 10 kg 350 €, 11 à 25 kg 550 €,
// 27 kg et plus 850 €, repasseuses 850 €) ; table à repasser et générateur de
// vapeur 150 € (direction, 11/12/2026).
// ---------------------------------------------------------------------------
import { tarif } from './danube-tarif.mjs';
import { photos } from './danube-visuels.mjs';
import { v, assembler, refsManquantes } from './boutique-fournisseur.mjs';

const MARQUE = 'Danube';

const ATT_LAVEUSE =
  "Un lave-linge professionnel se raccorde à une alimentation triphasée (sauf version eau chaude), à l'eau froide, et à une évacuation capable d'absorber la vidange d'un coup. Nous vérifions le plancher, l'évacuation, l'alimentation électrique et le passage jusqu'au local avant la commande.";
const ATT_SECHOIR =
  "Un séchoir à évacuation doit sortir son air à l'extérieur par une gaine courte, et le local doit laisser entrer autant d'air qu'il en rejette. Un séchoir gaz se raccorde par un professionnel. Nous vérifions la gaine, l'arrivée d'air et l'alimentation avant la commande.";
const VAPEUR =
  'La version vapeur se raccorde à une chaudière ou à un réseau de vapeur existant : elle ne se commande que si le local en dispose.';

// ===========================================================================
// LAVE-LINGE
// ===========================================================================
const wpr = (kg, cle, versions, tambour, dims, poids) => ({
  cle,
  slug: `danube-wpr-${kg}-lave-linge-${kg}-kg`,
  marque: MARQUE,
  type: 'machine',
  machines: ['lave-linge'],
  ref: `WPR-${kg}`,
  categorie: 'lave-linge-professionnels',
  nom: `Lave-linge professionnel Danube WPR-${kg}, ${kg} à ${kg + 1} kg`,
  resume: `Le lave-linge professionnel compact de ${kg} kg, essorage à 1 250 tr/min, écran tactile.`,
  description: `Le WPR-${kg} a l'encombrement d'un lave-linge de 70 cm, mais la construction d'une machine professionnelle : cuve et tambour inox, essorage à 1 250 tr/min (facteur G 450) qui sort le linge peu humide, et commande tactile Easy Touch 2 avec 20 programmes. Il se superpose avec le séchoir DPR du même format, pour gagner la moitié du sol.`,
  usages: ['Restaurants', 'Hôtels et chambres d’hôtes', 'Crèches et petites structures de soins', 'Salons et instituts'],
  caracteristiques: [
    `Capacité ${kg} à ${kg + 1} kg (taux de charge 1:10 à 1:9), tambour ${tambour}, Ø 532 mm`,
    `Dimensions : ${dims} mm (L x P x H), ${poids} kg`,
    'Essorage 1 250 tr/min, facteur G 450',
    'Chauffage électrique 6 kW, ou raccordement à l’eau chaude',
    'Écran tactile Easy Touch 2, 20 programmes, connectivité Danube Online',
    'Vidange par vanne (gravitaire) ou par pompe, selon la version',
  ],
  attention: `${ATT_LAVEUSE} La version à pompe se pose là où l'évacuation est plus haute que la machine.`,
  versions,
});

const wed = (taille, kg, tambour, dims, poids, tours, g, kw, versions) => ({
  cle: taille <= 14 ? `wed${taille}` : 'wed1828',
  slug: `danube-wed-${taille}-lave-linge-essorage-eleve`,
  marque: MARQUE,
  type: 'machine',
  machines: ['lave-linge'],
  ref: `WED-${taille}`,
  categorie: 'lave-linge-professionnels',
  nom: `Lave-linge à essorage élevé Danube WED-${taille}, ${kg}`,
  resume: `Laveuse-essoreuse de ${kg}, posée sans scellement, essorage à facteur G ${g}.`,
  description: `La WED-${taille} est une laveuse-essoreuse à essorage élevé : ${tours} tr/min, facteur G ${g}. Montée sur suspension, elle se pose sans massif ni scellement, y compris à l'étage, et sort un linge assez essoré pour raccourcir nettement le séchage. Commande tactile Easy Touch 2, programmable, en version électrique, eau chaude ou vapeur.`,
  usages: ['Hôtels et résidences de tourisme', 'Campings', 'EHPAD et établissements de soins', 'Centres équestres', 'Restaurants et traiteurs'],
  caracteristiques: [
    `Capacité ${kg} (taux de charge 1:10 à 1:9), tambour ${tambour}`,
    `Dimensions : ${dims} mm (L x P x H), ${poids} kg`,
    `Essorage ${tours} tr/min, facteur G ${g}`,
    `Chauffage électrique ${kw} kW, ou eau chaude, ou vapeur selon la version`,
    'Pose libre sur suspension, sans scellement au sol',
    'Écran tactile Easy Touch 2, programmes modifiables',
  ],
  attention: `${ATT_LAVEUSE} ${VAPEUR}`,
  versions,
});
const E = 'chauffage électrique', HW = 'eau chaude, sans chauffage', S = 'chauffage vapeur';

// ===========================================================================
// SÉCHOIRS
// ===========================================================================
const dpr = (kg, cle, dims, poids, versions) => ({
  cle,
  slug: `danube-dpr-${kg}-seche-linge-${kg}-kg`,
  marque: MARQUE,
  type: 'machine',
  machines: ['seche-linge'],
  ref: `DPR-${kg}`,
  categorie: 'seche-linge-professionnels',
  nom: `Sèche-linge professionnel Danube DPR-${kg}, ${kg} kg`,
  resume: `Le séchoir professionnel compact de ${kg} kg, électrique ou gaz, superposable au lave-linge WPR.`,
  description: `Le DPR-${kg} sèche la charge complète d'un lave-linge WPR-${kg} dans le même encombrement : 68 cm de large, superposable au lave-linge pour ne prendre qu'un emplacement au sol. Flux d'air axial, filtre à peluches en tiroir facile à vider, chauffage électrique ou gaz ; commande électromécanique (EM) ou écran tactile (ET2).`,
  usages: ['Restaurants', 'Hôtels et chambres d’hôtes', 'Crèches et petites structures de soins', 'Salons et instituts'],
  caracteristiques: [
    `Capacité ${kg} kg`,
    `Dimensions : ${dims} mm (L x P x H), ${poids} kg`,
    'Chauffage électrique 4,5 ou 6,75 kW, ou gaz 7 kW',
    "Flux d'air axial, filtre à peluches en tiroir",
    'Superposable avec un lave-linge WPR',
  ],
  attention: ATT_SECHOIR,
  versions,
});

const ddCap = { 11: '11 à 12 kg', 14: '14 à 15 kg', 18: '17 à 18 kg', 22: '22 à 24 kg', 28: '28 à 31 kg', 35: '33 à 37 kg' };
const ddTech = {
  11: ['Ø 750 mm, 210 L', '785 x 855 x 1 694', 172, 'électrique 12 kW ou gaz 20,5 kW', '1 200', '31'],
  14: ['Ø 750 mm, 269 L', '785 x 989 x 1 694', 180, 'électrique 18 kW ou gaz 20,5 kW', '1 200', '32'],
  18: ['Ø 750 mm, 330 L', '785 x 1 125 x 1 694', 187, 'électrique 18 kW ou gaz 20,5 kW', '1 200', '33'],
  22: ['Ø 835 mm, 438 L', '890 x 1 255 x 1 812', 210, 'électrique 24 kW ou gaz 31 kW', '1 500', '44'],
  28: ['Ø 947 mm, 549 L', '985 x 1 054 x 1 975', 230, 'électrique 30 kW ou gaz 41 kW', '1 500', '61'],
  35: ['Ø 947 mm, 659 L', '985 x 1 210 x 1 975', 260, 'électrique 36 kW ou gaz 41 kW', '1 500', '73'],
};
const dd = (taille, versions) => {
  const [tambour, dims, poids, chauffe, air, prod] = ddTech[taille];
  return {
    cle: taille <= 22 ? 'dd1122' : 'dd2835',
    slug: `danube-dd-${taille}-sechoir-rotatif`,
    marque: MARQUE,
    type: 'machine',
    machines: ['seche-linge'],
    ref: `DD-${taille}`,
    categorie: 'seche-linge-professionnels',
    nom: `Séchoir rotatif Danube DD-${taille}, ${ddCap[taille]}`,
    resume: `Séchoir de ${ddCap[taille]}, électrique, gaz ou vapeur, quatre niveaux de commande.`,
    description: `Le DD-${taille} est le séchoir rotatif de blanchisserie de Danube : tambour inox ${tambour}, jusqu'à ${prod} kg de linge séché par heure. Il existe en chauffage électrique, gaz ou vapeur, et en quatre niveaux de commande — Basic et Bronze à commande électromécanique, Silver et Gold à écran tactile — pour payer l'équipement dont la blanchisserie a réellement besoin.`,
    usages: ['Hôtels et résidences de tourisme', 'Campings', 'EHPAD et établissements de soins', 'Centres équestres'],
    caracteristiques: [
      `Capacité ${ddCap[taille]}, tambour ${tambour}`,
      `Dimensions : ${dims} mm (L x P x H), ${poids} kg`,
      `Chauffage ${chauffe}, ou vapeur selon la version`,
      `Débit d'air jusqu'à ${air} m³/h, production jusqu'à ${prod} kg/h`,
      'Commande : Basic ou Bronze (électromécanique), Silver ou Gold (écran tactile ET2)',
      'Gold : écran tactile 7 pouces, inversion du tambour, contrôle d’humidité Care Dry, connexion Danube Online',
    ],
    attention: `${ATT_SECHOIR} ${VAPEUR}`,
    versions,
  };
};
// Niveaux de commande × énergie ; Basic sans version vapeur.
const GE = 'Gold, écran tactile, électrique', GG = 'Gold, écran tactile, gaz', GS = 'Gold, écran tactile, vapeur';
const SE = 'Silver, écran tactile, électrique', SG = 'Silver, écran tactile, gaz', SS = 'Silver, écran tactile, vapeur';
const BE = 'Bronze, électromécanique, électrique', BG = 'Bronze, électromécanique, gaz', BS = 'Bronze, électromécanique, vapeur';
const XE = 'Basic, électromécanique, électrique', XG = 'Basic, électromécanique, gaz';

const fiches = [
  wpr(8, 'wpr', [
    v('19053158', 'électrique, vidange par vanne'),
    v('19053159', 'électrique, vidange par pompe'),
    v('19053160', 'eau chaude, vidange par vanne'),
    v('19053161', 'eau chaude, vidange par pompe'),
  ], '80 L', '680 x 698 x 1 040', 140),
  wpr(10, 'wpr', [
    v('19053150', 'électrique, vidange par vanne'),
    v('19053151', 'électrique, vidange par pompe'),
    v('19053152', 'eau chaude, vidange par vanne'),
    v('19053153', 'eau chaude, vidange par pompe'),
  ], '100 L', '680 x 742 x 1 040', 150),
  wed(11, '10 à 11 kg', '100 L', '692 x 788 x 1 185', 230, '1 300', 500, 6, [v('19061973', E), v('19061974', HW), v('19061975', S)]),
  wed(14, '13 à 14 kg', '130 L', '788 x 869 x 1 307', 250, '1 204', 500, 9, [v('19061976', E), v('19061977', HW), v('19061979', S)]),
  wed(18, '18 à 20 kg', '180 L', '884 x 913 x 1 415', 360, '1 133', 500, 12, [v('19061980', E), v('19061981', HW), v('19061983', S)]),
  wed(22, '22 à 25 kg', '220 L', '884 x 1 003 x 1 415', 380, '1 071', 450, 12, [v('19101122', E), v('19101123', HW), v('19101124', S)]),
  wed(28, '28 à 31 kg', '280 L', '979 x 1 070 x 1 553', 540, '1 024', 450, 18, [v('19101167', E), v('19101171', HW), v('19101175', S)]),

  dpr(8, 'dpr', '680 x 722 x 1 056', 89, [
    v('19067709', 'électrique, commande électromécanique'),
    v('19085029', 'gaz, commande électromécanique'),
    v('19058768', 'électrique, écran tactile'),
    v('19085030', 'gaz, écran tactile'),
  ]),
  dpr(10, 'dpr', '680 x 775 x 1 056', 93, [
    v('19067710', 'électrique, commande électromécanique'),
    v('19085031', 'gaz, commande électromécanique'),
    v('19071376', 'électrique, écran tactile'),
    v('19085032', 'gaz, écran tactile'),
    v('19073501', 'Basic, électrique, triphasé'),
    v('19076341', 'Basic, électrique, monophasé'),
    v('19085033', 'Basic, gaz'),
  ]),
  {
    cle: 'dprhp',
    slug: 'danube-dpr-hpi-seche-linge-pompe-a-chaleur',
    marque: MARQUE,
    type: 'machine',
    machines: ['seche-linge'],
    ref: 'DPR HPi',
    categorie: 'seche-linge-professionnels',
    nom: 'Sèche-linge à pompe à chaleur Danube DPR HPi, 8 ou 10 kg',
    resume: 'Le séchoir professionnel sans évacuation : il condense l’humidité, sans gaine vers l’extérieur.',
    description:
      "Le DPR HPi sèche par pompe à chaleur : l'air tourne en circuit fermé, l'humidité est condensée et vidangée, et aucune gaine ne sort vers l'extérieur. C'est la solution des locaux sans façade ni fenêtre, et celle qui consomme le moins d'électricité par kilo de linge. Contrôle d'humidité Care Dry de série, écran tactile.",
    usages: ['Hôtels et résidences', 'EHPAD et crèches', 'Locaux sans évacuation possible'],
    caracteristiques: [
      'Capacité 8 kg (DPR-8 HPi) ou 10 kg (DPR-10 HPi)',
      'Dimensions : 680 x 722 ou 775 x 1 408 mm (L x P x H), 245 à 250 kg',
      "Pompe à chaleur, sans évacuation d'air vers l'extérieur",
      "Contrôle d'humidité Care Dry de série, écran tactile",
    ],
    attention:
      "Sans gaine, mais pas sans précaution : le séchoir rejette de la chaleur dans le local et doit vidanger son eau de condensation. Nous vérifions la ventilation du local et l'évacuation avant la commande.",
    versions: [v('19101645', 'DPR-8 HPi, 8 kg'), v('19101646', 'DPR-10 HPi, 10 kg')],
  },
  dd(11, [
    v('19067610', GE),
    v('19067611', GG),
    v('19067612', GS),
    v('19067607', SE),
    v('19067608', SG),
    v('19067609', SS),
    v('19067604', BE),
    v('19067605', BG),
    v('19067606', BS),
    v('19067613', XE),
    v('19067614', XG),
  ]),
  dd(14, [
    v('19085020', GE),
    v('19085021', GG),
    v('19085022', GS),
    v('19085017', SE),
    v('19085018', SG),
    v('19085019', SS),
    v('19085014', BE),
    v('19085015', BG),
    v('19085016', BS),
    v('19085023', XE),
    v('19085024', XG),
  ]),
  dd(18, [
    v('19067621', GE),
    v('19067622', GG),
    v('19067623', GS),
    v('19067618', SE),
    v('19067619', SG),
    v('19067620', SS),
    v('19067615', BE),
    v('19071350', BG),
    v('19067617', BS),
    v('19067624', XE),
    v('19067625', XG),
  ]),
  dd(22, [
    v('19067633', GE),
    v('19067634', GG),
    v('19067635', GS),
    v('19067630', SE),
    v('19067631', SG),
    v('19067632', SS),
    v('19067626', BE),
    v('19067628', BG),
    v('19067629', BS),
    v('19067636', XE),
    v('19067637', XG),
  ]),
  dd(28, [
    v('19067644', GE),
    v('19067645', GG),
    v('19067646', GS),
    v('19067641', SE),
    v('19067642', SG),
    v('19067643', SS),
    v('19067638', BE),
    v('19067639', BG),
    v('19067640', BS),
    v('19085025', XE),
    v('19085026', XG),
  ]),
  dd(35, [
    v('19067653', GE),
    v('19067654', GG),
    v('19067655', GS),
    v('19067650', SE),
    v('19071351', SG),
    v('19067652', SS),
    v('19067647', BE),
    v('19067648', BG),
    v('19067649', BS),
    v('19085027', XE),
    v('19085028', XG),
  ]),
  {
    cle: 'ddhp',
    slug: 'danube-dd-hpi-sechoir-pompe-a-chaleur',
    marque: MARQUE,
    type: 'machine',
    machines: ['seche-linge'],
    ref: 'DD HPi',
    categorie: 'seche-linge-professionnels',
    nom: 'Séchoir rotatif à pompe à chaleur Danube DD HPi, 11 à 24 kg',
    resume: 'Le séchoir de blanchisserie sans évacuation, qui consomme le moins par kilo de linge.',
    description:
      "Le DD HPi reprend le tambour des séchoirs DD avec un chauffage par pompe à chaleur : l'air humide est déshumidifié puis réchauffé en circuit fermé, sans gaine vers l'extérieur. La consommation d'électricité par kilo de linge chute nettement face à un séchoir à résistances, ce qui se rembourse vite sur une blanchisserie qui tourne tous les jours. Commande tactile Gold.",
    usages: ['Hôtels et résidences de tourisme', 'EHPAD', 'Campings', 'Locaux sans évacuation possible'],
    caracteristiques: [
      'DD-11, 14, 18 ou 22 HPi : de 11 à 24 kg selon le modèle',
      "Pompe à chaleur, sans évacuation d'air vers l'extérieur",
      'Commande Gold à écran tactile',
      'Même encombrement au sol que les séchoirs DD de même capacité',
    ],
    attention:
      "Une pompe à chaleur rejette de la chaleur dans le local et vidange son eau de condensation : nous vérifions la ventilation, l'évacuation et l'alimentation électrique avant la commande.",
    versions: [
      v('19101641', 'DD-11 HPi Gold, 11 à 12 kg'),
      v('19101642', 'DD-14 HPi Gold, 14 à 15 kg'),
      v('19101643', 'DD-18 HPi Gold, 17 à 18 kg'),
      v('19101644', 'DD-22 HPi Gold, 22 à 24 kg'),
    ],
  },

  // =========================================================================
  // REPASSAGE ET FINITION
  // =========================================================================
  {
    cle: 'r2d18',
    slug: 'danube-r2d18-repasseuse-cylindre-180',
    marque: MARQUE,
    type: 'machine',
    machines: ['repasseuse'],
    ref: 'R2D18',
    categorie: 'repassage-finition',
    nom: 'Repasseuse à cylindre Danube R2D18, Ø 180 mm, 1 m ou 1,20 m',
    resume: 'La repasseuse compacte du linge de table : nappes, serviettes, taies.',
    description:
      "La R2D18 repasse le linge plat à partir d'un linge essoré, encore légèrement humide : serviettes, nappes, taies, torchons. Cylindre de 180 mm de diamètre, en 1 m ou 1,20 m de largeur utile. Elle se branche sur une simple prise électrique et tient dans un recoin de lingerie. La version Nomex a une garniture de cylindre plus résistante à la chaleur et à l'usure, pour un usage quotidien.",
    usages: ['Restaurants', 'Hôtels et chambres d’hôtes', 'Traiteurs'],
    caracteristiques: [
      'Cylindre Ø 180 mm, largeur utile 1 000 ou 1 200 mm',
      'Production 15 kg/h (1 000 mm) ou 20 kg/h (1 200 mm), linge à 20-25 % d’humidité',
      'Chauffage électrique 3,3 ou 4 kW, 230 V monophasé ou triphasé, 400 V',
      'Commande électronique, 4 températures, descente du cylindre par pédale',
      'Encombrement 1 370 ou 1 570 x 438 x 952 mm, engagement et sortie à l’avant',
      'Garniture polyester-coton ou Nomex, plus résistante à la chaleur',
    ],
    attention:
      "Une repasseuse se pose sur un sol plan, avec de l'espace devant pour engager le linge et derrière pour le récupérer. Nous vérifions l'alimentation électrique et l'emplacement avant la commande.",
    versions: [
      v('19084651', '1 000 mm'),
      v('19084652', '1 000 mm, garniture Nomex'),
      v('19084653', '1 200 mm'),
      v('19084654', '1 200 mm, garniture Nomex'),
    ],
  },
  {
    cle: 'r2d25',
    slug: 'danube-r2d25-repasseuse-cylindre-250',
    marque: MARQUE,
    type: 'machine',
    machines: ['repasseuse'],
    ref: 'R2D25',
    categorie: 'repassage-finition',
    nom: 'Repasseuse à cylindre Danube R2D25, Ø 250 mm, 1 à 2 m',
    resume: 'La repasseuse des hôtels et restaurants : jusqu’à 2 m de large, pour les draps.',
    description:
      "La R2D25 a un cylindre de 250 mm de diamètre, pour un débit plus élevé que la R2D18 et des largeurs jusqu'à 2 m qui passent les draps et les grandes nappes. Garniture standard ou Nomex. Les versions Gold travaillent en continu, comme une sécheuse-repasseuse, sans descente du fer : la vitesse s'adapte automatiquement à la température choisie.",
    usages: ['Hôtels et résidences', 'Restaurants', 'EHPAD', 'Traiteurs'],
    caracteristiques: [
      'Cylindre Ø 250 mm, largeur utile 1 000, 1 200, 1 400 ou 2 000 mm',
      'Production 27 à 38 kg/h selon la largeur (42 kg/h en 1 400 Gold)',
      'Chauffage électrique 4,95 à 12 kW selon la largeur',
      'Écran digital, descente du cylindre par photocellule au pied',
      'Gold : fonctionnement continu sans descente du fer, vitesse et température réglables, aspiration, Nomex de série, 400 V triphasé',
      'Profondeur 985 mm, longueur 1 462 à 2 462 mm',
    ],
    attention:
      "Une repasseuse de 1,40 m ou 2 m demande de l'espace autour d'elle et souvent une alimentation triphasée : nous vérifions l'alimentation et l'emplacement avant la commande.",
    versions: [
      v('19115571', '1 000 mm'),
      v('19115587', '1 000 mm, garniture Nomex'),
      v('19115591', '1 200 mm'),
      v('19115594', '1 200 mm, garniture Nomex'),
      v('19115582', '1 400 mm'),
      v('19115588', '1 400 mm, garniture Nomex'),
      v('19115597', '1 400 mm, Nomex, Gold'),
      v('19115593', '2 000 mm'),
      v('19115595', '2 000 mm, garniture Nomex'),
      v('19115598', '2 000 mm, Nomex, Gold'),
    ],
  },
  {
    cle: 'tf',
    slug: 'danube-tf-table-repassage-aspirante',
    marque: MARQUE,
    type: 'machine',
    machines: ['repasseuse'],
    ref: 'Table TF Danube',
    categorie: 'repassage-finition',
    nom: 'Table de repassage aspirante Danube TF, sans chaudière',
    resume: 'Table chauffante et aspirante à raccorder à un générateur de vapeur.',
    description:
      "La table TF aspire la vapeur à travers le linge et le plaque sur le plateau chauffant : le repassage va plus vite et le linge sèche sur la table. Elle n'a pas de chaudière : elle se raccorde au réseau de vapeur d'une blanchisserie. La TF-AS souffle aussi, pour gonfler les vêtements ; la TF-AVS vaporise en plus.",
    usages: ['Hôtels', 'Blanchisseries', 'Pressings et retoucheries'],
    caracteristiques: [
      'Plateau 1 200 x 400 mm, chauffant',
      'Aspiration 0,45 kW, fer 0,8 kW, 230 V',
      'TF-AS : aspirante et soufflante ; TF-AVS : aspirante, soufflante et vaporisante',
      'Raccordement au réseau de vapeur ; air comprimé pour les modèles soufflants (TF-AS, TF-AVS)',
    ],
    attention: "La table TF n'a pas de chaudière : elle se raccorde à un réseau de vapeur existant, et les modèles soufflants à de l'air comprimé. Sans vapeur sur place, choisissez la table TFC, à chaudière intégrée.",
    versions: [
      v('19044261', 'TF-A, aspirante'),
      v('19044262', 'TF-AS, aspirante et soufflante'),
      v('19044263', 'TF-AVS, aspirante, soufflante et vaporisante'),
    ],
  },
  {
    cle: 'tfc',
    slug: 'danube-tfc-table-repassage-chaudiere',
    marque: MARQUE,
    type: 'machine',
    machines: ['repasseuse'],
    ref: 'Table TFC Danube',
    categorie: 'repassage-finition',
    nom: 'Table de repassage aspirante Danube TFC, avec chaudière',
    resume: 'Le poste de repassage complet : table chauffante et aspirante, chaudière et fer.',
    description:
      "La TFC est un poste de repassage autonome : la chaudière intégrée, alimentée en eau automatiquement, produit la vapeur du fer ; la table aspire et chauffe. La TFC-AS souffle aussi, pour les vêtements, et demande de l'air comprimé ; la TFC-AVS vaporise et dispose d'une chaudière plus puissante.",
    usages: ['Hôtels', 'EHPAD', 'Blanchisseries', 'Pressings et retoucheries'],
    caracteristiques: [
      'Plateau 1 200 x 400 mm, chauffant',
      'TFC-A et TFC-AS : chaudière 5 L, 3,9 kW, vapeur 2,8 bar',
      'TFC-AVS : chaudière 7 L, 6 à 7,5 kW, vapeur 4,5 bar',
      'Aspiration 0,45 kW, fer 0,8 kW',
    ],
    attention:
      "La chaudière s'entartre : sur l'eau dure de notre région, prévoyez de l'eau adoucie ou déminéralisée, et une vidange régulière.",
    versions: [
      v('19044264', 'TFC-A, aspirante'),
      v('19044265', 'TFC-AS, aspirante et soufflante'),
      v('19044266', 'TFC-AVS, aspirante, soufflante et vaporisante'),
    ],
  },
  {
    cle: 'gv',
    slug: 'danube-gv-generateur-vapeur-fer',
    marque: MARQUE,
    type: 'machine',
    machines: ['repasseuse'],
    ref: 'Générateur GV Danube',
    categorie: 'repassage-finition',
    nom: 'Générateur de vapeur avec fer Danube GV-2 ou GV-5',
    resume: 'Chaudière et fer professionnels, sur une table ou raccordés à une table TF.',
    description:
      "Le GV-2 est un générateur compact à chaudière de 1,8 L, à remplissage manuel, pour un repassage d'appoint. Le GV-5, chaudière inox de 5 L, tient une journée de repassage et alimente une table aspirante TF. Les deux sont livrés avec leur fer.",
    usages: ['Hôtels', 'EHPAD', 'Retoucheries'],
    caracteristiques: [
      'GV-2 : chaudière aluminium 1,8 L, 1 kW, 2,6 bar, fer 0,8 kW',
      'GV-5 : chaudière inox 5 L, 1,45 kW, 2,8 bar, fer 0,8 kW',
      'Triple sécurité (pressostat, soupape, thermostat) sur le GV-5',
      '230 V',
    ],
    attention: "Une chaudière s'entartre : prévoyez de l'eau adoucie ou déminéralisée sur l'eau dure de notre région.",
    versions: [v('19044256', 'GV-2, chaudière 1,8 L'), v('19044254', 'GV-5, chaudière inox 5 L')],
  },

  // =========================================================================
  // ACCESSOIRES ET OPTIONS
  // =========================================================================
  {
    cle: 'wpr',
    slug: 'danube-socles-wpr-dpr',
    marque: MARQUE,
    ref: 'Socles WPR DPR',
    machines: ['lave-linge', 'seche-linge'],
    categorie: 'accessoires-blanchisserie',
    nom: 'Socles Danube pour lave-linge WPR et séchoirs DPR',
    resume: 'Rehausser le hublot, ranger les franges ou récupérer l’eau, en skinplate ou en inox.',
    description:
      "Le socle ergonomique remonte le hublot à hauteur de bras, pour charger et vider sans se baisser. Le socle à serpillières reçoit les franges de lavage. Le socle de récupération d'eau, pour les WPR, sert aux installations où l'évacuation ne peut pas être raccordée directement.",
    caracteristiques: ['Finition skinplate (assortie à la machine) ou inox', 'Socle ergonomique : WPR et DPR, sauf DPR Basic'],
    versions: [
      v('19044811-1', 'socle ergonomique, skinplate'),
      v('19079613-1', 'socle ergonomique, inox'),
      v('19056125', 'socle à serpillières, skinplate'),
      v('19079614', 'socle à serpillières, inox'),
      v('19056126', "socle de récupération d'eau WPR, skinplate"),
      v('19079615', "socle de récupération d'eau WPR, inox"),
    ],
  },
  {
    cle: 'wed11',
    slug: 'danube-socles-wed',
    marque: MARQUE,
    ref: 'Socles WED',
    machines: ['lave-linge'],
    categorie: 'accessoires-blanchisserie',
    nom: 'Socles Danube pour lave-linge WED 11 à 28',
    resume: 'Mettre le hublot à hauteur de travail, ou à 850 mm pour la porte.',
    description:
      "Le socle de même hauteur aligne la laveuse avec son séchoir. Le socle de porte place le bas du hublot à 850 mm du sol, pour vider le linge directement dans un chariot. Le socle à tiroir range les franges de lavage sous la machine.",
    caracteristiques: ['Finition skinplate ou inox', 'Un socle par taille de machine : WED 11, 14, 18-22 ou 28'],
    versions: [
      v('19056154', 'même hauteur, inox, WED 11'),
      v('19005336', 'même hauteur, inox, WED 14'),
      v('19005061', 'même hauteur, inox, WED 18-22'),
      v('19004974', 'même hauteur, inox, WED 28'),
      v('19060839', 'même hauteur, skinplate, WED 11'),
      v('19060836', 'même hauteur, skinplate, WED 14'),
      v('19060837', 'même hauteur, skinplate, WED 18'),
      v('19060838', 'même hauteur, skinplate, WED 28'),
      v('19035700', 'porte à 850 mm, inox, WED 11'),
      v('19035701', 'porte à 850 mm, inox, WED 14'),
      v('19035702', 'porte à 850 mm, inox, WED 18-22'),
      v('19035703', 'porte à 850 mm, inox, WED 28'),
      v('19060842', 'porte à 850 mm, skinplate, WED 11'),
      v('19060843', 'porte à 850 mm, skinplate, WED 14'),
      v('19060844', 'porte à 850 mm, skinplate, WED 18-22'),
      v('19060845', 'porte à 850 mm, skinplate, WED 28'),
      v('19082395', 'tiroir à serpillières, inox, WED 11'),
      v('19083232', 'tiroir à serpillières, inox, WED 14'),
      v('19083228', 'tiroir à serpillières, inox, WED 18-22'),
      v('19079363', 'tiroir à serpillières, skinplate, WED 11'),
      v('19083229', 'tiroir à serpillières, skinplate, WED 14'),
      v('19079471', 'tiroir à serpillières, skinplate, WED 18-22'),
    ],
  },
  {
    cle: 'dd1122',
    slug: 'danube-options-dosage-humidite',
    marque: MARQUE,
    ref: 'Options Danube',
    machines: ['lave-linge', 'seche-linge'],
    categorie: 'accessoires-blanchisserie',
    nom: 'Options Danube : dosage de lessive, contrôle d’humidité, porte',
    resume: 'Les options à monter avec la machine : signaux de dosage, sonde d’humidité, ouverture de porte.',
    description:
      "Les signaux de dosage pilotent les pompes doseuses de lessive depuis le programme de la laveuse. Le contrôle d'humidité arrête le séchoir quand le linge est sec, plutôt qu'au bout d'un temps fixe : moins d'énergie, moins de linge abîmé. L'ouverture de porte temporisée garde le hublot fermé quelques instants après la fin du cycle.",
    caracteristiques: ['À commander avec la machine : montage en usine ou à la mise en service'],
    versions: [
      v('19034838-1', '6 signaux de dosage liquide, WPR 8-10'),
      v('19034838-3', '6 signaux de dosage liquide supplémentaires, WED'),
      v('19072542-1', "contrôle d'humidité, séchoirs DPR écran tactile"),
      v('19072542-2', "contrôle d'humidité Care Dry, séchoirs DD"),
      v('19035771-1', 'ouverture de porte temporisée, WPR 8-10'),
    ],
  },
  {
    cle: 'wpr',
    slug: 'danube-monnayeurs-laverie-libre-service',
    marque: MARQUE,
    ref: 'Monnayeurs Danube',
    machines: ['lave-linge', 'seche-linge'],
    categorie: 'accessoires-blanchisserie',
    nom: 'Monnayeurs et paiement Danube pour laverie libre-service',
    resume: 'Monnayeur euro, monnayeur à jetons, centrale de paiement : la machine devient libre-service.',
    description:
      "Pour une laverie de camping ou de résidence, chaque machine reçoit son kit de paiement : monnayeur électronique (euro), monnayeur mécanique (euro ou jetons), ou raccordement à une centrale de paiement commune. Le kit dépend de la famille de machine : choisissez celui qui correspond à votre lave-linge ou à votre séchoir.",
    caracteristiques: ['Kits pour WPR, DPR, WED et DD', 'Jetons vendus par 100'],
    versions: [
      v('19053384-1', 'monnayeur électronique euro, WPR'),
      v('19057302-1', 'monnayeur mécanique euro, WPR'),
      v('19053411-1', 'monnayeur à jetons, WPR'),
      v('19053431-1', 'raccordement centrale de paiement, WPR'),
      v('19053384-2', 'monnayeur électronique euro, DPR'),
      v('19057302-2', 'monnayeur mécanique euro, DPR'),
      v('19053411-2', 'monnayeur à jetons, DPR'),
      v('19053431-2', 'raccordement centrale de paiement, DPR'),
      v('19036106-1', 'monnayeur électronique euro, WED'),
      v('19045236-1', 'monnayeur mécanique euro, WED'),
      v('19059037-1', 'monnayeur à jetons, WED'),
      v('19036537-1', 'raccordement centrale de paiement, WED'),
      v('19036106-2', 'monnayeur électronique euro, DD'),
      v('19059037-2', 'monnayeur mécanique euro, DD'),
      v('19045236-2', 'monnayeur à jetons, DD'),
      v('19036537-2', 'raccordement centrale de paiement, DD'),
      v('19011224-1', 'lot de 100 jetons'),
    ],
  },
  {
    cle: 'gv',
    slug: 'danube-accessoires-repassage',
    marque: MARQUE,
    ref: 'Accessoires repassage Danube',
    machines: ['repasseuse'],
    categorie: 'accessoires-blanchisserie',
    nom: 'Accessoires de repassage Danube : jeannette, pistolet, chariots',
    resume: 'Bras à manches, pistolet vapeur et supports roulants pour tables et générateurs.',
    description:
      "Le bras à manches (jeannette) se fixe sur la table pour repasser manches et petites pièces. Le pistolet vapeur détache et défroisse. Les supports à roulettes déplacent le générateur de vapeur d'un poste à l'autre.",
    caracteristiques: ['Compatibilité indiquée sur chaque version'],
    versions: [
      v('19044267', 'bras à manches, tables TF-A, TFC-A, TF-AS, TFC-AS'),
      v('19044268', 'bras à manches, tables TF-AVS, TFC-AVS'),
      v('19045424', 'pistolet vapeur, tables TF-A, TFC-A, TF-AS, TFC-AS'),
      v('19045425', 'pistolet vapeur, tables TF-AVS, TFC-AVS'),
      v('19044255', 'support à roulettes, GV-5'),
      v('19044257', 'chariot 5 pieds à roulettes, GV-2'),
    ],
  },
];

// Fiches techniques 2026 du portail revendeur Danube (PDF d'origine, servis
// depuis static/assets/fiches/danube/ : les liens du portail demandent une
// session). Une fiche par modèle ; les versions Gold des repasseuses ont la
// leur.
const PDF = {
  'WPR-8': 'wpr-8-et2', 'WPR-10': 'wpr-10-et2',
  'WED-11': 'wed-11-et2', 'WED-14': 'wed-14-et2', 'WED-18': 'wed-18-et2', 'WED-22': 'wed-22-et2', 'WED-28': 'wed-28-et2',
  'DPR-8': 'dpr-8-et2', 'DPR-10': 'dpr-10-et2', 'DPR HPi': 'dpr-10-hpi-et2',
  'DD-11': 'dd-11-gold-et2', 'DD-14': 'dd-14-gold-et2', 'DD-18': 'dd-18-gold-et2', 'DD-22': 'dd-22-gold-et2',
  'DD-28': 'dd-28-gold-et2', 'DD-35': 'dd-35-gold-et2', 'DD HPi': 'dd-11-hpi-gold-et2',
  R2D18: 'r2d18-120', R2D25: 'r3d25-140',
  'Table TF Danube': 'mp-a', 'Table TFC Danube': 'mp-a-c', 'Générateur GV Danube': 'sb-5',
};
const TITRE = {
  'DD-11': 'Fiche technique DD-11 Gold', 'DD-14': 'Fiche technique DD-14 Gold', 'DD-18': 'Fiche technique DD-18 Gold',
  'DD-22': 'Fiche technique DD-22 Gold', 'DD-28': 'Fiche technique DD-28 Gold', 'DD-35': 'Fiche technique DD-35 Gold',
  'DD HPi': 'Fiche technique DD HPi Gold', 'DPR HPi': 'Fiche technique DPR HPi',
  R2D25: 'Fiche technique R2D25 (R3D25 au catalogue 2026)', 'Table TF Danube': 'Fiche technique tables sans chaudière (MP-A)',
  'Table TFC Danube': 'Fiche technique tables avec chaudière (MP-A-C)', 'Générateur GV Danube': 'Fiche technique générateurs de vapeur (B-2, SB-5)',
};

export const refsDanubeManquantes = refsManquantes(fiches, tarif);
export const produitsDanube = assembler(fiches, tarif, photos).map((p) => {
  if (!PDF[p.ref]) return p;
  return {
    ...p,
    conditionnements: p.conditionnements.map((c) => {
      const gold = p.ref === 'R2D25' && /Gold/.test(c.label);
      return {
        ...c,
        ficheFabricant: `/assets/fiches/danube/danube-${gold ? 'r3d25-140-gold' : PDF[p.ref]}.pdf`,
        ficheTitre: gold ? 'Fiche technique R2D25 Gold (R3D25 Gold au catalogue 2026)' : TITRE[p.ref] || `Fiche technique ${p.ref}`,
      };
    }),
  };
});

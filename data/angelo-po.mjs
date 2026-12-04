// ---------------------------------------------------------------------------
// ANGELO PO — cuisson en ligne : lignes 700 (72 cm de profondeur) et 900
// (92 cm). Fourneaux, plaques coup de feu, friteuses, grillades, bains-marie,
// marmites et sauteuses basculantes.
//
// Textes écrits pour SODILAME. Prix publics : data/angelo-po-tarif.mjs, généré
// par
//     python3 outils/tarif-dolibarr.py angelo-po 1_Import_Produits_ANGELO_PO_SAGI_2027_creation.csv 2_…_mise_a_jour.csv
// Le tarif Angelo Po ne donne pas de lien de fiche technique. Photos :
// data/angelo-po-visuels.mjs (site angelopo.com, décision de la direction,
// sous sa responsabilité).
//
// ⚠️  PRIX AFFICHÉ = PRIX PUBLIC ANGELO PO 2027, HT. Le prix d'achat SODILAME
//     n'apparaît nulle part dans ce dépôt.
//
// ⚠️  SÉLECTION de la direction (04/12/2026) : cœur de gamme des lignes 700 et
//     900. Le reste du tarif (fours, froid, plonge, pièces détachées) est sur
//     devis.
//
// Forfaits (direction, 04/12/2026) : élément de cuisson raccordé au gaz ou à
// l'électricité 350 € ; marmite ou sauteuse basculante 550 € HT.
// ---------------------------------------------------------------------------
import { tarif } from './angelo-po-tarif.mjs';
import { photos } from './angelo-po-visuels.mjs';
import { v, assembler, refsManquantes } from './boutique-fournisseur.mjs';

const MARQUE = 'Angelo Po';

const ATT_GAZ =
  "Un appareil gaz se raccorde par un professionnel, sur une arrivée au bon diamètre, avec une extraction conforme au-dessus : nous vérifions le gaz (naturel ou propane), l'extraction et l'emplacement dans la ligne avant la commande. Les éléments d'une même ligne s'assemblent entre eux : dites-nous ce qui est déjà en place.";
const ATT_ELEC =
  "La plupart des éléments électriques sont en 400 V triphasé, avec des puissances élevées : nous vérifions l'alimentation disponible au tableau et l'extraction avant la commande.";
const ATT_BASCULANT =
  "Une marmite ou une sauteuse basculante demande une arrivée d'eau, une évacuation au sol devant l'appareil (siphon ou caniveau) et une forte puissance, gaz ou électrique. Nous faisons le relevé avec vous avant la commande.";

const LIGNE =
  "Ligne 700 : 72 cm de profondeur, pour les cuisines de restaurant. Ligne 900 : 92 cm, pour les grosses cuisines et la collectivité. Tous les éléments sont en inox AISI 304, dessus de 2 mm.";

const fiches = [
  {
    cle: 'fourneau700',
    slug: 'angelo-po-fourneau-gaz-ligne-700',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Fourneau gaz 700',
    categorie: 'fourneaux',
    nom: 'Fourneau gaz Angelo Po ligne 700, 2 à 6 feux',
    resume: 'Le fourneau de restaurant en 72 cm : 2, 4 ou 6 feux vifs, sur placard ou sur four.',
    description:
      "Le fourneau à feux vifs reste le cœur d'une cuisine de restaurant. Celui d'Angelo Po a des brûleurs double couronne en fonte émaillée, amovibles, sous des grilles en fonte, une cuvette emboutie étanche qui se nettoie d'un coup d'éponge, et une sécurité par thermocouple sur chaque feu. Il se pose sur un placard ouvert ou sur un four gaz statique au format GN 2/1. " +
      LIGNE,
    usages: ['Restaurants', 'Brasseries', 'Hôtels', 'Traiteurs'],
    caracteristiques: [
      '2 feux (400 mm, 13 kW), 4 feux (800 mm, 23,5 kW), 6 feux (1 200 mm, 34 kW)',
      'Profondeur 720 mm, hauteur 900 mm',
      'Brûleurs double couronne amovibles, grilles fonte',
      'Sécurité par thermocouple, veilleuse pilote',
      'Four gaz statique GN 2/1 sur les versions « sur four »',
    ],
    attention: ATT_GAZ,
    versions: [
      v('0S1FA0', '2 feux, sur placard'),
      v('1S1FA0', '4 feux, sur placard'),
      v('2S1FA0', '6 feux, sur placard'),
      v('1S1FA0G', '4 feux, sur four gaz statique'),
      v('2S1FA0G', '6 feux, sur four gaz statique et placard'),
    ],
  },
  {
    cle: 'fourneau900',
    slug: 'angelo-po-fourneau-gaz-ligne-900',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Fourneau gaz 900',
    categorie: 'fourneaux',
    nom: 'Fourneau gaz Angelo Po ligne 900, 2 à 6 feux',
    resume: 'Le fourneau lourd en 92 cm : jusqu’à 49 kW, four maxi en option.',
    description:
      "La ligne 900 donne plus de puissance par feu et plus de place sur le dessus, pour les grosses casseroles et les cuisines qui produisent en volume. Brûleurs double et simple couronne en fonte émaillée, sécurité par thermocouple, et, pour le 6 feux, un four gaz « maxi » qui accepte des plaques de 90 x 64 cm. " +
      LIGNE,
    usages: ['Grosses cuisines de restaurant', 'Restauration collective', 'Hôtels', 'Cuisines centrales'],
    caracteristiques: [
      '2 feux (400 mm, 17 kW), 4 feux (800 mm, 28 kW), 6 feux (1 200 mm, 48 kW)',
      'Profondeur 920 mm, hauteur 900 mm',
      'Brûleurs double et simple couronne, grilles fonte',
      'Four gaz statique GN 2/1, ou four maxi 90 x 64 cm sur le 6 feux',
    ],
    attention: ATT_GAZ,
    versions: [
      v('0N1FAA', '2 feux, sur placard'),
      v('1N1FA', '4 feux, sur placard'),
      v('2N1FA', '6 feux, sur placard'),
      v('1N1FAG', '4 feux, sur four gaz statique'),
      v('2N1FAGF', '6 feux, sur four gaz maxi'),
    ],
  },
  {
    cle: 'coupdefeu',
    slug: 'angelo-po-plaque-coup-de-feu-gaz',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Plaque coup de feu',
    categorie: 'fourneaux',
    nom: 'Plaque coup de feu gaz Angelo Po, lignes 700 et 900',
    resume: 'La plaque en acier qui chauffe au centre et tient au chaud sur les bords.',
    description:
      "La plaque coup de feu est une plaque d'acier épaisse chauffée par un brûleur central : le centre saisit, les bords mijotent et maintiennent au chaud. On y fait glisser les casseroles plutôt que de régler chaque feu. Version à poser (sur un soubassement ou un plan) ou sur four gaz. " +
      LIGNE,
    usages: ['Restaurants traditionnels', 'Brasseries', 'Cuisines de collectivité'],
    caracteristiques: [
      'Ligne 700 : 400 mm (5,5 kW) ou 800 mm (10 kW), à poser ; 800 mm sur four GN 2/1 (16 kW)',
      'Ligne 900 : 400 mm (6,5 kW) ou 800 mm (12,5 kW), à poser ; 800 mm sur four pluriventilé (20,5 kW)',
      'Plaque rayonnante en acier 16 Mo5, brûleur central inox',
      'Sécurité par thermocouple, allumage piézoélectrique',
    ],
    attention: ATT_GAZ,
    versions: [
      v('0S0TPG', 'ligne 700, 400 mm, à poser'),
      v('1S0TPG', 'ligne 700, 800 mm, à poser'),
      v('1S1TPG', 'ligne 700, 800 mm, sur four gaz statique'),
      v('0N0TPG', 'ligne 900, 400 mm, à poser'),
      v('1N0TPG', 'ligne 900, 800 mm, à poser'),
      v('1N1TPGV', 'ligne 900, 800 mm, sur four gaz pluriventilé'),
    ],
  },
  {
    cle: 'friteuse700',
    slug: 'angelo-po-friteuse-ligne-700',
    marque: MARQUE,
    type: 'machine',
    machines: ['friteuse'],
    ref: 'Friteuse 700',
    categorie: 'friteuses',
    nom: 'Friteuse Angelo Po ligne 700, gaz ou électrique',
    resume: 'La friteuse sur coffre de 72 cm : 1 ou 2 cuves, de 8 à 16 L.',
    description:
      "Friteuse sur coffre à cuve emboutie et intégrée au plan, sans recoin où l'huile s'encrasse, avec une large zone de foisonnement qui évite les débordements. Les modèles gaz chauffent par brûleurs tubulaires dans la cuve, les électriques par résistances basculantes qui se relèvent pour nettoyer. Panier et couvercle fournis par cuve. " +
      LIGNE,
    usages: ['Restaurants', 'Brasseries', 'Snacks et restauration rapide'],
    caracteristiques: [
      'Gaz : 1 cuve de 16 L (16,5 kW) ou 2 cuves de 16 L (33 kW)',
      'Électrique : 1 cuve de 15 L (10,5 kW), 2 cuves de 8 L (14 kW) ou de 15 L (21 kW)',
      '400 mm (1 cuve) ou 800 mm (2 cuves) x 720 mm',
      'Thermostat 90/100 à 190 °C, thermostat de sécurité',
    ],
    attention: `${ATT_GAZ} Une friteuse se place à l'écart d'un point d'eau et sous l'extraction.`,
    versions: [
      v('0S1FR3G', 'gaz, 1 cuve 16 L'),
      v('1S1FR4G', 'gaz, 2 cuves 16 + 16 L'),
      v('0S1FR1E', 'électrique, 1 cuve 15 L'),
      v('0S1F88E', 'électrique, 2 cuves 8 + 8 L'),
      v('1S1FR2E', 'électrique, 2 cuves 15 + 15 L'),
    ],
  },
  {
    cle: 'friteuse900',
    slug: 'angelo-po-friteuse-ligne-900',
    marque: MARQUE,
    type: 'machine',
    machines: ['friteuse'],
    ref: 'Friteuse 900',
    categorie: 'friteuses',
    nom: 'Friteuse Angelo Po ligne 900, gaz ou électrique',
    resume: 'La friteuse de grand débit : jusqu’à 2 cuves de 22 L.',
    description:
      "La friteuse de la ligne 900, pour les cuisines qui frient en continu : des cuves plus grandes, deux paniers par cuve sur les grands modèles, et une puissance qui encaisse les gros chargements sans que l'huile ne retombe en température. Cuve emboutie et intégrée au plan, grande zone de foisonnement. " +
      LIGNE,
    usages: ['Restauration collective', 'Brasseries à fort débit', 'Restauration rapide'],
    caracteristiques: [
      'Gaz : 1 cuve de 16 ou 22 L, 2 cuves de 16 L (16,5 à 33 kW)',
      'Électrique : 1 cuve de 15 ou 21 L, 2 cuves de 21 L (10,5 à 36 kW)',
      '400 mm (1 cuve) ou 800 mm (2 cuves) x 920 mm',
      'Thermostat jusqu’à 185-190 °C, thermostat de sécurité',
    ],
    attention: `${ATT_GAZ} Les friteuses électriques de cette ligne sont en 400 V triphasé.`,
    versions: [
      v('0N1FR8G', 'gaz, 1 cuve 16 L'),
      v('0N1FR1G', 'gaz, 1 cuve 22 L'),
      v('1N1FR9G', 'gaz, 2 cuves 16 + 16 L'),
      v('0N1FR5E', 'électrique, 1 cuve 15 L'),
      v('0N1FR1E', 'électrique, 1 cuve 21 L'),
      v('1N1FR2E', 'électrique, 2 cuves 21 + 21 L'),
    ],
  },
  {
    cle: 'grillade',
    slug: 'angelo-po-grillade-pierres-de-lave-barreaudee',
    marque: MARQUE,
    type: 'machine',
    machines: ['plancha'],
    ref: 'Grillade Angelo Po',
    categorie: 'planchas-grillades',
    nom: 'Grillade barreaudée Angelo Po, gaz à pierres céramiques ou électrique',
    resume: 'Le grill à barreaux qui marque les viandes, lignes 700 et 900.',
    description:
      "La grillade barreaudée saisit et marque viandes, poissons et légumes. Sa grille en fonte émaillée reçoit un traitement qui fait glisser les graisses ; pare-éclaboussures et raclette sont fournis. En gaz, les pierres céramiques répartissent la chaleur sous la grille ; en électrique, les résistances basculent pour le nettoyage. " +
      LIGNE,
    usages: ['Grills et steakhouses', 'Brasseries', 'Restaurants de poisson'],
    caracteristiques: [
      'Gaz ligne 700 : 400 mm (7 kW) ou 800 mm (14 kW), à poser ou sur placard',
      'Gaz ligne 900 : 400 mm (9 kW) ou 800 mm (18 kW)',
      'Électrique : 400 mm, ligne 700 (3,9 kW) ou 900 (5,25 kW)',
      'Grille fonte émaillée, pare-éclaboussures et raclette fournis',
    ],
    attention: ATT_GAZ,
    versions: [
      v('0S0GRG', 'gaz, ligne 700, 400 mm'),
      v('1S0GRG', 'gaz, ligne 700, 800 mm'),
      v('1S1GRG', 'gaz, ligne 700, 800 mm, sur placard'),
      v('0N0GRG', 'gaz, ligne 900, 400 mm'),
      v('1N0GRG', 'gaz, ligne 900, 800 mm'),
      v('0S0GRE', 'électrique, ligne 700, 400 mm'),
      v('0N0GRE', 'électrique, ligne 900, 400 mm'),
    ],
  },
  {
    cle: 'bainmarie',
    slug: 'angelo-po-bain-marie-electrique',
    marque: MARQUE,
    type: 'machine',
    machines: ['bain-marie'],
    ref: 'Bain-marie Angelo Po',
    categorie: 'bains-marie-maintien-chaud',
    nom: 'Bain-marie électrique Angelo Po, lignes 700 et 900',
    resume: 'Le maintien au chaud des sauces et garnitures, en bacs GN.',
    description:
      "Le bain-marie garde au chaud sauces, purées et garnitures pendant le service, dans des bacs GN posés dans une cuve d'eau chauffée de 30 à 90 °C. La cuve est emboutie et intégrée au plan, sans joint à nettoyer. Bacs non fournis.",
    usages: ['Restaurants', 'Brasseries', 'Restauration collective'],
    caracteristiques: [
      'Ligne 700 : 400 mm, bacs GN 1/1 (1,6 kW, 230 V)',
      'Ligne 900 : 400 mm (GN 1/1 + 1/3, 2,55 kW) ou 800 mm (5,1 kW, 400 V)',
      'Thermostat 30 à 90 °C, thermostat de sécurité',
      'Bacs GN non fournis',
    ],
    attention: ATT_ELEC,
    versions: [
      v('0S0BME', 'ligne 700, 400 mm'),
      v('0N0BM1E', 'ligne 900, 400 mm'),
      v('1N0BM2E', 'ligne 900, 800 mm'),
    ],
  },
  {
    cle: 'marmite',
    slug: 'angelo-po-marmite-chauffe-indirecte',
    marque: MARQUE,
    type: 'machine',
    machines: ['marmite'],
    ref: 'Marmite Angelo Po',
    categorie: 'marmites-sauteuses',
    nom: 'Marmite à chauffe indirecte Angelo Po, 60 à 140 L',
    resume: 'La marmite à double paroi : sauces, soupes et cuissons longues sans attacher.',
    description:
      "La marmite à chauffe indirecte chauffe par une double paroi remplie de vapeur à basse pression : la chaleur enveloppe la cuve sans point chaud, et rien n'attache au fond, même pour une sauce ou une crème. Couvercle équilibré, fixé sur charnières. C'est l'appareil des soupes, bouillons, sauces et des cuissons en grande quantité.",
    usages: ['Restauration collective', 'Cuisines centrales', 'Traiteurs', 'Grosses cuisines de restaurant'],
    caracteristiques: [
      'Ligne 700 : 60 L, gaz (12 kW) ou électrique (9 kW)',
      'Ligne 900 : 100 ou 140 L, gaz (24 kW) ou électrique (14 kW)',
      '800 mm de large, hauteur 900 mm',
      'Double paroi à vapeur basse pression, couvercle équilibré',
    ],
    attention: ATT_BASCULANT,
    versions: [
      v('1S1PI1G', 'gaz, 60 L, ligne 700'),
      v('1S1PI1E', 'électrique, 60 L, ligne 700'),
      v('1N1PI1G', 'gaz, 100 L, ligne 900'),
      v('1N1PI2G', 'gaz, 140 L, ligne 900'),
      v('1N1PI1E', 'électrique, 100 L, ligne 900'),
      v('1N1PI2E', 'électrique, 140 L, ligne 900'),
    ],
  },
  {
    cle: 'sauteuse',
    slug: 'angelo-po-sauteuse-basculante',
    marque: MARQUE,
    type: 'machine',
    machines: ['marmite'],
    ref: 'Sauteuse Angelo Po',
    categorie: 'marmites-sauteuses',
    nom: 'Sauteuse basculante Angelo Po, gaz ou électrique',
    resume: 'Saisir, braiser, mijoter en grande quantité, puis basculer pour vider.',
    description:
      "La sauteuse basculante est une grande poêle à fond épais : on y saisit, on y fait revenir, on y braise et on y mijote en grande quantité, avant de basculer la cuve pour la vider. Fond inox ou bimétal (acier et inox 316L) qui répartit la chaleur, thermostat de 60 à 300 °C, relevage manuel.",
    usages: ['Restauration collective', 'Cuisines centrales', 'Traiteurs'],
    caracteristiques: [
      'Ligne 700 : cuve de 60 L, gaz (14 kW) ou électrique (9 kW)',
      'Ligne 900 : fond inox (BR2) ou bimétal (BR3), gaz (20 kW) ou électrique (10,2 kW)',
      '800 mm de large, hauteur 900 mm',
      'Thermostat 60 à 300 °C, relevage manuel',
    ],
    attention: ATT_BASCULANT,
    versions: [
      v('1S1BR1G', 'gaz, ligne 700, 60 L'),
      v('1S1BR1E', 'électrique, ligne 700, 60 L'),
      v('1N1BR2G', 'gaz, ligne 900, fond inox'),
      v('1N1BR3G', 'gaz, ligne 900, fond bimétal'),
      v('1N1BR2E', 'électrique, ligne 900, fond inox'),
      v('1N1BR3E', 'électrique, ligne 900, fond bimétal'),
    ],
  },
];

export const refsAngeloPoManquantes = refsManquantes(fiches, tarif);
export const produitsAngeloPo = assembler(fiches, tarif, photos);

// ---------------------------------------------------------------------------
// ATOSA — gamme « américaine » : saladettes, tables à pizza, soubassements à
// tiroirs et armoires de présentation vitrées.
//
// Textes écrits pour SODILAME. Prix publics et liens des fiches techniques :
// data/atosa-tarif.mjs, généré par
//     python3 outils/tarif-dolibarr.py atosa 1_Import_Produits_ATOSA_2026_creation.csv
// Photos : data/atosa-visuels.mjs (site atosafr.fr, décision de la direction,
// sous sa responsabilité).
//
// ⚠️  PRIX AFFICHÉ = PRIX PUBLIC ATOSA 2026, HT. Le prix d'achat SODILAME
//     n'apparaît nulle part dans ce dépôt.
//
// ⚠️  SÉLECTION de la direction (03/12/2026) : saladettes MSF, armoires
//     vitrées MCF (dont les finitions noires et « full noir »), soubassements
//     à tiroirs MGF, tables à pizza MPF. HORS SÉLECTION : armoires GN 2/1 MBF
//     et le reste du tarif, sur devis.
//
// Forfaits (grille du froid) : saladettes, tables et soubassements 150 € ;
// armoires 1 porte 150 € ; 2 et 3 portes 250 € HT.
// ---------------------------------------------------------------------------
import { tarif } from './atosa-tarif.mjs';
import { photos } from './atosa-visuels.mjs';
import { v, assembler, refsManquantes } from './boutique-fournisseur.mjs';

const MARQUE = 'Atosa';

const COMMUN = [
  'Froid ventilé, thermostat numérique',
  'Fluide naturel R600a ou R290 (GWP 3)',
  'Fermeture automatique des portes, maintien ouvert à 90°',
  'Joints magnétiques démontables sans outils',
];
const ATT_TABLE =
  "Une table réfrigérée rejette sa chaleur par l'avant ou par l'arrière : il lui faut de l'air, et une cuisine qui dépasse 40 °C l'été la met en difficulté. Nous vérifions l'emplacement, la prise et la ventilation avant la livraison.";
const ATT_ARMOIRE =
  "Une armoire de présentation de deux mètres se livre debout : nous vérifions le passage (portes, escalier, ascenseur), l'emplacement et la prise dédiée avant la livraison. Gardez de l'air au-dessus du groupe, qui est logé en partie haute.";

const fiches = [
  {
    cle: 'msf',
    slug: 'atosa-msf-saladette-gn-1-6',
    marque: MARQUE,
    type: 'machine',
    machines: ['table-refrigeree'],
    ref: 'MSF',
    categorie: 'tables-refrigerees',
    nom: 'Saladette réfrigérée Atosa MSF, bacs GN 1/6',
    resume: 'Le meuble de préparation des sandwicheries et des pizzerias : bacs GN 1/6 au-dessus, réserve en dessous.',
    description:
      "Une saladette réunit le poste de préparation et la réserve : 12 ou 18 bacs GN 1/6 à portée de main sous un couvercle, une planche de découpe en polypropylène devant, et une armoire réfrigérée à portes en dessous. La gamme américaine d'Atosa est donnée en classe climatique 5 (ambiance jusqu'à 40 °C), sur roulettes avec freins.",
    usages: ['Sandwicheries et snacks', 'Pizzerias', 'Bars à salades', 'Cuisines ouvertes'],
    caracteristiques: [
      '1 225 mm (2 portes, 12 bacs), 1 530 mm (2 portes, 12 bacs) ou 1 846 mm (3 portes, 18 bacs) ; profondeur 762 mm',
      'Température −2 / +8 °C, classe climatique 5',
      'Plan de travail à 925 mm, planche polypropylène de 257 mm',
      'Inox AISI 430, roulettes avec freins',
      ...COMMUN,
    ],
    attention: ATT_TABLE,
    versions: [
      v('MSF8302GR', '2 portes, 12 bacs GN 1/6, 1 225 mm'),
      v('MSF8303GR', '2 portes, 12 bacs GN 1/6, 1 530 mm'),
      v('MSF8304GR', '3 portes, 18 bacs GN 1/6, 1 846 mm'),
    ],
  },
  {
    cle: 'mpf',
    slug: 'atosa-mpf-table-a-pizza-refrigeree',
    marque: MARQUE,
    type: 'machine',
    machines: ['table-refrigeree'],
    ref: 'MPF',
    categorie: 'tables-refrigerees',
    nom: 'Table à pizza réfrigérée Atosa MPF',
    resume: 'Le poste du pizzaïolo : un plan profond pour étaler, les garnitures en bacs GN 1/3 au-dessus.',
    description:
      "La table à pizza garde la pâte et les garnitures au froid tout en offrant un plan de travail profond pour étaler. Les garnitures sont rangées en bacs GN 1/3 sur la vitrine, les pâtons et la réserve dans les portes. Un plan en granit et un kit de récupération pour le fromage existent en option.",
    usages: ['Pizzerias', 'Restaurants italiens', 'Food-trucks et snacks'],
    caracteristiques: [
      '1 porte (6 bacs GN 1/3, 1 117 mm), 2 portes (9 bacs, 1 702 mm) ou 3 portes (12 bacs, 2 362 mm) ; profondeur 840 mm',
      'Température −2 / +8 °C, classe climatique 5',
      'Plan de travail à 950 mm, profondeur 415 + 75 mm, planche polypropylène',
      'Roulettes avec freins',
      ...COMMUN,
    ],
    attention: ATT_TABLE,
    versions: [
      v('MPF8201GR', '1 porte, 6 bacs GN 1/3'),
      v('MPF8202GR', '2 portes, 9 bacs GN 1/3'),
      v('MPF8203GR', '3 portes, 12 bacs GN 1/3'),
    ],
  },
  {
    cle: 'mgf',
    slug: 'atosa-mgf-soubassement-refrigere-tiroirs',
    marque: MARQUE,
    type: 'machine',
    machines: ['table-refrigeree'],
    ref: 'MGF',
    categorie: 'tables-refrigerees',
    nom: 'Soubassement réfrigéré à tiroirs Atosa MGF',
    resume: 'Le froid sous le grill ou la plancha : des tiroirs de bacs GN à hauteur de main.',
    description:
      "Le soubassement réfrigéré se glisse sous un appareil de cuisson (plancha, grill, fourneau de table) : 665 mm de haut, un plan supérieur qui sert de support et des tiroirs équipés de bacs GN, pour garder viandes et garnitures au froid juste sous le poste de cuisson.",
    usages: ['Grills et steakhouses', 'Burgers', 'Lignes de cuisson'],
    caracteristiques: [
      '2 tiroirs (1 235 ou 1 323 mm) ou 4 tiroirs (1 930 mm) ; profondeur 815 mm, hauteur 665 mm',
      'Bacs GN 1/1 et 1/6 de 100 mm fournis',
      'Température −2 / +8 °C, classe climatique 5',
      'Inox AISI 304, roulettes avec freins',
      'Froid ventilé, fluide R600a (GWP 3)',
    ],
    attention: ATT_TABLE,
    versions: [
      v('MGF8450GR', '2 tiroirs, 1 235 mm, 2 GN 1/1 + 3 GN 1/6 par tiroir'),
      v('MGF8451GR', '2 tiroirs, 1 323 mm, 3 GN 1/1 par tiroir'),
      v('MGF8454GR', '4 tiroirs, 1 930 mm, 2 GN 1/1 par tiroir'),
    ],
  },
  {
    cle: 'mcfp1',
    slug: 'atosa-mcf-armoire-vitree-positive-1-porte',
    marque: MARQUE,
    type: 'machine',
    machines: ['armoire-refrigeree', 'vitrine-refrigeree'],
    ref: 'MCF positive 1 porte',
    categorie: 'armoires-refrigerees',
    nom: 'Armoire de présentation vitrée positive Atosa MCF, 1 porte',
    resume: 'La grande armoire vitrée qui stocke et qui montre : 610 à 670 litres, éclairage LED.',
    description:
      "Une armoire positive à porte vitrée, qui sert autant de réserve que de vitrine : boissons, desserts, produits frais. Elle existe en inox, en noir (intérieur blanc) ou en « full noir » (intérieur et extérieur noirs, grilles noires), avec un éclairage LED sur le contour de porte. Serrure de série, porte ferrée à droite.",
    usages: ['Restaurants', 'Épiceries fines et traiteurs', 'Bars et caves', 'Cuisines ouvertes'],
    caracteristiques: [
      '685 à 730 x 805 mm, hauteur 2 065 à 2 135 mm',
      '610 ou 670 litres, 4 grilles + 1 grille de fond, 14 à 16 grilles possibles',
      'Température 0 / +8 °C, classe climatique 5',
      'Éclairage LED, serrure, porte ferrée à droite non réversible',
      ...COMMUN,
    ],
    attention: ATT_ARMOIRE,
    versions: [
      v('MCF8604GR', 'inox, 670 L'),
      v('MCF8705GR', 'inox, 610 L'),
      v('MCF8722GR', 'finition noire, intérieur blanc, 610 L'),
      v('MCF8722GR-F-1', 'full noir, 610 L'),
    ],
  },
  {
    cle: 'mcfp2',
    slug: 'atosa-mcf-armoire-vitree-positive-2-3-portes',
    marque: MARQUE,
    type: 'machine',
    machines: ['armoire-refrigeree', 'vitrine-refrigeree'],
    ref: 'MCF positive 2-3 portes',
    categorie: 'armoires-refrigerees',
    nom: 'Armoire de présentation vitrée positive Atosa MCF, 2 et 3 portes',
    resume: 'De 1 240 à 2 050 litres derrière des portes vitrées battantes ou coulissantes.',
    description:
      "Les modèles 2 et 3 portes de l'armoire de présentation Atosa : la réserve d'un établissement qui vend aussi à emporter, ou le mur de boissons d'un bar. Portes battantes, ou coulissantes quand la place manque devant l'armoire. En inox, en noir ou en « full noir », éclairage LED et serrure de série.",
    usages: ['Restaurants et brasseries', 'Épiceries et traiteurs', 'Bars', 'Self-services'],
    caracteristiques: [
      '2 portes : 1 314 ou 1 382 x 805 mm, 1 240 à 1 300 L ; 3 portes : 2 079 x 805 mm, 2 050 L',
      'Hauteur 2 065 à 2 135 mm',
      'Température 0 / +8 °C (−2 / +8 °C en inox), classe climatique 4 ou 5 selon le modèle',
      'Éclairage LED, serrure de série',
      ...COMMUN,
    ],
    attention: ATT_ARMOIRE,
    versions: [
      v('MCF8605GR', '2 portes, inox, 1 240 L'),
      v('MCF8707GR', '2 portes, inox, 1 300 L'),
      v('MCF8723GR', '2 portes, finition noire'),
      v('MCF8723GR-F-1', '2 portes, full noir'),
      v('MCF8727GR', '2 portes coulissantes, finition noire'),
      v('MCF8727GR-F-1', '2 portes coulissantes, full noir'),
      v('MCF8708GR', '3 portes, inox, 2 050 L'),
      v('MCF8724GR', '3 portes, finition noire'),
      v('MCF8724GR-F-1', '3 portes, full noir'),
    ],
  },
  {
    cle: 'mcfn1',
    slug: 'atosa-mcf-armoire-vitree-negative-1-porte',
    marque: MARQUE,
    type: 'machine',
    machines: ['armoire-refrigeree', 'vitrine-refrigeree'],
    ref: 'MCF négative 1 porte',
    categorie: 'armoires-refrigerees',
    nom: 'Armoire de présentation vitrée négative Atosa MCF, 1 porte',
    resume: 'Le congélateur vitré : glaces, surgelés et desserts visibles sans ouvrir la porte.',
    description:
      "La version négative de l'armoire de présentation Atosa, de −20 à −17 °C, avec dégivrage automatique par gaz chaud. Elle met en avant glaces et surgelés, ou sert de réserve négative quand on veut voir le stock d'un coup d'œil. En inox, en noir ou en « full noir ».",
    usages: ['Glaciers et salons de thé', 'Épiceries', 'Restaurants', 'Boulangeries-pâtisseries'],
    caracteristiques: [
      '685 à 730 x 805 mm, hauteur 2 065 à 2 135 mm',
      '610 à 670 litres, 4 grilles + 1 grille de fond',
      'Température −20 / −17 °C, classe climatique 4',
      'Dégivrage automatique par gaz chaud',
      'Serrure, porte ferrée à droite non réversible',
      'Froid ventilé, fluide R290 (GWP 3)',
    ],
    attention: ATT_ARMOIRE,
    versions: [
      v('MCF8601GR', 'inox, 670 L'),
      v('MCF8701GR', 'inox, 610 L'),
      v('MCF8720GR', 'finition noire, intérieur blanc'),
      v('MCF8720GR-F-1', 'full noir'),
    ],
  },
  {
    cle: 'mcfn2',
    slug: 'atosa-mcf-armoire-vitree-negative-2-3-portes',
    marque: MARQUE,
    type: 'machine',
    machines: ['armoire-refrigeree', 'vitrine-refrigeree'],
    ref: 'MCF négative 2-3 portes',
    categorie: 'armoires-refrigerees',
    nom: 'Armoire de présentation vitrée négative Atosa MCF, 2 et 3 portes',
    resume: 'La grande réserve négative vitrée : 1 300 à 2 050 litres.',
    description:
      "Les modèles 2 et 3 portes de l'armoire négative vitrée Atosa, pour les établissements qui stockent beaucoup de surgelés ou de glaces et veulent les présenter. Dégivrage par gaz chaud, éclairage LED et serrure. En inox ou en « full noir » avec canopée personnalisable.",
    usages: ['Glaciers', 'Restauration rapide', 'Épiceries et supérettes'],
    caracteristiques: [
      '2 portes : 1 382 x 805 mm, 1 300 à 1 335 L ; 3 portes : 2 079 x 805 mm, 2 050 L',
      'Température −20 / −17 °C (−22 / −18 °C en 3 portes), classe climatique 4',
      'Dégivrage automatique par gaz chaud, serrure',
      'Froid ventilé, fluide R290 (GWP 3)',
    ],
    attention: ATT_ARMOIRE,
    versions: [
      v('MCF8703GR', '2 portes, inox'),
      v('MCF8721GR-F-1', '2 portes, full noir'),
      v('MCF8728GR-F-1', '3 portes, full noir'),
    ],
  },
];

export const refsAtosaManquantes = refsManquantes(fiches, tarif);
export const produitsAtosa = assembler(fiches, tarif, photos);

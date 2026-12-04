// ---------------------------------------------------------------------------
// BARTSCHER — matériel de cuisson à poser : friteuses de comptoir, planchas,
// grills, fourneaux de table, induction, salamandres, bains-marie, fours à
// pizza et micro-ondes professionnels.
//
// Textes écrits pour SODILAME. Prix publics et liens des fiches techniques :
// data/bartscher-tarif.mjs, généré par
//     python3 outils/tarif-dolibarr.py bartscher 1_Import_Produits_BARTSCHER_2026_creation.csv 2_…_mise_a_jour.csv
// Photos : data/bartscher-visuels.mjs (site bartscher.com, décision de la
// direction, sous sa responsabilité).
//
// ⚠️  PRIX AFFICHÉ = PRIX PUBLIC BARTSCHER 2026, HT. Le prix d'achat SODILAME
//     n'apparaît nulle part dans ce dépôt.
//
// ⚠️  SÉLECTION de la direction (04/12/2026) : friteuses et planchas de
//     table, induction et fourneaux à poser, snacking et maintien au chaud.
//     Les articles dont le tarif ne décrit pas les caractéristiques
//     (friteuses Snack, gaufriers) ne sont pas en ligne : sur devis.
//
// Forfaits (direction, 04/12/2026) : appareil à poser 150 € ; four à pizza
// électrique 250 € (même règle que les fours à pizza du groupe Furnotel).
// ---------------------------------------------------------------------------
import { tarif } from './bartscher-tarif.mjs';
import { photos } from './bartscher-visuels.mjs';
import { v, assembler, refsManquantes } from './boutique-fournisseur.mjs';

const MARQUE = 'Bartscher';

const ATT_POSE =
  "Un appareil à poser demande un plan stable et résistant à la chaleur, de l'air autour, et une prise adaptée : plusieurs modèles sont en 400 V triphasé. Nous vérifions l'alimentation et l'emplacement avant la livraison.";
const ATT_GAZ =
  "Un appareil gaz se raccorde par un professionnel, sous une extraction conforme. Les appareils Bartscher sont livrés réglés pour le gaz naturel, avec les injecteurs pour le propane : nous faisons le réglage au raccordement.";

const fiches = [
  {
    cle: 'friteuses',
    slug: 'bartscher-friteuse-de-comptoir',
    marque: MARQUE,
    type: 'machine',
    machines: ['friteuse'],
    ref: 'Friteuses Bartscher',
    categorie: 'friteuses',
    nom: 'Friteuse de comptoir Bartscher, 8 à 2 x 10 L',
    resume: 'La friteuse à poser du snack et du bar : électrique ou à induction.',
    description:
      "Une friteuse de comptoir, pour les établissements qui frient sans avoir la place d'une friteuse sur coffre. La Professional II a deux cuves de 10 L avec vannes de vidange, pour les coups de feu ; les friteuses à induction chauffent l'huile plus vite et plus régulièrement qu'une résistance, avec une cuve sans résistance à nettoyer.",
    usages: ['Snacks et food-trucks', 'Bars et brasseries', 'Campings et buvettes'],
    caracteristiques: [
      'Professional II : 2 cuves de 10 L, 2 paniers, vannes de vidange, inox',
      'Induction : 1 cuve de 8 L ou 2 cuves de 8 L',
      'Largeur 290 à 750 mm selon le modèle',
    ],
    attention: `${ATT_POSE} Une friteuse se place à l'écart d'un point d'eau et sous l'extraction.`,
    versions: [
      v('162910', 'Professional II, 2 cuves de 10 L'),
      v('165118', 'induction, 1 cuve de 8 L'),
      v('165119', 'induction, 2 cuves de 8 L'),
    ],
  },
  {
    cle: 'gdpe',
    slug: 'bartscher-gdp-plancha-electrique',
    marque: MARQUE,
    type: 'machine',
    machines: ['plancha'],
    ref: 'Plancha GDP électrique',
    categorie: 'planchas-grillades',
    nom: 'Plancha électrique Bartscher GDP, 320 à 980 mm',
    resume: 'La plaque de cuisson en acier, lisse ou rainurée, à poser sur un plan.',
    description:
      "La plancha GDP est une plaque en acier chauffée électriquement, de 50 à 300 °C : burgers, viandes, poissons, légumes, œufs. Lisse pour tout cuire, rainurée pour marquer la viande, ou moitié-moitié. Les modèles de 650 et 980 mm ont 2 ou 3 zones de chauffe réglables séparément.",
    usages: ['Snacks et burgers', 'Brasseries', 'Food-trucks', 'Petits-déjeuners d’hôtel'],
    caracteristiques: [
      'Surface de cuisson 320, 650 ou 980 x 480 mm',
      '1, 2 ou 3 zones de chauffe réglables séparément',
      'Thermostat 50 à 300 °C',
      'Acier inoxydable 18/10',
    ],
    attention: ATT_POSE,
    versions: [
      v('A370031', '320 mm, lisse'),
      v('370035', '320 mm, rainurée'),
      v('A370032', '650 mm, lisse, 2 zones'),
      v('370036', '650 mm, lisse et rainurée, 2 zones'),
      v('A370039', '980 mm, lisse, 3 zones'),
    ],
  },
  {
    cle: 'gdpg',
    slug: 'bartscher-gdp-plancha-gaz',
    marque: MARQUE,
    type: 'machine',
    machines: ['plancha'],
    ref: 'Plancha GDP gaz',
    categorie: 'planchas-grillades',
    nom: 'Plancha gaz Bartscher GDP, 320 ou 650 mm',
    resume: 'La plancha au gaz, à poser : 4 ou 8 kW.',
    description:
      "La version gaz de la plancha GDP, pour les cuisines raccordées au gaz ou les extérieurs : plaque en acier lisse, une ou deux zones, pieds réglables et racloir fourni.",
    usages: ['Snacks', 'Restaurants de plage', 'Traiteurs et événements'],
    caracteristiques: [
      'Surface de cuisson 320 ou 650 x 480 mm',
      'Puissance gaz 4 kW (320 mm) ou 8 kW (650 mm, 2 zones)',
      'Pieds à vérins réglables, racloir fourni',
    ],
    attention: ATT_GAZ,
    versions: [v('A3700331', '320 mm, lisse, 4 kW'), v('A3700341', '650 mm, lisse, 2 zones, 8 kW')],
  },
  {
    cle: 'contact',
    slug: 'bartscher-grill-contact-panini',
    marque: MARQUE,
    type: 'machine',
    machines: ['plancha'],
    ref: 'Grill contact',
    categorie: 'planchas-grillades',
    nom: 'Grill contact Bartscher, simple ou double',
    resume: 'Le presse-panini du bar et du snack : plaques en fonte, 50 à 300 °C.',
    description:
      "Le grill contact cuit par les deux faces à la fois : paninis, croque-monsieur, sandwiches, mais aussi viandes fines. Plaques en fonte qui répartissent la chaleur, lisses ou rainurées, thermostat de 50 à 300 °C et bac de récupération des graisses. En simple ou en double, pour deux cuissons en même temps.",
    usages: ['Bars et cafés', 'Snacks et sandwicheries', 'Boulangeries'],
    caracteristiques: [
      'Simple (290 mm de large) ou double (570 mm)',
      'Plaques en fonte : lisses, rainurées, ou rainurée dessus et lisse dessous',
      'Thermostat 50 à 300 °C, bac à graisses',
    ],
    attention: ATT_POSE,
    versions: [
      v('A150669', 'simple, plaques lisses'),
      v('A150670', 'simple, plaques rainurées'),
      v('A150668', 'simple, rainurée dessus, lisse dessous'),
      v('A150672', 'double, plaques lisses'),
      v('A150671', 'double, plaques rainurées'),
      v('A150673', 'double, rainurées dessus, lisses dessous'),
    ],
  },
  {
    cle: 'lave',
    slug: 'bartscher-grill-pierre-de-lave-gaz',
    marque: MARQUE,
    type: 'machine',
    machines: ['plancha'],
    ref: 'Grill pierre de lave',
    categorie: 'planchas-grillades',
    nom: 'Grill à pierres de lave gaz Bartscher, à poser',
    resume: 'Le goût du grill, sur un comptoir : 1 ou 2 grilles de 31 x 48 cm.',
    description:
      "Le grill à pierres de lave chauffe des pierres volcaniques par un brûleur gaz : les graisses qui y tombent fument et donnent le goût du grill aux viandes. Grille pour viandes en inox, pierres fournies pour le premier remplissage.",
    usages: ['Grills et restaurants de viande', 'Restaurants de plage', 'Traiteurs'],
    caracteristiques: [
      '1 grille de 312 x 483 mm (4 kW) ou 2 grilles (8 kW)',
      '330 ou 660 mm de large',
      'Pierres de lave fournies, injecteurs propane fournis',
    ],
    attention: ATT_GAZ,
    versions: [v('2006301', '1 grille, 4 kW'), v('2006601', '2 grilles, 8 kW')],
  },
  {
    cle: 'fourneautable',
    slug: 'bartscher-fourneau-electrique-a-poser',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Fourneau de table Bartscher',
    categorie: 'fourneaux',
    nom: 'Fourneau électrique à poser Bartscher, 2 ou 4 zones',
    resume: 'Plaques en fonte ou vitrocéramique, sur un plan de travail.',
    description:
      "Le fourneau de table met 2 ou 4 feux électriques là où il n'y a pas de piano : une petite cuisine, un office, un bar qui sert quelques plats. Plaques en fonte de 2 kW, ou vitrocéramique qui se nettoie d'un coup d'éponge. Inox, en 400 V triphasé.",
    usages: ['Petites cuisines', 'Offices d’hôtel', 'Bars et cafés', 'Food-trucks'],
    caracteristiques: [
      'Plaques en fonte : 4 x 2 kW, 600 x 600 mm',
      'Vitrocéramique : 2 zones (4,3 kW, 400 x 600 mm) ou 4 zones (8 kW, 600 x 600 mm)',
      'Hauteur 290 mm, inox 18/10',
      '400 V triphasé',
    ],
    attention: ATT_POSE,
    versions: [
      v('131734', '4 plaques en fonte, 8 kW'),
      v('131800', 'vitrocéramique, 2 zones, 4,3 kW'),
      v('131850', 'vitrocéramique, 4 zones, 8 kW'),
    ],
  },
  {
    cle: 'induction',
    slug: 'bartscher-plaque-et-wok-a-induction',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Induction Bartscher',
    categorie: 'induction-snacking',
    nom: 'Plaque et wok à induction Bartscher, à poser',
    resume: 'Un feu d’appoint sur une simple prise : plaque ou wok à induction.',
    description:
      "Une plaque à induction posable donne un feu supplémentaire sur un buffet, un bar ou un plan de travail, sur une simple prise pour les modèles de 3,5 kW. L'induction ne chauffe que le récipient : pas de flamme, pas de plaque brûlante, une montée en température immédiate. Le wok à induction a une cuve concave pour les sautés.",
    usages: ['Buffets et show-cooking', 'Petites cuisines', 'Traiteurs', 'Restaurants asiatiques'],
    caracteristiques: [
      'IK 35TC : 3,5 kW, 230 V, 10 niveaux de puissance et de température (60 à 240 °C), minuterie',
      'IK 35TC XL : surface élargie, 540 x 440 mm',
      'Wok IW 35 : 440 x 340 mm',
      'Surface en verre, boîtier inox',
    ],
    attention:
      "L'induction demande des récipients compatibles (fond magnétique). Un appareil de 3,5 kW occupe une prise de 16 A à lui seul : prévoyez une ligne dédiée.",
    versions: [
      v('105843', 'plaque IK 35TC, 3,5 kW'),
      v('105821', 'plaque IK 35TC XL'),
      v('105986', 'wok IW 35'),
    ],
  },
  {
    cle: 'salamandre',
    slug: 'bartscher-salamandre',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Salamandre Bartscher',
    categorie: 'induction-snacking',
    nom: 'Salamandre Bartscher, fixe ou à tête mobile',
    resume: 'Gratiner, dorer, réchauffer une assiette : la chaleur par le dessus.',
    description:
      "La salamandre chauffe par le haut grâce à des résistances infrarouges : on y gratine, on y dore une crème brûlée, on y réchauffe une assiette au moment d'envoyer. Le modèle Lift a une tête mobile qui descend sur le plat, pour s'adapter à sa hauteur.",
    usages: ['Restaurants', 'Brasseries', 'Bars à tapas'],
    caracteristiques: [
      '400-1Z : grille de 430 x 305 mm, 2,2 kW, 230 V',
      '600-2Z : 2 zones, grille de 640 x 300 mm réglable en hauteur, 4,4 kW, 400 V',
      'Lift 500-1Z : tête mobile, grille de 445 x 325 mm, lèchefrite, 2,8 kW, 230 V',
      'Résistances infrarouges, inox',
    ],
    attention: ATT_POSE,
    versions: [
      v('100524', '400-1Z, 1 zone, 230 V'),
      v('100528', '600-2Z, 2 zones, 400 V'),
      v('151510', 'Lift 500-1Z, tête mobile, 230 V'),
    ],
  },
  {
    cle: 'micro',
    slug: 'bartscher-micro-ondes-professionnel',
    marque: MARQUE,
    type: 'machine',
    machines: ['fourneau'],
    ref: 'Micro-ondes Bartscher',
    categorie: 'induction-snacking',
    nom: 'Micro-ondes professionnel Bartscher 25 L, 1 000 W',
    resume: 'Le micro-ondes inox du service : minuterie mécanique ou programmes.',
    description:
      "Un micro-ondes professionnel tout inox, enceinte comprise, de 1 000 W pour 25 litres. La version mécanique a une minuterie de 60 minutes et 6 niveaux ; la version digitale enregistre 10 programmes, pour réchauffer chaque assiette de la même façon quel que soit l'employé.",
    usages: ['Bars et cafés', 'Snacks', 'Offices et salles de pause'],
    caracteristiques: [
      '25 L, 1 000 W, enceinte 335 x 360 x 200 mm',
      'Mécanique : minuterie 60 min, 6 niveaux, décongélation',
      'Digital : minuterie 99 min, 10 programmes, 20 mémoires',
      'Boîtier et enceinte inox, 230 V',
    ],
    attention: "Laissez de l'air au-dessus et derrière l'appareil, et branchez-le sur une prise dédiée.",
    versions: [v('610182', 'mécanique'), v('610181', 'digital, programmes')],
  },
  {
    cle: 'bainmarie',
    slug: 'bartscher-bain-marie-de-comptoir',
    marque: MARQUE,
    type: 'machine',
    machines: ['bain-marie'],
    ref: 'Bain-marie Bartscher',
    categorie: 'bains-marie-maintien-chaud',
    nom: 'Bain-marie de comptoir Bartscher, GN 1/1 ou pots',
    resume: 'Garder au chaud sauces et garnitures sur un comptoir.',
    description:
      "Le bain-marie de comptoir garde au chaud sauces, soupes et garnitures sans les dessécher. Le modèle GN 1/1 reçoit un bac de 150 ou 200 mm de profondeur et a un robinet de vidange ; les « Hotpot » ont 1 à 3 pots de 3,5 L réglables séparément, de 0 à 95 °C, pour les sauces du buffet ou du bar.",
    usages: ['Buffets', 'Snacks', 'Restaurants', 'Traiteurs'],
    caracteristiques: [
      'GN 1/1 : 150 ou 200 mm de profondeur, robinet de vidange, 1,2 kW',
      'Hotpot : 1, 2 ou 3 pots de 3,5 L réglables séparément, 0 à 95 °C',
      'Inox, 230 V',
      'Bacs GN non fournis sur les modèles GN 1/1',
    ],
    attention: "Ne faites jamais chauffer un bain-marie à vide : vérifiez le niveau d'eau à chaque mise en route.",
    versions: [
      v('200240', 'GN 1/1, 150 mm, robinet'),
      v('200207', 'GN 1/1, 200 mm, robinet'),
      v('605035', 'Hotpot, 1 pot de 3,5 L'),
      v('606035', 'Hotpot, 2 pots de 3,5 L'),
      v('607035', 'Hotpot, 3 pots de 3,5 L'),
    ],
  },
  {
    cle: 'pizzant',
    slug: 'bartscher-nt-four-a-pizza-electrique',
    marque: MARQUE,
    type: 'machine',
    machines: ['four-pizza'],
    ref: 'Four pizza NT',
    categorie: 'fours-a-pizza',
    nom: 'Four à pizza électrique Bartscher NT, 1 ou 2 enceintes',
    resume: 'Sole en pierre réfractaire, voûte et sole réglables, jusqu’à 450 °C.',
    description:
      "Les fours NT sont des fours à sole en pierre réfractaire, à poser, avec voûte et sole réglables séparément jusqu'à 450 °C et un éclairage intérieur. Une ou deux enceintes, pour 4 pizzas de 25 cm jusqu'à 2 x 6 pizzas de 30 cm.",
    usages: ['Pizzerias de quartier', 'Snacks', 'Bars et brasseries'],
    caracteristiques: [
      'NT 501 / 502 : 1 ou 2 enceintes de 505 x 530 mm, 4 pizzas Ø 25 cm chacune',
      'NT 621 / 622 : 1 ou 2 enceintes de 605 x 630 mm, 4 pizzas Ø 30 cm chacune',
      'NT 901 / 921 : 1 ou 2 enceintes de 910 x 610 mm, 6 pizzas Ø 30 cm chacune',
      'Sole en pierre réfractaire, jusqu’à 450 °C, éclairage intérieur',
    ],
    attention:
      "Un four à pizza demande une alimentation adaptée (souvent triphasée) et de l'air au-dessus : nous vérifions l'alimentation, le support et l'extraction avant la commande.",
    versions: [
      v('2002018', 'NT 501, 1 enceinte, 4 pizzas Ø 25 cm'),
      v('2002028', 'NT 502, 2 enceintes, 2 x 4 pizzas Ø 25 cm'),
      v('2002088', 'NT 621, 1 enceinte, 4 pizzas Ø 30 cm'),
      v('2002095', 'NT 622, 2 enceintes, 2 x 4 pizzas Ø 30 cm'),
      v('2002101', 'NT 901, 1 enceinte, 6 pizzas Ø 30 cm'),
      v('2002121', 'NT 921, 2 enceintes, 2 x 6 pizzas Ø 30 cm'),
    ],
  },
];

export const refsBartscherManquantes = refsManquantes(fiches, tarif);
export const produitsBartscher = assembler(fiches, tarif, photos);

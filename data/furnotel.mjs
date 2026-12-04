// ---------------------------------------------------------------------------
// GROUPE FURNOTEL — Furnotel, Isotech, Nosem, AFI Collin-Lucy, Sofraca :
// machines à chantilly, pétrins et fours à pizza.
//
// Textes écrits pour SODILAME. Prix publics et liens des fiches techniques :
// data/furnotel-tarif.mjs, généré par
//     python3 outils/tarif-dolibarr.py furnotel 1_Import_Produits_FURNOTEL_GROUPE_2026_creation.csv 2_…_mise_a_jour.csv
// Photos : data/furnotel-visuels.mjs (sites des marques du groupe, décision de
// la direction, sous sa responsabilité).
//
// ⚠️  PRIX AFFICHÉ = PRIX PUBLIC 2026 DU GROUPE, HT. Le prix d'achat SODILAME
//     n'apparaît nulle part dans ce dépôt.
//
// ⚠️  SÉLECTION de la direction (03/12/2026) : machines à chantilly, pétrins,
//     fours à pizza électriques et fours napolitains Caruso. Elettrobar n'est
//     pas dans le tarif du groupe préparé pour Dolibarr : tarif à demander.
//
// Forfaits (direction, 03/12/2026) : chantilly 150 €, pétrin 150 €, four à
// pizza électrique 250 €, four napolitain Caruso 850 € HT.
// ---------------------------------------------------------------------------
import { tarif } from './furnotel-tarif.mjs';
import { photos } from './furnotel-visuels.mjs';
import { v, assembler, refsManquantes } from './boutique-fournisseur.mjs';

const ATT_CHANTILLY =
  "Une machine à chantilly se pose sur un plan, près d'une prise, avec de l'air autour pour son compresseur. Elle se démonte et se nettoie chaque jour : nous montrons le démontage à votre équipe à la mise en service.";
const ATT_PETRIN =
  "Un pétrin se pose au sol ou sur un plan solide, sur une prise adaptée — certains modèles sont en 400 V triphasé. Vérifiez la tension disponible avant de choisir : nous la contrôlons avec vous avant la commande.";
const ATT_FOUR =
  "Un four à pizza électrique demande le plus souvent une alimentation triphasée de forte puissance et une extraction au-dessus de la porte. Nous vérifions l'alimentation, le support et l'extraction avant la commande.";

const CHANTILLY = 'machines-a-chantilly';
const PETRIN = 'petrins';
const PIZZA = 'fours-a-pizza';

const fiches = [
  // =========================================================================
  // MACHINES À CHANTILLY
  // =========================================================================
  {
    cle: 'prima',
    slug: 'furnotel-prima-machine-a-chantilly',
    marque: 'Furnotel',
    type: 'machine',
    machines: ['machine-chantilly'],
    ref: 'Prima',
    categorie: CHANTILLY,
    nom: 'Machine à chantilly Furnotel Prima, 2 ou 5 L',
    resume: 'La chantilly fraîche à la demande, en commandes mécaniques simples.',
    description:
      "La machine à chantilly monte la crème au moment du service et la garde au froid jusqu'au bec de distribution : pas de poche qui traîne au réfrigérateur, une texture régulière d'un service à l'autre. La Prima, en commandes mécaniques, est la plus simple de la gamme. Le régulateur d'air règle la fermeté de la crème.",
    usages: ['Glaciers et salons de thé', 'Pâtisseries', 'Restaurants (desserts)', 'Brasseries'],
    caracteristiques: [
      'Production jusqu’à 100 L de chantilly par heure',
      'Bac de 2 ou 5 L, cuve inox réfrigérée par compresseur',
      'Réfrigération continue jusqu’au bec de distribution',
      'Affichage digital de la température, régulateur d’air',
      '250 à 280 x 410 à 440 x 400 mm, 230 V',
    ],
    attention: ATT_CHANTILLY,
    versions: [v('PRIMA', '2 L, commandes mécaniques'), v('PRIMA5', '5 L, commandes mécaniques')],
  },
  {
    cle: 'beta',
    slug: 'furnotel-beta-machine-a-chantilly-portions',
    marque: 'Furnotel',
    type: 'machine',
    machines: ['machine-chantilly'],
    ref: 'Beta',
    categorie: CHANTILLY,
    nom: 'Machine à chantilly Furnotel Beta, 2 ou 5 L, dosage des portions',
    resume: 'Commandes électroniques et dosage automatique des portions.',
    description:
      "La Beta reprend la Prima avec des commandes électroniques et un dosage automatique des portions, réglé sur un temps de distribution (15 s, 20 s…) : chaque coupe reçoit la même quantité, quel que soit le serveur. Bac inox amovible.",
    usages: ['Glaciers', 'Salons de thé', 'Restauration rapide', 'Pâtisseries'],
    caracteristiques: [
      'Production jusqu’à 100 L de chantilly par heure',
      'Bac inox amovible de 2 ou 5 L, cuve réfrigérée',
      'Dosage automatique des portions, commandes électroniques',
      'Réfrigération continue jusqu’au bec de distribution',
      '250 x 410 à 450 x 400 mm, 230 V',
    ],
    attention: ATT_CHANTILLY,
    versions: [v('BETA2', '2 L, dosage des portions'), v('BETA5', '5 L, dosage des portions')],
  },
  {
    cle: 'isotech',
    slug: 'isotech-machine-a-chantilly-prima-beta-continuo',
    marque: 'Isotech',
    type: 'machine',
    machines: ['machine-chantilly'],
    ref: 'Chantilly Isotech',
    categorie: CHANTILLY,
    nom: 'Machine à chantilly Isotech Prima, Beta et Continuo',
    resume: 'Les machines à chantilly Isotech, de 2 à 5 L, jusqu’à 150 L par heure.',
    description:
      "Les machines à chantilly Isotech suivent le même principe : crème montée à la demande, gardée au froid jusqu'au bec. La Prima est mécanique, la Beta électronique avec dosage des portions, et la Continuo produit jusqu'à 150 L par heure pour les établissements qui servent en continu.",
    usages: ['Glaciers', 'Pâtisseries', 'Restaurants et brasseries'],
    caracteristiques: [
      'Bac de 2 ou 5 L, cuve inox réfrigérée par compresseur',
      'Prima : commandes mécaniques ; Beta et Continuo : électroniques, dosage des portions',
      'Production : 100 L/h (Prima, Beta), 150 L/h (Continuo)',
      '230 V, 300 à 400 W',
    ],
    attention: ATT_CHANTILLY,
    versions: [
      v('PRIMA2I', 'Prima 2 L, mécanique'),
      v('PRIMA5I', 'Prima 5 L, mécanique'),
      v('BETA2I', 'Beta 2 L, électronique'),
      v('BETA5I', 'Beta 5 L, électronique'),
      v('CONTINUO5', 'Continuo 5 L, 150 L/h'),
    ],
  },

  // =========================================================================
  // PÉTRINS
  // =========================================================================
  {
    cle: 'pef',
    slug: 'furnotel-petrin-spirale-tete-fixe',
    marque: 'Furnotel',
    type: 'machine',
    machines: ['petrin'],
    ref: 'Pétrin PE tête fixe',
    categorie: PETRIN,
    nom: 'Pétrin à spirale Furnotel PE, tête et cuve fixes, 10 à 53 L',
    resume: 'Le pétrin à spirale de la pizzeria : de 8 à 44 kg de pâte.',
    description:
      "Le pétrin à spirale travaille la pâte sans la chauffer : c'est l'outil de la pizzeria et de la petite boulangerie. Le modèle à tête et cuve fixes est le plus simple et le plus robuste, entraîné par chaîne, sur roulettes, avec minuteur. Il existe en 230 V jusqu'à 33 L, et en 400 V triphasé de 22 à 53 L.",
    usages: ['Pizzerias', 'Boulangeries et pâtisseries', 'Restaurants qui font leur pain'],
    caracteristiques: [
      'Cuve de 10 à 53 L, de 8 à 44 kg de pâte',
      'Spirale et cuve fixes, entraînement par chaîne',
      'Minuteur, sur roulettes',
      '230 V monophasé ou 400 V triphasé selon le modèle',
    ],
    attention: ATT_PETRIN,
    versions: [
      v('PE10LMF', '10 L, 8 kg de pâte, 230 V'),
      v('PE17LMF', '17 L, 12 kg de pâte, 230 V'),
      v('PE22LMF', '22 L, 18 kg de pâte, 230 V'),
      v('PE33LMF', '33 L, 25 kg de pâte, 230 V'),
      v('PE22LTF', '22 L, 18 kg de pâte, 400 V'),
      v('PE33LTF', '33 L, 25 kg de pâte, 400 V'),
      v('PE42LTF', '42 L, 38 kg de pâte, 400 V'),
      v('PE53LTF', '53 L, 44 kg de pâte, 400 V'),
    ],
  },
  {
    cle: 'per',
    slug: 'furnotel-petrin-spirale-tete-relevable',
    marque: 'Furnotel',
    type: 'machine',
    machines: ['petrin'],
    ref: 'Pétrin PE tête relevable',
    categorie: PETRIN,
    nom: 'Pétrin à spirale Furnotel PE, tête relevable et cuve amovible',
    resume: 'La tête se relève, la cuve se sort : vider et nettoyer devient facile.',
    description:
      "Même pétrin à spirale que le modèle fixe, avec une tête relevable et une cuve amovible : on sort la pâte sans se pencher dans la machine, et la cuve se lave à la plonge. C'est le bon choix quand on pétrit plusieurs fois par jour.",
    usages: ['Pizzerias', 'Boulangeries', 'Traiteurs'],
    caracteristiques: [
      'Cuve amovible de 10 à 53 L, de 8 à 44 kg de pâte',
      'Tête relevable, entraînement par chaîne',
      'Minuteur, sur roulettes',
      '230 V (10 et 22 L) ou 400 V triphasé',
    ],
    attention: ATT_PETRIN,
    versions: [
      v('PE10LMR', '10 L, 8 kg de pâte, 230 V'),
      v('PE22LMR', '22 L, 18 kg de pâte, 230 V'),
      v('PE22LTR', '22 L, 18 kg de pâte, 400 V'),
      v('PE33LTR', '33 L, 25 kg de pâte, 400 V'),
      v('PE42LTR', '42 L, 38 kg de pâte, 400 V'),
      v('PE53LTR', '53 L, 44 kg de pâte, 400 V'),
    ],
  },
  {
    cle: 'nosemif',
    slug: 'nosem-if-petrin-vitesse-variable-tete-fixe',
    marque: 'Nosem',
    type: 'machine',
    machines: ['petrin'],
    ref: 'Nosem IF VS',
    categorie: PETRIN,
    nom: 'Pétrin Nosem IF à vitesse variable, tête et cuve fixes',
    resume: 'La vitesse variable pour régler le pétrissage selon la pâte.',
    description:
      "Le pétrin Nosem IF ajoute la vitesse variable au pétrin à spirale : on pétrit doucement une pâte hydratée, plus vite une pâte ferme. Sa grille de protection laisse ajouter les ingrédients et voir la pâte pendant le pétrissage. Bol et spirale en inox AISI 304, en 230 V.",
    usages: ['Pizzerias', 'Boulangeries et pâtisseries'],
    caracteristiques: [
      'Cuve de 22 à 53 L, de 18 à 44 kg de pâte',
      'Vitesse variable, minuteur, sur roulettes',
      'Bol et spirale inox AISI 304',
      '230 V monophasé, 0,75 à 1,5 kW',
    ],
    attention: ATT_PETRIN,
    versions: [
      v('IF22VS', '22 L, 18 kg de pâte'),
      v('IF33VS', '33 L, 25 kg de pâte'),
      v('IF42VS', '42 L, 38 kg de pâte'),
      v('IF53VS', '53 L, 44 kg de pâte'),
    ],
  },
  {
    cle: 'nosemir',
    slug: 'nosem-ir-petrin-vitesse-variable-tete-relevable',
    marque: 'Nosem',
    type: 'machine',
    machines: ['petrin'],
    ref: 'Nosem IR VS',
    categorie: PETRIN,
    nom: 'Pétrin Nosem IR à vitesse variable, tête relevable et cuve amovible',
    resume: 'Vitesse variable, tête relevable et cuve amovible.',
    description:
      "Le pétrin Nosem IR réunit la vitesse variable et la cuve amovible sous une tête relevable : réglage fin du pétrissage, et une cuve qui se sort pour vider la pâte et se nettoyer. Bol et spirale en inox AISI 304.",
    usages: ['Pizzerias', 'Boulangeries et pâtisseries', 'Traiteurs'],
    caracteristiques: [
      'Cuve amovible de 17 à 53 L, de 12 à 44 kg de pâte',
      'Vitesse variable, tête relevable, minuteur',
      'Bol et spirale inox AISI 304',
      '230 V monophasé',
    ],
    attention: ATT_PETRIN,
    versions: [
      v('IR17VS', '17 L, 12 kg de pâte'),
      v('IR22VS', '22 L, 18 kg de pâte'),
      v('IR33VS', '33 L, 25 kg de pâte'),
      v('IR42VS', '42 L, 38 kg de pâte'),
      v('IR53VS', '53 L, 44 kg de pâte'),
    ],
  },
  {
    cle: 'afipm',
    slug: 'afi-collin-lucy-petrin-2-vitesses-25-a-120-l',
    marque: 'AFI Collin-Lucy',
    type: 'machine',
    machines: ['petrin'],
    ref: 'Pétrin AFI PD / PM',
    categorie: PETRIN,
    nom: 'Pétrin AFI Collin-Lucy à 2 vitesses, 25 à 120 L',
    resume: 'Les grands pétrins à deux vitesses, jusqu’à 75 kg de farine.',
    description:
      "Les pétrins AFI Collin-Lucy à deux vitesses et minuterie digitale programmable sont faits pour les volumes de la boulangerie, de la grosse pizzeria ou de l'atelier : de 15 à 75 kg de farine par fournée, une pâte prête en une quinzaine de minutes. Crochet moulé d'une pièce, transmission par courroies, alimentation 400 V triphasée.",
    usages: ['Boulangeries', 'Pizzerias à fort débit', 'Ateliers de production'],
    caracteristiques: [
      '25 L (15 kg de farine), 80 L (50 kg) ou 120 L (75 kg)',
      '2 vitesses, minuterie digitale programmable jusqu’à 30 min',
      'Transmission par courroies',
      '400 V triphasé ; 180 à plus de 500 kg selon le modèle',
    ],
    attention:
      "Un pétrin de 80 ou 120 L pèse plus de 500 kg : accès, sol et alimentation triphasée se préparent avec vous avant la commande.",
    versions: [
      v('PD25', '25 L, 15 kg de farine'),
      v('PM80', '80 L, 50 kg de farine'),
      v('PM120', '120 L, 75 kg de farine'),
    ],
  },

  // =========================================================================
  // FOURS À PIZZA
  // =========================================================================
  {
    cle: 'tekno',
    slug: 'italforni-tekno-four-a-pizza-electrique',
    marque: 'Italforni',
    credit: 'Furnotel',
    type: 'machine',
    machines: ['four-pizza'],
    ref: 'Four Tekno',
    categorie: PIZZA,
    nom: 'Four à pizza électrique Italforni Tekno, 1 ou 2 chambres',
    resume: 'Le four à sole réfractaire en inox, de 4 à 12 pizzas.',
    description:
      "Le four Tekno cuit sur une pierre réfractaire chauffée par en dessous, avec des résistances visibles à la voûte : voûte et sole se règlent séparément, pour une pâte cuite dessous sans brûler la garniture. Façade inox, porte contrebalancée, éclairage intérieur, jusqu'à 450 °C. Fabriqué par Italforni, distribué en France par Furnotel.",
    usages: ['Pizzerias', 'Restaurants', 'Snacks et food-trucks'],
    caracteristiques: [
      '1 chambre : 4 ou 6 pizzas Ø 30 cm ; 2 chambres : 2 x 4 ou 2 x 6 pizzas',
      'Sole en pierre réfractaire, voûte et sole réglables séparément',
      'Jusqu’à 450 °C, thermomètre à aiguille',
      '400 V triphasé, 4 à 12 kW',
    ],
    attention: ATT_FOUR,
    versions: [
      v('B200DI', '1 chambre, 4 pizzas'),
      v('B202DI', '1 chambre, 6 pizzas'),
      v('B204DI', '2 chambres, 2 x 4 pizzas'),
      v('B205DI', '2 chambres, 2 x 6 pizzas'),
    ],
  },
  {
    cle: 'pyralis',
    slug: 'nosem-pyralis-four-a-pizza-electrique',
    marque: 'Nosem',
    type: 'machine',
    machines: ['four-pizza'],
    ref: 'Four Pyralis',
    categorie: PIZZA,
    nom: 'Four à pizza électrique Nosem Pyralis, commandes mécaniques',
    resume: 'De 4 à 18 pizzas de 30 à 34 cm, en 1 ou 2 chambres.',
    description:
      "Le Pyralis de Nosem est un four à sole aux grandes chambres (70 x 70 à 105 x 105 cm), pour les pizzerias qui enchaînent les commandes. Commandes mécaniques simples, chambres empilées pour doubler la capacité sans prendre plus de place au sol.",
    usages: ['Pizzerias', 'Restaurants italiens', 'Restauration à emporter'],
    caracteristiques: [
      '1 chambre : 4, 6 ou 9 pizzas ; 2 chambres : 8, 12 ou 18 pizzas (Ø 30 à 34 cm)',
      'Chambres de 700 x 700 à 1 050 x 1 050 mm, hauteur 150 mm',
      '400 V triphasé, 6,6 à 26,6 kW',
    ],
    attention: ATT_FOUR,
    versions: [
      v('PYM4-2', '1 chambre, 4 pizzas'),
      v('PYM6-2', '1 chambre, 6 pizzas'),
      v('PYM9-2', '1 chambre, 9 pizzas'),
      v('PYM8-2', '2 chambres, 8 pizzas'),
      v('PYM12-2', '2 chambres, 12 pizzas'),
      v('PYM18-2', '2 chambres, 18 pizzas'),
    ],
  },
  {
    cle: 'fape',
    slug: 'afi-collin-lucy-fape-four-a-pizza-electrique',
    marque: 'AFI Collin-Lucy',
    type: 'machine',
    machines: ['four-pizza'],
    ref: 'Four FAPE',
    categorie: PIZZA,
    nom: 'Four à pizza électrique AFI Collin-Lucy FAPE',
    resume: 'Le four à pizza d’entrée de gamme, porte vitrée, jusqu’à 450 °C.',
    description:
      "Le FAPE est le four à pizza le plus accessible de notre sélection : une ou deux chambres, une porte vitrée pour suivre la cuisson, une température réglable de 85 à 450 °C. Il convient au snack, au bar ou au restaurant qui propose quelques pizzas à la carte.",
    usages: ['Snacks', 'Bars et brasseries', 'Restaurants (pizzas à la carte)'],
    caracteristiques: [
      '1 chambre : 4, 5, 6 ou 9 pizzas ; 2 chambres : 2 x 4, 2 x 6 ou 2 x 9',
      'Pizzas Ø 250 mm (FAPE 4 et 5) ou 300 mm (FAPE 6 et 9)',
      'Porte vitrée double paroi, 85 à 450 °C',
      '400 V triphasé, 4 à 16 kW',
    ],
    attention: ATT_FOUR,
    versions: [
      v('FAPE4', '1 chambre, 4 pizzas Ø 25 cm'),
      v('FAPE5', '1 chambre, 5 pizzas Ø 25 cm'),
      v('FAPE6', '1 chambre, 6 pizzas Ø 30 cm'),
      v('FAPE9', '1 chambre, 9 pizzas Ø 30 cm'),
      v('FAPE4X4', '2 chambres, 2 x 4 pizzas Ø 25 cm'),
      v('FAPE6+6', '2 chambres, 2 x 6 pizzas Ø 30 cm'),
      v('FAPE9+9', '2 chambres, 2 x 9 pizzas Ø 30 cm'),
    ],
  },
  {
    cle: 'sofraca',
    slug: 'sofraca-four-a-pizza-electrique-compact',
    marque: 'Sofraca',
    type: 'machine',
    machines: ['four-pizza'],
    ref: 'Four Sofraca',
    categorie: PIZZA,
    nom: 'Four à pizza électrique compact Sofraca',
    resume: 'Les petits fours de comptoir : quartz infrarouges ou chambre inox.',
    description:
      "Deux familles de fours compacts, à poser sur un comptoir. Les fours à quartz infrarouges montent très vite en température et cuisent une pizza de 41 cm par chambre. Les fours à chambre inox cuisent 4 pizzas de 24 cm par chambre, voûte et sole réglables séparément sur une pierre réfractaire.",
    usages: ['Bars et cafés', 'Snacks', 'Campings et buvettes'],
    caracteristiques: [
      'Quartz : 1 pizza Ø 41 cm par chambre, montée en température rapide',
      'Chambre inox : 4 pizzas Ø 24 cm par chambre, sole réfractaire',
      '1 chambre en 230 V, 2 chambres en 400 V triphasé',
      'Largeur 670 à 740 mm',
    ],
    attention:
      "Même compact, un four à pizza dégage beaucoup de chaleur : laissez de l'air autour et au-dessus, et vérifiez la prise (les modèles 2 chambres sont en triphasé).",
    versions: [
      v('18414', 'quartz infrarouges, 1 chambre, 230 V'),
      v('18424', 'quartz infrarouges, 2 chambres, 400 V'),
      v('18514', 'chambre inox, 4 pizzas, 230 V'),
      v('18524', '2 chambres inox, 8 pizzas, 400 V'),
    ],
  },
  {
    cle: 'caruso',
    slug: 'italforni-caruso-four-a-pizza-napolitaine',
    marque: 'Italforni',
    credit: 'Furnotel',
    type: 'machine',
    machines: ['four-pizza'],
    ref: 'Four Caruso',
    categorie: PIZZA,
    nom: 'Four à pizza napolitaine électrique Italforni Caruso',
    resume: 'La cuisson napolitaine sans bois ni gaz : 6 ou 9 pizzas de 35 cm.',
    description:
      "Le Caruso est un four électrique conçu pour la pizza napolitaine : chambre revêtue de pierre réfractaire, températures très élevées, réglage séparé de la voûte et de la sole, commande par écran tactile. Une cellule de pousse à 50 °C intégrée sous le four garde les pâtons à température. C'est le four de la pizzeria qui veut la cuisson au feu de bois sans les contraintes du bois. Fabriqué par Italforni, distribué en France par Furnotel.",
    usages: ['Pizzerias napolitaines', 'Restaurants italiens haut de gamme'],
    caracteristiques: [
      '6 ou 9 pizzas Ø 35 cm',
      'Chambre de 750 x 1 125 ou 1 125 x 1 125 mm, revêtement réfractaire',
      'Écran tactile, cellule de pousse à 50 °C intégrée',
      '400 V triphasé, 13,2 ou 20,5 kW',
      '1 100 ou 1 475 x 1 565 x 900 mm',
    ],
    attention:
      "Un four Caruso est une installation : support, extraction, alimentation de forte puissance et accès jusqu'à l'emplacement se préparent avec vous avant la commande.",
    versions: [v('CA6', '6 pizzas Ø 35 cm'), v('CA9', '9 pizzas Ø 35 cm')],
  },
];

export const refsFurnotelManquantes = refsManquantes(fiches, tarif);
export const produitsFurnotel = assembler(fiches, tarif, photos);

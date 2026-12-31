// Fiches illustrées RATIONAL. Chiffres : fiches techniques d'origine (PDF du
// portail, static/assets/fiches/rational/) et brochures publiques RATIONAL
// (couverts par jour, performances par cuve), lues le 31/12/2026.
// Photos : Toolbox du portail revendeur, sur décision de Mathieu (31/12/2026).
// Pas de calculateur de coût : RATIONAL ne publie pas de consommation par
// cuisson. À la place, un curseur « couverts par jour » aide à choisir la taille.
export const rational = ({ IMG }) => {
  const i = (n, alt) => ({ src: `${IMG}rational-${n}.jpg`, alt });
  const v = {
    ecran: i('pro-ecran', 'Écran tactile et molette d’un four mixte RATIONAL iCombi Pro'),
    douchette: i('douchette', 'Douchette intégrée utilisée dans l’enceinte d’un four iCombi Pro'),
    vapeur: i('pro-vapeur', 'Vapeur au-dessus d’un four RATIONAL iCombi Pro'),
    ouvert: i('pro-ouvert', 'Four iCombi Pro 10-1/1 ouvert, enceinte en inox'),
    carte: i('carte', 'Four iCombi Pro chargé de plats différents à chaque niveau'),
    croissants: i('croissants', 'Four iCombi Pro rempli de croissants dorés'),
    steaks: i('steaks', 'Four iCombi Pro rempli de steaks grillés'),
    volaille: i('volaille', 'Four iCombi Pro rempli de volailles'),
    legumes: i('vapeur', 'Four iCombi Pro chargé de légumes et de poisson à la vapeur'),
    assiettes: i('assiettes', 'Four iCombi Pro avec des assiettes dressées en remise en température'),
    nettoyage: i('nettoyage', 'Four iCombi Pro pendant son nettoyage automatique'),
    duo: i('combi-duo', 'Deux fours iCombi Pro superposés'),
    chariot: i('chariot', 'Four iCombi Pro 20-1/1 avec son chariot'),
    xsOuvert: i('xs-ouvert', 'Four iCombi Pro XS ouvert'),
    xsHotte: i('xs-hotte', 'Four iCombi Pro XS sur soubassement, avec une hotte à condensation'),
    cEcran: i('classic-ecran', 'Main sur le bandeau de commande d’un four RATIONAL iCombi Classic'),
    cVapeur: i('classic-vapeur', 'Vapeur au-dessus d’un four RATIONAL iCombi Classic'),
    cFour: i('classic-1011', 'Four mixte RATIONAL iCombi Classic 10-1/1 vu de face'),
    zones: i('ivario-zones', 'Zones de chauffe du fond de cuve d’une sauteuse RATIONAL iVario Pro'),
    cuisine: i('ivario-cuisine', 'Cuisinier travaillant sur les deux cuves d’une RATIONAL iVario Pro 2-S'),
    eau: i('ivario-eau', 'Remplissage automatique de la cuve d’une RATIONAL iVario Pro'),
    lavage: i('ivario-douchette', 'Nettoyage de la cuve d’une RATIONAL iVario Pro à la douchette'),
    iOuvert: i('ivario-ouvert', 'Sauteuse RATIONAL iVario Pro grand format, couvercle ouvert, avec ses paniers'),
    iTable: i('ivario-reglable', 'Sauteuse RATIONAL iVario Pro 2-S sur un soubassement'),
  };
  const img = (x, titre, texte) => ({ img: x.src, alt: x.alt, titre, texte });
  const chi = (chiffre, sous, titre, texte) => ({ chiffre, sous, titre, texte });
  const NOTE = 'Les vues de détail montrent la gamme RATIONAL, pas forcément ce modèle exact.';
  const emb = (l, p, h) => ({ l, p, h });

  const PRO = [['iCombi Pro XS 6-2/3', 20, 80], ['iCombi Pro 6-1/1', 30, 100], ['iCombi Pro 6-2/1', 60, 160], ['iCombi Pro 10-1/1', 80, 150], ['iCombi Pro 10-2/1', 150, 300], ['iCombi Pro 20-1/1', 150, 300]];
  const CLASSIC = [['iCombi Classic 6-1/1', 30, 100], ['iCombi Classic 6-2/1', 60, 160], ['iCombi Classic 10-1/1', 80, 150], ['iCombi Classic 10-2/1', 150, 300], ['iCombi Classic 20-1/1', 150, 300]];
  const IVARIO = [['iVario Pro 2-S', 50, 100], ['iVario Pro L', 100, 300]];
  const couverts = (gamme, depart, audela) => ({ gamme, depart, min: 20, max: 500, audela });
  const FOUR_PLUS = 'Au-delà de 300 couverts, on combine plusieurs appareils. Appelez-nous : nous dimensionnons la cuisson avec vous.';

  const VIDEO_PRO = {
    youtube: 'ji5ibDjsI80',
    poster: IMG + 'rational-video-icombi.jpg',
    alt: 'Four RATIONAL iCombi Pro et vapeur, image de présentation de la vidéo',
    intro: 'La prise en main de l’iCombi Pro, filmée par RATIONAL.',
  };
  const VIDEO_IVARIO = {
    youtube: 'W7_YvGktusU',
    poster: IMG + 'rational-video-ivario.jpg',
    alt: 'Cuisinier sur une RATIONAL iVario Pro, image de présentation de la vidéo',
    intro: 'La gamme iVario Pro présentée par RATIONAL.',
  };

  const Q_DELAI = { q: 'Quel est le délai ?', r: 'Comptez {delai} entre la commande et la livraison de l’appareil. La date de pose est confirmée sur votre devis.' };
  const Q_EAU = {
    q: 'Faut-il un adoucisseur d’eau ?',
    r: 'Dans notre région, oui : l’eau est dure, et c’est le traitement d’eau qui protège le générateur de vapeur. Le four se détartre seul, mais il ne faut pas lui laisser tout le travail. Nous mesurons votre eau et nous chiffrons ce qu’il faut sur le même devis.',
  };
  const qGaz = (kw, a, gaz) => ({
    q: 'Électrique ou gaz ?',
    r: `La version électrique demande ${kw} kW et une protection de ${a} A. La version gaz demande une arrivée de ${gaz} kW et une simple alimentation en 230 V. Elle coûte {ecart:1-0} de plus, au gaz naturel comme au propane. C’est votre installation qui décide : nous la regardons avant de commander.`,
  });
  const qPro = (pro, cla) => ({
    q: 'iCombi Pro ou iCombi Classic ?',
    r: `Même capacité, même puissance, même encombrement. L’iCombi Pro adapte seul la cuisson à la charge, garde 1 200 programmes et se nettoie en 9 programmes, dont un de 12 minutes. L’iCombi Classic se règle à la main, garde 100 programmes et a 4 programmes de nettoyage. Comptez {prix:${pro}} pour le Pro et {prix:${cla}} pour le Classic, en électrique.`,
  });

  const preparer = ({ kw, chauffe, a, gaz, kwg, poids, hauteur }) => [
    ['Électricité, version électrique', `Triphasé 400 V + neutre. Puissance ${kw} kW, protection ${a} A.`],
    ['Version gaz', `Gaz naturel ou propane, ${gaz} kW, raccord 3/4 de pouce. Électricité : 230 V, ${kwg} kW, protection 16 A.`],
    ['Eau', 'Arrivée d’eau 3/4 de pouce, pression de 1 à 6 bar.'],
    ['Évacuation', 'DN 50, en tuyau résistant à la chaleur.'],
    ['Extraction', 'Une hotte au-dessus du four, ou une hotte à condensation UltraVent sur un four électrique. À étudier selon votre cuisine.'],
    ['Emplacement', `${poids}. Laissez 50 mm sur les côtés, et 350 mm si un appareil chaud est à côté.${hauteur || ''}`],
  ];

  /** x : { ref, taille, gamme, niveaux, gn, demi, charge, min, max, l, p, h, poids:[e,g], emb } */
  const four = (x) => ({
    genre: 'm',
    titre: `Four mixte RATIONAL ${x.ref}`,
    gamme: `RATIONAL · ${x.niveaux} niveaux ${x.gn}`,
    noteGalerie: NOTE,
    cartesSous: 'Ce que le four change pour vous, d’après la documentation RATIONAL.',
    lieu: 'la cuisine',
    lotsTitre: 'Ce qui entre dans le four',
    lotsSous: 'Capacités publiées par RATIONAL.',
  });
  const VF = ['Électrique', 'Gaz naturel', 'Propane'];
  const cotes = (l, p, h, pe, pg, e) => [pe, pg, pg].map((poids) => ({ l, p, h, poids, emb: e }));
  const SUPPORT = { bloc: 'Le support qui va avec', ref: 'Soubassement iCombi', titre: 'Soubassements RATIONAL pour iCombi', sansPrix: true }; // le prix « dès » est celui du XS : trompeur ici

  return {
    // ----------------------------------------------------------------- iCombi Pro
    'iCombi Pro XS 6-2/3': {
      ...four({ ref: 'iCombi Pro XS 6-2/3', niveaux: 6, gn: 'GN 2/3' }),
      chiffres: [['65 cm', 'de large, 6 niveaux GN 2/3'], ['20 à 80', 'couverts par jour'], ['5,7 kW', 'en triphasé, 5,3 en 230 V']],
      galerie: [v.ecran, v.xsOuvert, v.xsHotte],
      couverts: couverts(PRO, 50, FOUR_PLUS),
      cartes: [
        img(v.xsHotte, 'Un vrai four mixte dans un coin de cuisine', 'Il tient sur 65 cm de large. Avec sa hotte à condensation, il s’installe même là où l’extraction manque.'),
        img(v.ecran, 'La même intelligence que les grands', 'Écran tactile de 10,1 pouces : vous choisissez la coloration et la cuisson, le four règle le reste.'),
        chi('230 V', 'possible, 25 A', 'Pas forcément de triphasé', 'Il se branche en 400 V avec 5,7 kW, ou en 230 V avec 5,3 kW.'),
        img(v.xsOuvert, 'Il se nettoie pendant que vous fermez', 'Neuf programmes automatiques, détartrage compris. Le plus rapide prend moins de 30 minutes.'),
      ],
      nePasFaire: 'il n’accepte pas les bacs GN 1/1, et nous le proposons en électrique seulement. Pour des bacs GN 1/1, le premier format est le {lien:iCombi Pro 6-1/1}.',
      video: VIDEO_PRO,
      enUneFois: [[6, 'niveaux GN 2/3'], ['20 kg', 'de chargement total au maximum']],
      cotes: [{ l: 655, p: 621, h: 594, poids: 62, emb: emb(900, 950, 770) }],
      preparer: [
        ['Électricité', 'Triphasé 400 V + neutre : 5,7 kW, protection 10 A. Ou 230 V monophasé : 5,3 kW, protection 25 A.'],
        ['Eau', 'Arrivée d’eau 3/4 de pouce, pression de 1 à 6 bar.'],
        ['Évacuation', 'DN 40, en tuyau résistant à la chaleur.'],
        ['Extraction', 'Une hotte existante, ou une hotte à condensation posée sur le four.'],
        ['Emplacement', 'Four de 62 kg, à poser sur un soubassement, un plan solide ou un support mural. Laissez 10 mm autour.'],
      ],
      associe: { ...SUPPORT, texte: 'Une version existe pour le XS, avec ou sans rangement pour les bacs. Le four est à bonne hauteur, les accessoires sous la main.' },
      questions: [
        { q: 'iCombi Pro XS ou iCombi Pro 6-1/1 ?', r: 'Le 6-1/1 reçoit des bacs GN 1/1 et sert 30 à 100 couverts par jour, contre 20 à 80 pour le XS. Il fait 85 cm de large au lieu de 65 et coûte {prix:iCombi Pro 6-1/1} au lieu de {prix:iCombi Pro XS 6-2/3}. Si la place le permet, le 6-1/1 laisse plus de marge.' },
        { q: 'Peut-on superposer deux XS ?', r: 'Oui, avec un {lien:Kit Combi-Duo}. Vous cuisez deux plats à deux réglages différents sur 65 cm de large.' },
        Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Pro 6-1/1': {
      ...four({ ref: 'iCombi Pro 6-1/1', niveaux: 6, gn: 'GN 1/1' }),
      chiffres: [['6', 'niveaux GN 1/1'], ['30 à 100', 'couverts par jour'], ['12 min', 'pour le nettoyage le plus court']],
      versions: VF,
      galerie: [v.ecran, v.douchette, v.duo],
      couverts: couverts(PRO, 70, FOUR_PLUS),
      cartes: [
        img(v.ecran, 'Vous choisissez le résultat, pas les réglages', 'Coloration, cuisson à cœur : le four adapte température, humidité et temps à ce que vous avez enfourné.'),
        chi('6', 'points de mesure dans la sonde à cœur', 'La viande sort comme prévu', 'La sonde corrige même un piquage mal placé. Le rôti est cuit au même point, quel que soit le cuisinier.'),
        img(v.douchette, 'Propre sans y passer la soirée', 'Neuf programmes de nettoyage, même la nuit. Une douchette intégrée pour les retouches.'),
        img(v.duo, 'Il grandit avec vous', 'Un second four se pose dessus : deux cuissons différentes sur 85 cm de large.'),
      ],
      nePasFaire: 'il ne remplace pas une friteuse ou une sauteuse pour les cuissons en cuve. Pour sauter, bouillir et frire, c’est la {lien:iVario Pro 2-S}.',
      video: VIDEO_PRO,
      enUneFois: [[6, 'niveaux GN 1/1'], [12, 'bacs GN 1/2'], ['30 kg', 'de chargement total au maximum'], ['40 × 60', 'cm, plaques boulangères, en option']],
      cotes: cotes(850, 842, 804, 101, 115, emb(935, 955, 960)),
      preparer: preparer({ kw: '10,8', a: 16, gaz: 13, kwg: '0,6', poids: 'Four de 101 kg en électrique, 115 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Le four se pose à la bonne hauteur, avec ou sans glissières pour ranger bacs et grilles.' },
      questions: [
        qPro('iCombi Pro 6-1/1', 'iCombi Classic 6-1/1'),
        { q: '6 ou 10 niveaux ?', barres: [['6-1/1', 6, '6 niveaux'], ['10-1/1', 10, '10 niveaux']], r: 'La largeur est la même, seule la hauteur change (804 ou 1 064 mm). Le {lien:iCombi Pro 10-1/1} sert 80 à 150 couverts par jour, pour {prix:iCombi Pro 10-1/1} au lieu de {prix:iCombi Pro 6-1/1}. Si vous dépassez souvent 80 couverts, prenez-le dès maintenant.' },
        qGaz('10,8', 16, 13), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Pro 10-1/1': {
      ...four({ ref: 'iCombi Pro 10-1/1', niveaux: 10, gn: 'GN 1/1' }),
      chiffres: [['10', 'niveaux GN 1/1'], ['80 à 150', 'couverts par jour'], ['12 min', 'pour le nettoyage le plus court']],
      versions: VF,
      galerie: [v.ecran, v.ouvert, v.carte, v.croissants],
      couverts: couverts(PRO, 120, FOUR_PLUS),
      cartes: [
        img(v.carte, 'Des plats différents, en même temps', 'Le four suit chaque niveau à part et vous prévient quand un bac est prêt. Idéal pendant le service.'),
        img(v.croissants, 'Dix niveaux, une seule couleur', 'Deux turbines brassent l’air dans les deux sens. Le haut et le bas dorent de la même façon.'),
        img(v.nettoyage, 'Un nettoyage entre deux services', 'En 12 minutes, l’enceinte repart propre. La nuit, un programme plus complet nettoie et détartre.'),
        chi('1 200', 'programmes enregistrables', 'Vos recettes restent dans la maison', 'Vous les créez à l’écran, puis vous les envoyez à un autre four par clé USB ou en Wi-Fi.'),
      ],
      nePasFaire: 'il ne tient pas sur une simple prise : 18,9 kW en triphasé, ou une arrivée de gaz. L’installation électrique se vérifie en premier.',
      video: VIDEO_PRO,
      enUneFois: [[10, 'niveaux GN 1/1'], [20, 'bacs GN 1/2'], ['45 kg', 'de chargement total au maximum'], ['40 × 60', 'cm, plaques boulangères, en option']],
      cotes: cotes(850, 842, 1064, 130, 150, emb(935, 955, 1250)),
      preparer: preparer({ kw: '18,9', a: 32, gaz: 22, kwg: '0,9', poids: 'Four de 130 kg en électrique, 150 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Avec un soubassement RATIONAL, le niveau du haut reste sous 1,60 m : on enfourne sans lever les bras.' },
      questions: [
        qPro('iCombi Pro 10-1/1', 'iCombi Classic 10-1/1'),
        { q: 'Un 10-1/1 ou deux 6-1/1 superposés ?', r: 'Deux 6-1/1 permettent deux cuissons à deux réglages en même temps, et la cuisine tourne encore si l’un s’arrête. Un seul 10-1/1 coûte moins cher : {prix:iCombi Pro 10-1/1}, contre deux fois {prix:iCombi Pro 6-1/1} plus le {lien:Kit Combi-Duo}.' },
        qGaz('18,9', 32, 22), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Pro 6-2/1': {
      ...four({ ref: 'iCombi Pro 6-2/1', niveaux: 6, gn: 'GN 2/1' }),
      chiffres: [['12', 'bacs GN 1/1 sur 6 niveaux'], ['60 à 160', 'couverts par jour'], ['80 cm', 'de haut seulement']],
      versions: VF,
      galerie: [v.ecran, v.steaks, v.douchette],
      couverts: couverts(PRO, 100, FOUR_PLUS),
      cartes: [
        chi('2 × 1/1', 'par niveau', 'De la surface, sans monter', 'Chaque niveau reçoit un grand plat GN 2/1 ou deux bacs côte à côte. Pratique sous un plafond bas.'),
        img(v.steaks, 'Une charge pleine, une cuisson égale', 'Le four mesure la quantité enfournée et ajuste seul la durée. Pas de pièces trop cuites sur les bords.'),
        img(v.ecran, 'Une équipe tournante s’y retrouve', 'Images claires, plus de 55 langues, accès par utilisateur : le remplaçant du week-end sait s’en servir.'),
        img(v.douchette, 'L’entretien ne repose sur personne', 'Le four indique le programme de nettoyage et la quantité de produit à mettre.'),
      ],
      nePasFaire: 'il ne passe pas partout : 1 072 mm de large et 1 042 mm de profondeur. Vérifiez les portes et les couloirs.',
      video: VIDEO_PRO,
      enUneFois: [[6, 'niveaux GN 2/1'], [12, 'bacs GN 1/1'], ['60 kg', 'de chargement total au maximum']],
      porteDepart: 1200, porteMax: 1500,
      cotes: cotes(1072, 1042, 804, 135, 151, emb(1175, 1155, 960)),
      preparer: preparer({ kw: '22,4', a: 35, gaz: 28, kwg: '0,9', poids: 'Four de 135 kg en électrique, 151 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Une version est prévue pour les fours 6-2/1 et 10-2/1, avec ou sans glissières de rangement.' },
      questions: [
        qPro('iCombi Pro 6-2/1', 'iCombi Classic 6-2/1'),
        { q: '6-2/1 ou 10-1/1 ?', r: 'Le 6-2/1 cuit 12 bacs GN 1/1 et accepte les grandes pièces. Le {lien:iCombi Pro 10-1/1} en cuit 10, dans 85 cm de large au lieu de 107. Il coûte {prix:iCombi Pro 10-1/1} au lieu de {prix:iCombi Pro 6-2/1}. Si vous ne faites pas de grosses pièces, le 10-1/1 prend moins de place.' },
        qGaz('22,4', 35, 28), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Pro 10-2/1': {
      ...four({ ref: 'iCombi Pro 10-2/1', niveaux: 10, gn: 'GN 2/1' }),
      chiffres: [['20', 'bacs GN 1/1 sur 10 niveaux'], ['150 à 300', 'couverts par jour'], ['90 kg', 'de chargement total']],
      versions: VF,
      galerie: [v.ecran, v.volaille, v.ouvert],
      couverts: couverts(PRO, 200, FOUR_PLUS),
      cartes: [
        img(v.volaille, 'Le plat du jour en une fournée', 'Jusqu’à 90 kg d’aliments à la fois. La sonde arrête la cuisson quand le cœur est à la bonne température.'),
        img(v.legumes, 'La garniture garde sa couleur', 'Le générateur de vapeur travaille aussi sous 100 °C : légumes et poissons ne se dessèchent pas.'),
        chi('HACCP', 'données enregistrées', 'La preuve est déjà faite', 'Les températures sont mémorisées et sortent sur clé USB, ou en ligne avec ConnectedCooking.'),
        chi('9', 'programmes de nettoyage', 'La nuit, il s’occupe de lui', 'Nettoyage et détartrage se font sans surveillance. Le matin, l’enceinte est prête.'),
      ],
      nePasFaire: 'il ne se charge pas au chariot de série. Pour enfourner d’un seul geste, regardez le {lien:iCombi Pro 20-1/1}.',
      video: VIDEO_PRO,
      enUneFois: [[10, 'niveaux GN 2/1'], [20, 'bacs GN 1/1'], ['90 kg', 'de chargement total au maximum']],
      porteDepart: 1200, porteMax: 1500,
      cotes: cotes(1072, 1042, 1064, 173, 192, emb(1175, 1155, 1250)),
      preparer: preparer({ kw: '37,4', a: 63, gaz: 40, kwg: '1,5', poids: 'Four de 173 kg en électrique, 192 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Le soubassement grand format porte le four et range les bacs GN dessous.' },
      questions: [
        qPro('iCombi Pro 10-2/1', 'iCombi Classic 10-2/1'),
        { q: '10-2/1 ou 20-1/1 ?', r: 'Les deux cuisent 20 bacs GN 1/1 et servent 150 à 300 couverts par jour. Le {lien:iCombi Pro 20-1/1} se charge au chariot et prend moins de largeur (877 mm au lieu de 1 072), pour {prix:iCombi Pro 20-1/1} au lieu de {prix:iCombi Pro 10-2/1}. Le 10-2/1 accepte les grands plats GN 2/1.' },
        qGaz('37,4', 63, 40), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Pro 20-1/1': {
      ...four({ ref: 'iCombi Pro 20-1/1', niveaux: 20, gn: 'GN 1/1' }),
      chiffres: [['20', 'niveaux GN 1/1 sur chariot'], ['150 à 300', 'couverts par jour'], ['90 kg', 'de chargement total']],
      versions: VF,
      galerie: [v.ecran, v.chariot, v.assiettes],
      couverts: couverts(PRO, 250, FOUR_PLUS),
      cartes: [
        img(v.chariot, 'Vingt niveaux d’un seul geste', 'Vous préparez le chariot pendant la cuisson précédente. Il entre, il sort, et file en cellule ou en salle.'),
        img(v.assiettes, 'Le banquet part à l’heure', 'Les assiettes dressées à l’avance remontent en température au dernier moment.'),
        chi('88 cm', 'de large au sol', 'Beaucoup de volume, peu de place', 'La capacité d’un four de cuisine centrale, dans la largeur d’un four de restaurant.'),
        img(v.legumes, 'La planification est faite pour vous', 'L’iProductionManager indique quoi cuire ensemble et dans quel ordre, pour gagner du temps ou de l’énergie.'),
      ],
      nePasFaire: 'il ne se pose pas sur un plan : c’est un four au sol de 1 872 mm de haut et 245 kg. Le passage se prépare.',
      video: VIDEO_PRO,
      enUneFois: [[20, 'niveaux GN 1/1'], [40, 'bacs GN 1/2'], ['90 kg', 'de chargement total au maximum']],
      porteDepart: 1000,
      cotes: cotes(877, 913, 1872, 245, 267, emb(1008, 1013, 2043)),
      preparer: preparer({ kw: '37,2', a: 63, gaz: 42, kwg: '1,3', poids: 'Four de 245 kg en électrique, 267 kg au gaz', hauteur: ' Hauteur : 1 872 mm.' }),
      associe: { bloc: 'La sauteuse qui complète', ref: 'iVario Pro L', titre: 'Sauteuse multifonction iVario Pro L, 100 litres', texte: 'Le four rôtit et cuit à la vapeur, l’iVario saute, mijote et frit. Ensemble, ils remplacent presque toute la ligne de cuisson.' },
      questions: [
        qPro('iCombi Pro 20-1/1', 'iCombi Classic 20-1/1'),
        { q: 'Un 20-1/1 ou deux 10-1/1 ?', r: 'Deux {lien:iCombi Pro 10-1/1} coûtent deux fois {prix:iCombi Pro 10-1/1} et donnent deux cuissons indépendantes. Un 20-1/1 coûte {prix:iCombi Pro 20-1/1} et se charge au chariot. Pour des banquets et des grosses fournées, le chariot fait gagner du temps ; à la carte, deux fours sont plus souples.' },
        qGaz('37,2', 63, 42), Q_EAU, Q_DELAI,
      ],
    },

    // ------------------------------------------------------------- iCombi Classic
    'iCombi Classic 6-1/1': {
      ...four({ ref: 'iCombi Classic 6-1/1', niveaux: 6, gn: 'GN 1/1' }),
      chiffres: [['6', 'niveaux GN 1/1'], ['30 à 100', 'couverts par jour'], ['100', 'programmes enregistrables']],
      versions: VF,
      galerie: [v.cEcran, v.cVapeur],
      couverts: couverts(CLASSIC, 70, FOUR_PLUS),
      cartes: [
        img(v.cEcran, 'C’est vous qui cuisinez', 'Une molette, quelques touches : vous réglez la température, le temps et l’humidité. Le four tient la consigne.'),
        chi('10 %', 'le pas de réglage de l’humidité', 'Croustillant ou moelleux, au choix', 'L’humidité se règle par pas de 10 %. Le four la mesure et la corrige pendant toute la cuisson.'),
        img(v.cVapeur, 'Une vraie vapeur, même à 70 °C', 'Le générateur de vapeur donne une vapeur saturée à basse température, pour les poissons et les terrines.'),
        chi('4', 'programmes de nettoyage', 'Il se lave seul, la nuit', 'Une pastille, un programme, et le générateur de vapeur est détartré en même temps.'),
      ],
      nePasFaire: 'il ne choisit pas la cuisson à votre place et sa sonde à cœur est en option. Pour des cuissons assistées, voyez l’{lien:iCombi Pro 6-1/1}.',
      enUneFois: [[6, 'niveaux GN 1/1'], [12, 'bacs GN 1/2'], ['30 kg', 'de chargement total au maximum'], ['40 × 60', 'cm, plaques boulangères, en option']],
      cotes: cotes(850, 842, 804, 95, 110, emb(935, 955, 960)),
      preparer: preparer({ kw: '10,8', a: 16, gaz: 13, kwg: '0,6', poids: 'Four de 95 kg en électrique, 110 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Les mêmes soubassements que l’iCombi Pro : à pieds, ou avec des glissières pour les bacs.' },
      questions: [
        qPro('iCombi Pro 6-1/1', 'iCombi Classic 6-1/1'),
        { q: 'Le Classic suffit-il pour mon restaurant ?', r: 'Oui, si votre équipe maîtrise ses cuissons et change peu. Si les cuisiniers tournent, ou si vous enfournez des plats différents en même temps, l’iCombi Pro vous évitera des erreurs. L’écart de prix est de {prix:iCombi Classic 6-1/1} à {prix:iCombi Pro 6-1/1}.' },
        qGaz('10,8', 16, 13), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Classic 10-1/1': {
      ...four({ ref: 'iCombi Classic 10-1/1', niveaux: 10, gn: 'GN 1/1' }),
      chiffres: [['10', 'niveaux GN 1/1'], ['80 à 150', 'couverts par jour'], ['100', 'programmes enregistrables']],
      versions: VF,
      galerie: [v.cEcran, v.cFour, v.cVapeur],
      couverts: couverts(CLASSIC, 120, FOUR_PLUS),
      cartes: [
        img(v.cFour, 'Dix niveaux, sans fioritures', 'La capacité et la puissance d’un iCombi Pro, avec une commande manuelle. Du solide pour une production régulière.'),
        img(v.cEcran, 'On voit ce qu’on règle', 'Un écran couleur affiche la consigne et la valeur réelle. Vous corrigez en cours de cuisson, sans l’arrêter.'),
        chi('300 °C', 'en air pulsé', 'Rôtir, griller, cuire à la vapeur', 'Vapeur de 30 à 130 °C, air pulsé jusqu’à 300 °C, ou les deux ensemble.'),
        chi('100', 'programmes de 12 étapes', 'Vos recettes, toujours pareilles', 'Vous enregistrez vos cuissons et vous les copiez sur un autre four avec une clé USB.'),
      ],
      nePasFaire: 'il ne suit pas chaque niveau séparément. Pour des chargements mixtes pendant le service, l’{lien:iCombi Pro 10-1/1} est mieux armé.',
      enUneFois: [[10, 'niveaux GN 1/1'], [20, 'bacs GN 1/2'], ['45 kg', 'de chargement total au maximum'], ['40 × 60', 'cm, plaques boulangères, en option']],
      cotes: cotes(850, 842, 1064, 123, 143, emb(935, 955, 1250)),
      preparer: preparer({ kw: '18,9', a: 32, gaz: 22, kwg: '0,9', poids: 'Four de 123 kg en électrique, 143 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Il met le four à hauteur et garde le niveau du haut sous 1,60 m, pour enfourner en sécurité.' },
      questions: [
        qPro('iCombi Pro 10-1/1', 'iCombi Classic 10-1/1'),
        { q: '6 ou 10 niveaux ?', barres: [['6-1/1', 6, '6 niveaux'], ['10-1/1', 10, '10 niveaux']], r: 'Même largeur, 26 cm de plus en hauteur. Le 10-1/1 coûte {prix:iCombi Classic 10-1/1}, le {lien:iCombi Classic 6-1/1} {prix:iCombi Classic 6-1/1}. À partir de 80 couverts par jour, le 10 niveaux évite d’enchaîner les fournées.' },
        qGaz('18,9', 32, 22), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Classic 6-2/1': {
      ...four({ ref: 'iCombi Classic 6-2/1', niveaux: 6, gn: 'GN 2/1' }),
      chiffres: [['12', 'bacs GN 1/1 sur 6 niveaux'], ['60 à 160', 'couverts par jour'], ['80 cm', 'de haut seulement']],
      versions: VF,
      galerie: [v.cEcran, v.cVapeur],
      couverts: couverts(CLASSIC, 100, FOUR_PLUS),
      cartes: [
        chi('GN 2/1', 'à chaque niveau', 'Pour les grands plats de collectivité', 'Un gratin entier ou deux bacs côte à côte : vous enfournez dans le plat de service.'),
        img(v.cEcran, 'Une commande que l’équipe connaît déjà', 'Mode, température, temps : la logique d’un four mixte classique, avec un affichage net.'),
        chi('60 kg', 'de chargement total', 'De quoi nourrir une école', 'RATIONAL donne 60 à 160 couverts par jour pour ce format.'),
        img(v.cVapeur, 'Des légumes qui restent verts', 'La vapeur saturée cuit vite et garde la couleur, même quand le four est plein.'),
      ],
      nePasFaire: 'il ne se glisse pas dans une ligne étroite : comptez 1 072 mm de large et 1 042 mm de profondeur.',
      enUneFois: [[6, 'niveaux GN 2/1'], [12, 'bacs GN 1/1'], ['60 kg', 'de chargement total au maximum']],
      porteDepart: 1200, porteMax: 1500,
      cotes: cotes(1072, 1042, 804, 128, 147, emb(1175, 1155, 960)),
      preparer: preparer({ kw: '22,4', a: 35, gaz: 28, kwg: '0,9', poids: 'Four de 128 kg en électrique, 147 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Prenez la version grand format, prévue pour les 6-2/1 et 10-2/1.' },
      questions: [
        qPro('iCombi Pro 6-2/1', 'iCombi Classic 6-2/1'),
        { q: '6-2/1 ou 10-2/1 ?', barres: [['6-2/1', 12, '12 bacs'], ['10-2/1', 20, '20 bacs']], r: 'Le {lien:iCombi Classic 10-2/1} cuit 20 bacs GN 1/1 au lieu de 12, pour {prix:iCombi Classic 10-2/1} au lieu de {prix:iCombi Classic 6-2/1}. L’emprise au sol est la même, mais il demande 63 A au lieu de 35 A.' },
        qGaz('22,4', 35, 28), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Classic 10-2/1': {
      ...four({ ref: 'iCombi Classic 10-2/1', niveaux: 10, gn: 'GN 2/1' }),
      chiffres: [['20', 'bacs GN 1/1 sur 10 niveaux'], ['150 à 300', 'couverts par jour'], ['90 kg', 'de chargement total']],
      versions: VF,
      galerie: [v.cEcran, v.cVapeur],
      couverts: couverts(CLASSIC, 200, FOUR_PLUS),
      cartes: [
        chi('20', 'bacs GN 1/1 par fournée', 'Une production de cuisine centrale', 'Dix niveaux doubles, pour des recettes que vous connaissez et que vous répétez.'),
        img(v.cEcran, 'Un réglage, une fournée, un résultat', 'Pas de menu à parcourir. Le chef règle, le four répète.'),
        chi('5', 'vitesses de ventilation', 'Du soufflé au rôti', 'Vous ralentissez l’air pour une pâtisserie fragile, vous l’accélérez pour une viande.'),
        img(v.cVapeur, 'Une humidité qui se pilote', 'Le système ClimaPlus mesure l’humidité et la retire quand il faut du croustillant.'),
      ],
      nePasFaire: 'il ne planifie pas la production. Si vous jonglez avec beaucoup de recettes, l’{lien:iCombi Pro 10-2/1} vous organise les fournées.',
      enUneFois: [[10, 'niveaux GN 2/1'], [20, 'bacs GN 1/1'], ['90 kg', 'de chargement total au maximum']],
      porteDepart: 1200, porteMax: 1500,
      cotes: cotes(1072, 1042, 1064, 165, 187, emb(1175, 1155, 1250)),
      preparer: preparer({ kw: '37,4', a: 63, gaz: 40, kwg: '1,5', poids: 'Four de 165 kg en électrique, 187 kg au gaz' }),
      associe: { ...SUPPORT, texte: 'Le modèle grand format supporte le four plein et range vos bacs GN 2/1.' },
      questions: [
        qPro('iCombi Pro 10-2/1', 'iCombi Classic 10-2/1'),
        { q: '10-2/1 ou 20-1/1 ?', r: 'Même capacité : 20 bacs GN 1/1. Le {lien:iCombi Classic 20-1/1} se charge au chariot, pour {prix:iCombi Classic 20-1/1}. Le 10-2/1 se pose sur un soubassement et accepte les plats GN 2/1, pour {prix:iCombi Classic 10-2/1}.' },
        qGaz('37,4', 63, 40), Q_EAU, Q_DELAI,
      ],
    },

    'iCombi Classic 20-1/1': {
      ...four({ ref: 'iCombi Classic 20-1/1', niveaux: 20, gn: 'GN 1/1' }),
      chiffres: [['20', 'niveaux GN 1/1 sur chariot'], ['150 à 300', 'couverts par jour'], ['90 kg', 'de chargement total']],
      versions: VF,
      galerie: [v.cEcran, v.cVapeur],
      couverts: couverts(CLASSIC, 250, FOUR_PLUS),
      cartes: [
        chi('1', 'chariot, vingt niveaux', 'On enfourne en une fois', 'Le chariot se prépare à froid, entre dans le four et ressort vers la cellule ou la distribution.'),
        img(v.cEcran, 'La main du chef, à grande échelle', 'Vous réglez la cuisson comme sur un petit four. Le résultat est le même du premier au dernier niveau.'),
        chi('88 cm', 'de large', 'Il se loge entre deux meubles', 'Un four de grande capacité qui occupe moins d’un mètre de mur.'),
        img(v.cVapeur, 'Prêt pour la liaison froide', 'Cuissons régulières, températures enregistrées pour votre dossier HACCP, export sur clé USB.'),
      ],
      nePasFaire: 'il ne passe pas sous une porte basse : 1 872 mm de haut, 2 043 mm emballé. Et il pèse 246 kg.',
      enUneFois: [[20, 'niveaux GN 1/1'], [40, 'bacs GN 1/2'], ['90 kg', 'de chargement total au maximum']],
      porteDepart: 1000,
      cotes: cotes(877, 913, 1872, 246, 267, emb(1008, 1013, 2043)),
      preparer: preparer({ kw: '37,2', a: 63, gaz: 42, kwg: '1,3', poids: 'Four de 246 kg en électrique, 267 kg au gaz', hauteur: ' Hauteur : 1 872 mm.' }),
      associe: { bloc: 'La sauteuse qui complète', ref: 'iVario Pro L', titre: 'Sauteuse multifonction iVario Pro L, 100 litres', texte: 'Pour les sauces, les ragoûts et les pâtes que le four ne fait pas. Une cuve de 100 litres.' },
      questions: [
        qPro('iCombi Pro 20-1/1', 'iCombi Classic 20-1/1'),
        qGaz('37,2', 63, 42), Q_EAU, Q_DELAI,
      ],
    },

    // ---------------------------------------------------------------- iVario Pro
    'iVario Pro 2-S': {
      titre: 'Sauteuse multifonction RATIONAL iVario Pro 2-S, 2 × 25 litres',
      gamme: 'RATIONAL · 2 cuves indépendantes',
      chiffres: [['2 × 25 L', 'deux cuves indépendantes'], ['50 à 100', 'couverts par jour'], ['90 s', 'pour monter à 200 °C']],
      versions: ['Standard', 'Avec cuisson sous pression'],
      galerie: [v.cuisine, v.zones, v.eau, v.iTable],
      noteGalerie: NOTE,
      couverts: couverts(IVARIO, 70, 'Au-delà de 300 couverts, il faut une cuve plus grande ou plusieurs appareils. Appelez-nous.'),
      cartesSous: 'Ce que la sauteuse change pour vous, d’après la documentation RATIONAL.',
      cartes: [
        img(v.cuisine, 'Deux cuves, deux cuissons', 'À gauche des crevettes saisies, à droite des pâtes sautées. Chaque cuve a sa température et son programme.'),
        img(v.zones, 'Le fond se partage en zones', 'Vous chauffez seulement la partie utile, à la température voulue. Deux cuves deviennent quatre petits feux.'),
        img(v.eau, 'L’eau arrive au litre près', 'Vous demandez la quantité à l’écran, la cuve se remplit seule. Plus de casseroles à porter.'),
        img(v.lavage, 'La cuve se vide par le fond', 'Un coup de douchette et l’eau part directement à l’évacuation. Pas de basculement, pas de caniveau au sol.'),
      ],
      nePasFaire: 'elle ne rôtit pas et ne cuit pas à la vapeur sur plusieurs niveaux. Pour cela, il faut un four mixte à côté : l’{lien:iCombi Pro 6-1/1} ou le 10-1/1.',
      video: VIDEO_IVARIO,
      lotsTitre: 'Ce que fait une cuve de 25 litres',
      lotsSous: 'Exemples publiés par RATIONAL, sans cuisson sous pression.',
      enUneFois: [['7 kg', 'de viande saisie pour un ragoût, en 5 min'], ['25 kg', 'de bœuf bourguignon, en 188 min'], ['12 kg', 'de pommes de terre, en 43 min'], ['7 kg', 'de pois chiches trempés, en 65 min']],
      lieu: 'la cuisine',
      porteDepart: 1000,
      cotes: [134, 157].map((poids) => ({ l: 1100, p: 938, h: 485, poids })),
      preparer: [
        ['Électricité', 'Triphasé 400 V + neutre. Puissance 21 kW, protection 32 A.'],
        ['Eau', 'Arrivée d’eau froide 3/4 de pouce, pression de 1,5 à 6 bar.'],
        ['Évacuation', 'DN 40. Pas besoin de caniveau de sol.'],
        ['Extraction', 'RATIONAL conseille un débit de 1 266 m³/h pour un appareil qui n’est pas contre un mur. À étudier avec votre hotte.'],
        ['Emplacement', 'Sur un plan solide ou un soubassement. Appareil de 134 kg, 157 kg avec la cuisson sous pression.'],
        ['Distances', 'Gardez 50 cm avec un appareil chaud, et 90 cm avec un point d’eau ouvert si vous l’utilisez en friteuse.'],
      ],
      associe: { bloc: 'Le four qui va avec', ref: 'iCombi Pro 10-1/1', titre: 'Four mixte RATIONAL iCombi Pro 10-1/1', texte: 'La sauteuse saisit, bouillit et frit ; le four rôtit, gratine et cuit à la vapeur. À deux, ils couvrent la carte.' },
      questions: [
        { q: 'La cuisson sous pression vaut-elle le coup ?', r: 'Pour les plats mijotés, oui : RATIONAL annonce 102 minutes au lieu de 188 pour un bœuf bourguignon. L’option coûte {ecart} de plus. Si votre carte est faite de cuissons rapides, la version standard suffit.' },
        { q: 'Que remplace-t-elle vraiment ?', r: 'Une sauteuse, une marmite, une friteuse, un bain-marie et une partie des feux. Dites-nous ce que vous cuisinez : nous vous disons ce que vous pouvez retirer de votre ligne, et ce qu’il vaut mieux garder.' },
        { q: 'iVario Pro 2-S ou iVario Pro L ?', r: 'La 2-S fait deux cuissons différentes en même temps : c’est celle d’un restaurant. La {lien:iVario Pro L} a une seule cuve de 100 litres : c’est celle d’une collectivité. Comptez {prix:iVario Pro 2-S} pour l’une et {prix:iVario Pro L} pour l’autre.' },
        Q_DELAI,
      ],
    },

    'iVario Pro L': {
      titre: 'Sauteuse multifonction RATIONAL iVario Pro L, 100 litres',
      gamme: 'RATIONAL · 1 cuve de 100 litres',
      chiffres: [['100 L', 'de cuve, 39 dm² de fond'], ['100 à 300', 'couverts par jour'], ['4', 'zones de chauffe au maximum']],
      versions: ['Standard', 'Standard, sous pression', 'Sur soubassement', 'Sur soubassement, sous pression'],
      galerie: [v.iOuvert, v.zones, v.eau, v.lavage],
      noteGalerie: NOTE,
      couverts: couverts(IVARIO, 180, 'Au-delà de 300 couverts, il faut une cuve plus grande ou plusieurs appareils. Appelez-nous.'),
      cartesSous: 'Ce que la sauteuse change pour vous, d’après la documentation RATIONAL.',
      cartes: [
        img(v.iOuvert, 'Des paniers qui remontent tout seuls', 'Pâtes, riz, frites : à la fin du temps, les paniers sortent de l’eau ou de l’huile. Rien ne colle, rien ne brûle.'),
        chi('80 kg', 'de bœuf bourguignon à la fois', 'Le mijoté du jour en une cuve', 'La cuisson se lance le soir et se fait la nuit, sans surveillance.'),
        img(v.zones, 'Grande cuve, petites quantités', 'Une partie du fond suffit pour un petit volume. Les zones inutiles ne chauffent pas.'),
        img(v.lavage, 'Nettoyée entre deux plats', 'Les aliments accrochent peu et la vidange est dans la cuve. On passe vite de la sauce aux pâtes.'),
      ],
      nePasFaire: 'elle ne fait pas deux cuissons aussi indépendantes qu’avec deux cuves. Pour une carte variée, regardez la {lien:iVario Pro 2-S}.',
      video: VIDEO_IVARIO,
      lotsTitre: 'Ce que fait la cuve de 100 litres',
      lotsSous: 'Exemples publiés par RATIONAL, sans cuisson sous pression.',
      enUneFois: [['15 kg', 'de viande saisie pour un ragoût, en 5 min'], ['80 kg', 'de bœuf bourguignon, en 188 min'], ['45 kg', 'de pommes de terre, en 43 min'], ['20 kg', 'de pois chiches trempés, en 65 min']],
      lieu: 'la cuisine',
      porteDepart: 1000,
      cotes: [[608, 196], [608, 215], [1078, 216], [1078, 235]].map(([h, poids]) => ({ l: 1030, p: 894, h, poids })),
      preparer: [
        ['Électricité', 'Triphasé 400 V + neutre. Puissance 27 kW, protection 40 A. Une option réduit la puissance à 21 kW et 32 A.'],
        ['Eau', 'Arrivée d’eau froide 3/4 de pouce, pression de 1,5 à 6 bar.'],
        ['Évacuation', 'DN 50. La cuve se vide sans basculer.'],
        ['Extraction', 'RATIONAL conseille un débit de 1 628 m³/h pour un appareil qui n’est pas contre un mur. À étudier avec votre hotte.'],
        ['Emplacement', 'Appareil de 196 à 235 kg selon la version. Hauteur sur soubassement : 1 078 mm, 1 735 mm couvercle ouvert.'],
        ['Distances', 'Gardez 50 cm avec un appareil chaud, et 90 cm avec un point d’eau ouvert si vous l’utilisez en friteuse.'],
      ],
      associe: { bloc: 'Le four qui va avec', ref: 'iCombi Pro 20-1/1', titre: 'Four mixte RATIONAL iCombi Pro 20-1/1', texte: 'Le même niveau de production : 150 à 300 couverts par jour, avec un chargement au chariot.' },
      questions: [
        { q: 'La cuisson sous pression est-elle utile ?', r: 'Elle réduit nettement les cuissons longues : 102 minutes au lieu de 188 pour un bœuf bourguignon, 34 au lieu de 43 pour des pommes de terre, d’après RATIONAL. Elle coûte {ecart:1-0} de plus.' },
        { q: 'Avec ou sans soubassement ?', r: 'La version sur soubassement arrive à la bonne hauteur, prête à travailler. Elle coûte {ecart:2-0} de plus. La version standard se pose sur un support prévu dans votre plan. Nous choisissons avec vous au moment du relevé.' },
        { q: 'Peut-elle remplacer une marmite et une sauteuse basculante ?', r: 'Oui, dans la plupart des cuisines : elle saisit, mijote, bouillit et frit dans la même cuve. Comme elle ne bascule pas, il n’y a ni caniveau à créer, ni risque de brûlure à la vidange.' },
        Q_DELAI,
      ],
    },
  };
};

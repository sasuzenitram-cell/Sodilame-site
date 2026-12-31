// Fiches illustrées des sèche-linge Miele. Chiffres : fiches officielles Miele de
// chaque version, lues le 31/12/2026. Miele n'imprime la consommation par kilo
// que pour certains modèles : les autres (910, 914, 918, versions gaz) n'ont pas
// de calculateur, on ne déduit jamais un chiffre d'un modèle voisin.
export const secheLingeMiele = ({ IMG, NOTE, fr, vue, carte, carteImg, emb, Q_DELAI }) => {
  const v = {
    benchmark: { src: IMG + 'miele-ecran-benchmark.jpg', alt: 'Bandeau de commande à sélecteur d’un sèche-linge Miele Professional' },
    selectSl: { src: IMG + 'miele-ecran-select-sechoir.jpg', alt: 'Sèche-linge Miele Professional à commande M Select, vu de trois quarts' },
    smartbiz: { src: IMG + 'miele-ecran-smartbiz.jpg', alt: 'Sélecteur et afficheur d’un appareil Miele SmartBiz' },
    filtre: { src: IMG + 'miele-filtre.jpg', alt: 'Filtre à peluches sorti de sa trappe, sur un sèche-linge Miele Professional' },
    buanderie: { src: IMG + 'miele-buanderie.jpg', alt: 'Lave-linge et sèche-linge Miele Professional côte à côte dans une buanderie' },
  };
  const NOTE_COUT = 'Calcul : consommation au kilo publiée par Miele × charge complète. Votre consommation dépend de l’essorage du linge.';

  /** x : { ref, kg, tambour, gamme, fs, min, kwhKg?, fs2? } */
  const socle = (x, troisieme) => ({
    genre: 'm',
    titre: `Sèche-linge professionnel Miele ${x.ref}, ${x.kg} kg`,
    gamme: `Miele Professional · gamme ${x.gamme}`,
    chiffres: [
      [`${x.kg} kg`, `par charge, tambour de ${x.tambour} L`],
      [`${x.min} min`, 'le séchage d’une charge'],
      troisieme,
    ],
    noteGalerie: NOTE,
    journee: {
      kg: x.kg, minutes: x.min, cycles: 6, max: 12,
      phrase: 'Réglez le nombre de séchages que fait votre établissement dans une journée.',
      curseur: 'Séchages par jour', quantite: 'Linge séché par jour', temps: 'Temps de séchage',
      note: 'Le bon réflexe : un séchoir qui prend toute la charge du lave-linge. Dites-nous votre volume de linge, nous dimensionnons les deux ensemble.',
    },
    ...(x.kwhKg
      ? {
          passage: 'séchage',
          cycles: [['Charge complète', null, x.kwhKg * x.kg]],
          sourceCycles: `${fr(x.kwhKg, 2)} kWh par kilo de linge, fiche technique Miele ${x.ref}, numéro de matériel ${x.fs}`,
          noteCout: NOTE_COUT,
        }
      : {}),
    lotsTitre: 'Ce que vous séchez en une fois',
    associe: undefined,
  });
  const CYCLES_40 = ['40 000', 'cycles de séchage, durée de vie annoncée par Miele'];
  const evap = (n) => [`${fr(n, 1)} L/h`, 'd’eau évaporée au maximum'];
  const lots = (t, s, c, o) => [[t, 'torchons de 22 g'], [s, 'serpillières coton de 40 cm'], [c, c > 1 ? 'couettes synthétiques' : 'couette synthétique'], [o, 'oreillers synthétiques']];

  const AIR = ['Air', 'Le séchoir rejette l’air humide dehors : il faut une gaine vers l’extérieur et une entrée d’air dans le local. Nous les dimensionnons au relevé.'];
  const EAU = ['Eau', 'Aucun raccordement à l’eau.'];
  const sol = (n, kg, poids) => ['Sol', `Charge au sol de ${n} N, soit environ ${kg} kg. Machine de ${poids}, à poser de niveau.`];
  const elec = (kw, chauffe, a) => ['Électricité', `Triphasé 400 V + neutre. Puissance totale ${kw} kW, dont ${chauffe} kW de chauffage. Protection ${a} A.`];
  const elecGaz = (kw, chauffe, a, gaz, kwg, volt = '230 V monophasé') => [
    ['Électricité, version électrique', `Triphasé 400 V + neutre. Puissance totale ${kw} kW, dont ${chauffe} kW de chauffage. Protection ${a} A.`],
    ['Électricité, version gaz', `${volt} : ${kwg} kW, protection 10 A.`],
    ['Gaz', `Puissance ${gaz} kW. Nous vérifions votre type de gaz et votre arrivée avant la commande.`],
  ];
  const chaleur = (n) => ['Ventilation', `L’appareil dégage ${n} MJ de chaleur par heure dans la pièce : la buanderie doit être aérée.`];

  const Q_TCR = (liste) => ({
    q: 'Minuterie, sonde d’humidité ou libre-service ?',
    r: `${liste.includes('TOP') ? 'TOP : vous réglez une durée, c’est la version la plus simple. ' : ''}ROP : une sonde mesure l’humidité et arrête le séchage quand le linge est sec, ce qui évite de sécher pour rien. COP : la version pour les laveries en libre-service, prévue pour un monnayeur.${liste.includes('TOP') ? ' Entre TOP et ROP, comptez {ecart:2-0} d’écart.' : ' Comptez {ecart:1-0} de plus pour la version ROP.'}`,
  });
  const qGaz = (minE, minG, gaz, fin) => ({
    q: 'Électrique ou gaz ?',
    r: `Les temps de séchage sont proches : ${minE} minutes en électrique, ${minG} au gaz. ${fin} Au gaz, il faut une arrivée de ${gaz} kW, et l’appareil coûte {ecart:2-0} de plus que l’électrique gris.`,
  });
  const qGaz2 = (minE, minG, gaz, fin) => ({
    q: 'Électrique ou gaz ?',
    r: `Comptez ${minE} minutes de séchage en électrique et ${minG} au gaz. ${fin} La version gaz demande une arrivée de ${gaz} kW et coûte {ecart} de plus.`,
  });

  const cotes8 = (p1, p2, a, b, c, d) => [
    { l: 596, p: p1, h: 850, poids: a, emb: emb(660, 820, 940) },
    { l: 605, p: p1, h: 850, poids: b, emb: emb(660, 820, 940) },
    { l: 596, p: p2, h: 850, poids: c, emb: emb(660, 820, 940) },
    { l: 605, p: p2, h: 850, poids: d, emb: emb(660, 820, 940) },
  ];
  const cycles8 = {
    passage: 'séchage',
    choixCout: 'Version',
    cycles: [['Évacuation', null, 4], ['Pompe à chaleur', null, 1.6]],
    noteCout: 'Calcul : 0,50 kWh par kilo à évacuation, 0,20 kWh par kilo à pompe à chaleur (coton, séchage normal), × 8 kg. Votre consommation dépend de l’essorage du linge.',
  };
  const preparer8 = [
    ['Électricité, version à évacuation', 'En 400 V triphasé : 6,4 kW, protection 10 A. En 230 V monophasé : 3,24 kW, protection 16 A.'],
    ['Électricité, version pompe à chaleur', '230 V monophasé : 1,44 kW, protection 10 A.'],
    ['Air, version à évacuation', 'Une gaine vers l’extérieur et une entrée d’air dans le local. Nous les dimensionnons au relevé.'],
    ['Eau de condensation, version pompe à chaleur', 'Pas de gaine, mais l’eau retirée du linge doit être évacuée.'],
    ['Sol', 'Charge au sol de 920 N, soit environ 95 kg. Machine de 49 à 72 kg selon la version, à poser de niveau.'],
  ];
  const Q_HP = {
    q: 'Évacuation ou pompe à chaleur ?',
    r: 'La version à évacuation sèche en 42 minutes, mais rejette l’air dehors par une gaine. La pompe à chaleur n’a pas besoin de gaine et consomme 0,20 kWh par kilo au lieu de 0,50 ; en échange, elle met 77 minutes. Elle coûte {ecart:2-0} de plus. Si votre buanderie n’a pas de mur extérieur, c’est elle.',
  };
  const V8 = ['Évacuation, blanc', 'Évacuation, inox', 'Pompe à chaleur, blanc', 'Pompe à chaleur, inox'];
  const VTCR = ['TOP, minuterie', 'COP, libre-service', 'ROP, sonde d’humidité'];
  const VGAZ = ['Électrique, gris', 'Électrique, inox', 'Gaz, gris'];

  const cotes14 = (p, pe, poids, gaz) => {
    const c = (kg) => ({ l: 906, p, h: 1400, poids: kg, emb: emb(1090, pe, 1526) });
    return gaz ? [c(poids), c(poids), c(gaz)] : c(poids);
  };

  return {
    'PDR 508': {
      ...socle({ ref: 'PDR 508', kg: 8, tambour: 130, gamme: 'Performance', min: 42 }, ['0,20 kWh', 'par kilo de linge, en pompe à chaleur']),
      chiffres: [['8 kg', 'par charge, tambour de 130 L'], ['42 min', 'à évacuation, 77 en pompe à chaleur'], ['0,20 kWh', 'par kilo de linge, en pompe à chaleur']],
      ...cycles8,
      sourceCycles: 'fiches techniques Miele PDR 508, numéros de matériel 12751560 et 12751700',
      versions: V8,
      galerie: [v.selectSl, vue.colonne, v.buanderie],
      cartes: [
        carteImg(v.selectSl, 'Un sélecteur, rien à apprendre', 'La commande M Select reprend la logique du lave-linge PWM 507 ou 508. L’équipe retrouve les mêmes gestes.'),
        carte('0 gaine', 'en version pompe à chaleur', 'S’installe même sans mur extérieur', 'La pompe à chaleur ne rejette pas d’air dehors. Il faut seulement évacuer l’eau retirée du linge.'),
        carteImg(vue.colonne, 'Le séchoir se pose sur le lave-linge', 'Avec 60 cm de large, il s’installe en colonne. La buanderie garde la moitié de son sol.'),
        carte('Sonde', 'd’humidité, sur toutes les versions', 'Il s’arrête quand c’est sec', 'Le PDR 508 mesure l’humidité du linge et coupe au bon moment, au lieu de tourner jusqu’au bout d’une minuterie.'),
      ],
      nePasFaire: 'il n’a pas d’écran tactile. Le {lien:PDR 908} sèche la même charge avec la commande M Touch Flex.',
      cotes: cotes8(717, 777, 49, 52, 70, 72),
      preparer: preparer8,
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 508', titre: 'Lave-linge Miele PWM 508, 8 kg', texte: 'Même capacité, même largeur et même commande M Select : la charge passe entière d’une machine à l’autre.' },
      questions: [
        Q_HP,
        { q: 'PDR 508 ou PDR 908 ?', r: 'Tambour, temps de séchage et consommations sont les mêmes. Le PDR 908 ajoute un écran tactile M Touch Flex. Comptez {prix:PDR 508} pour le PDR 508 et {prix:PDR 908} pour le PDR 908. Le mieux est de prendre la même gamme que votre lave-linge.' },
        { q: 'Peut-on le brancher en 230 V ?', r: 'Oui. La pompe à chaleur se branche en 230 V avec 1,44 kW. La version à évacuation accepte aussi le 230 V, avec 3,24 kW au lieu de 6,4 kW en triphasé : le séchage est alors plus long.' },
        Q_DELAI,
      ],
    },

    'PDR 908': {
      ...socle({ ref: 'PDR 908', kg: 8, tambour: 130, gamme: 'Performance Plus', min: 42 }, evap(5.5)),
      chiffres: [['8 kg', 'par charge, tambour de 130 L'], ['42 min', 'à évacuation, 77 en pompe à chaleur'], ['5,5 L/h', 'd’eau évaporée, à évacuation']],
      ...cycles8,
      sourceCycles: 'fiches techniques Miele PDR 908, numéros de matériel 12751580 et 12751730',
      versions: V8,
      galerie: [vue.flex, vue.colonne, v.buanderie],
      cartes: [
        carteImg(vue.flex, 'Le même écran que le PWM 908', 'La commande tactile M Touch Flex se programme. Vos séchages portent le nom de votre linge.'),
        carte('0,20 kWh', 'par kilo, en pompe à chaleur', 'Deux fois et demie moins d’électricité', 'La version pompe à chaleur consomme 0,20 kWh par kilo de linge, contre 0,50 à évacuation.'),
        carteImg(vue.colonne, 'Deux machines, un seul emplacement', 'Posé en colonne sur un PWM 906 ou un PWM 908, il ne prend aucune place au sol.'),
        carte('37 min', 'pour des fibres mélangées', 'Prêt pour le service suivant', 'À évacuation, il sèche 8 kg de coton en 42 minutes, et les fibres mélangées en 37.'),
      ],
      nePasFaire: 'en version à évacuation, il ne se passe pas d’une gaine vers l’extérieur. Sans mur extérieur, prenez la version pompe à chaleur.',
      cotes: cotes8(717, 777, 51.5, 51.5, 66.5, 67),
      preparer: preparer8,
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 908', titre: 'Lave-linge Miele PWM 908, 8 kg', texte: 'Même écran M Touch Flex et même capacité : les deux forment un ensemble, côte à côte ou en colonne.' },
      questions: [
        { ...Q_HP, r: 'Tout dépend de votre local. À évacuation : 42 minutes de séchage, et une gaine à faire passer dehors. En pompe à chaleur : 77 minutes, pas de gaine, et 0,20 kWh par kilo au lieu de 0,50. La pompe à chaleur coûte {ecart:2-0} de plus.' },
        { q: 'PDR 908 ou PDR 910 ?', barres: [['PDR 908', 8, '8 kg · 130 L'], ['PDR 910', 10, '10 kg · 180 L']], r: 'Le PDR 910 sèche 2 kg de plus en 36 minutes, pour {prix:PDR 910} au lieu de {prix:PDR 908}. Il fait 70 cm de large au lieu de 60 et n’existe qu’à évacuation, en triphasé 8,2 kW.' },
        Q_DELAI,
      ],
    },

    'PDR 510': {
      ...socle({ ref: 'PDR 510', kg: 10, tambour: 180, gamme: 'Performance', min: 36, kwhKg: 0.51, fs: '11927680' }, evap(7.4)),
      versions: VTCR,
      galerie: [v.benchmark, v.filtre],
      cartes: [
        carteImg(v.benchmark, 'On choisit, on lance', 'Un sélecteur et un afficheur suffisent. La version libre-service convient aux clients d’un camping comme à une équipe qui tourne.'),
        carte('36 min', 'pour sécher 10 kg', 'Il suit le lave-linge', 'Un PWM 509 lave en 54 minutes. Le PDR 510 a fini de sécher avant la charge suivante.'),
        carteImg(v.filtre, 'Un filtre facile à sortir', 'Le filtre à peluches se retire par l’avant. Propre, il garde un séchage rapide et sûr.'),
        carte('44 cm', 'd’ouverture de porte, à 180°', 'Chargement sans se contorsionner', 'La porte s’ouvre à plat et laisse passer draps et serviettes en une brassée.'),
      ],
      nePasFaire: 'il n’existe pas en pompe à chaleur : il lui faut une gaine vers l’extérieur. Sans gaine possible, regardez le {lien:PDR 508} en version pompe à chaleur.',
      cotes: Array(3).fill({ l: 700, p: 763, h: 1020, poids: 72, emb: emb(760, 820, 1215) }),
      preparer: [elec('8,2', '7,94', 16), AIR, EAU, sol('853', 87, '72 kg'), chaleur('3,9')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 509', titre: 'Lave-linge Miele PWM 509, 9 kg', texte: 'La même largeur de 70 cm. Les 9 kg lavés entrent en une fois dans le tambour de 180 litres.' },
      questions: [
        Q_TCR(['TOP']),
        { q: 'PDR 510 ou PDR 910 ?', r: 'Même tambour, même temps de séchage, même puissance. Le PDR 910 a un écran tactile programmable et une version inox, pour {prix:PDR 910} au lieu de {prix:PDR 510}. Le PDR 510 est le seul des deux à exister en libre-service.' },
        Q_DELAI,
      ],
    },

    'PDR 910': {
      ...socle({ ref: 'PDR 910', kg: 10, tambour: 180, gamme: 'Performance Plus', min: 36 }, evap(7.4)),
      versions: ['Gris acier', 'Inox'],
      galerie: [v.filtre, vue.tactile],
      enUneFois: lots(182, 42, 1, 2),
      cartes: [
        carte('M Touch Pro', 'commande tactile programmable', 'Vos séchages enregistrés', 'Éponge, draps, tenues : chaque linge a son programme, avec la bonne humidité finale.'),
        carte('36 min', 'la charge de 10 kg', 'Aussi rapide que le lavage', 'Associé au PWM 909, qui lave en 49 minutes, il ne fait jamais attendre la machine suivante.'),
        carteImg(v.filtre, 'L’entretien tient en un geste', 'Le filtre à peluches s’extrait par l’avant. Quelques secondes par jour suffisent pour garder un séchage efficace.'),
        carte('50 dB', 'au poste de travail', 'Il se fait oublier', 'Miele annonce 50 dB(A) au poste de travail. On peut plier le linge à côté sans hausser la voix.'),
      ],
      nePasFaire: 'il ne propose ni version libre-service, ni minuterie simple. Pour une laverie de camping, voyez le {lien:PDR 510} en version COP.',
      cotes: Array(2).fill({ l: 700, p: 763, h: 1020, poids: 72, emb: emb(760, 820, 1215) }),
      preparer: [elec('8,2', '7,94', 16), AIR, EAU, sol('853', 87, '72 kg'), chaleur('3,9')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 909', titre: 'Lave-linge Miele PWM 909, 9 kg', texte: 'Même gamme, mêmes finitions gris acier ou inox. La charge passe entière au séchoir.' },
      questions: [
        { q: 'PDR 910 ou PDR 914 ?', barres: [['PDR 910', 10, '10 kg · 180 L'], ['PDR 914', 14, '14 kg · 250 L']], r: 'Le PDR 914 sèche 14 kg en 24 minutes, contre 10 kg en 36 minutes. Il coûte {prix:PDR 914} au lieu de {prix:PDR 910}, mesure 906 mm de large et demande 14,1 kW. Pour un seul lave-linge de 9 kg, le PDR 910 suffit.' },
        { q: 'Faut-il une gaine d’évacuation ?', r: 'Oui, le PDR 910 rejette l’air humide dehors. Une gaine trop longue ou trop étroite rallonge le séchage : nous vérifions le parcours et l’entrée d’air avant de commander.' },
        Q_DELAI,
      ],
    },

    'PDR 514': {
      ...socle({ ref: 'PDR 514', kg: 14, tambour: 250, gamme: 'Performance', min: 24, kwhKg: 0.53, fs: '11717750' }, CYCLES_40),
      versions: VTCR,
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'Trois commandes au choix', 'Minuterie, sonde d’humidité ou libre-service : la machine est la même, vous prenez la commande qui correspond à votre usage.'),
        carte('24 min', 'pour 14 kg de linge', 'Deux séchages dans l’heure', 'Le PDR 514 évapore jusqu’à 13 litres d’eau par heure. Un seul séchoir peut suivre deux lave-linge.'),
        carte('52 cm', 'd’ouverture de porte', 'Les couettes passent', 'La porte s’ouvre à 180° sur une ouverture de 520 mm. On vide le tambour d’un seul mouvement.'),
        carte('51 dB', 'au poste de travail', 'Une buanderie où l’on s’entend', 'C’est le niveau sonore annoncé par Miele au poste de travail.'),
      ],
      nePasFaire: 'il n’existe pas au gaz. Si votre puissance électrique est limitée, le {lien:PDR 914} a une version gaz.',
      porteDepart: 1000,
      cotes: Array(3).fill(cotes14(852, 938, 160.4)),
      preparer: [elec('14,1', '13,5', 25), AIR, EAU, sol('1 779', 180, '160 kg'), chaleur('3,9')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 514', titre: 'Lave-linge Miele PWM 514, 14 kg', texte: 'Même capacité : 14 kg lavés, 14 kg séchés, sans partager la charge.' },
      questions: [
        Q_TCR(['TOP']),
        { q: 'PDR 514 ou PDR 914 ?', r: 'Même tambour de 250 litres et même temps de séchage. Le PDR 914 ajoute l’écran tactile M Touch Pro, l’inox et une version gaz. Comptez {prix:PDR 514} pour le PDR 514 en minuterie et {prix:PDR 914} pour le PDR 914.' },
        { q: 'Avec quel lave-linge l’associer ?', r: 'Avec les lave-linge de 11 à 14 kg : {lien:PWM 511}, {lien:PWM 912} ou {lien:PWM 514}. Plus le linge est bien essoré, moins le séchoir travaille : le PWM 912 laisse 46 % d’humidité, le PWM 514 en laisse 53 %.' },
        Q_DELAI,
      ],
    },

    'PDR 914': {
      ...socle({ ref: 'PDR 914', kg: 14, tambour: 250, gamme: 'Performance Plus', min: 24 }, CYCLES_40),
      versions: VGAZ,
      galerie: [vue.tactile],
      enUneFois: lots(255, 53, 1, 2),
      cartes: [
        carteImg(vue.tactile, 'Un écran, vos réglages', 'La commande tactile M Touch Pro garde vos programmes. L’équipe choisit le type de linge, la sonde fait le reste.'),
        carte('Gaz', 'ou électrique, au choix', 'Quand le compteur est au maximum', 'Au gaz, il ne demande que 0,6 kW d’électricité, contre 14,1 kW pour la version électrique.'),
        carte('24 min', 'le séchage de 14 kg', 'Un rythme de blanchisserie', 'Jusqu’à 13,3 litres d’eau évaporés par heure en électrique, 14 au gaz.'),
        carte('180°', 'd’ouverture de porte', 'Le chariot se colle au tambour', 'La porte s’efface complètement et dégage une ouverture de 520 mm.'),
      ],
      nePasFaire: 'il n’a pas de version libre-service. Pour une laverie, prenez le {lien:PDR 514} en version COP.',
      porteDepart: 1000,
      cotes: cotes14(852, 938, 160.4, 162.4),
      preparer: [...elecGaz('14,1', '13,5', 25, 15, '0,6'), AIR, sol('1 779', 180, '160 à 162 kg'), chaleur('3,9')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 912', titre: 'Lave-linge Miele PWM 912, 12 kg', texte: 'Même gamme Performance Plus et inox en option. Les 12 kg lavés sèchent en une fois.' },
      questions: [
        qGaz(24, 23, 15, 'Le gaz soulage votre installation électrique : une protection de 10 A suffit, au lieu de 25 A.'),
        { q: 'PDR 914 ou PDR 918 ?', barres: [['PDR 914', 14, '14 kg · 250 L'], ['PDR 918', 18, '18 kg · 325 L']], r: 'Même largeur de 906 mm : le PDR 918 est seulement plus profond (1 035 mm au lieu de 852). Il sèche 4 kg de plus dans le même temps, pour {prix:PDR 918} au lieu de {prix:PDR 914}. Il demande une protection de 35 A en électrique.' },
        Q_DELAI,
      ],
    },

    'PDR 518': {
      ...socle({ ref: 'PDR 518', kg: 18, tambour: 325, gamme: 'Performance', min: 24, kwhKg: 0.53, fs: '11717860' }, CYCLES_40),
      versions: ['COP, libre-service', 'ROP, sonde d’humidité'],
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'Une commande que tout le monde comprend', 'Un sélecteur et des symboles clairs : clients de laverie ou saisonniers s’en servent sans explication.'),
        carte('24 min', 'pour 18 kg de linge', 'Le séchage n’est plus le bouchon', 'Il évapore jusqu’à 18,2 litres d’eau par heure et suit sans peine un lave-linge de 16 kg.'),
        carte('325 L', 'de tambour', 'Du volume pour les grandes pièces', 'Draps et housses se déplient dans le tambour. Ils sèchent plus vite et se froissent moins.'),
        carte('91 cm', 'de large', 'Pas plus large qu’un 14 kg', 'Il garde la façade du PDR 514 et gagne en profondeur : 1 035 mm.'),
      ],
      nePasFaire: 'il n’a pas de version à minuterie simple, ni au gaz. Pour le gaz, voyez le {lien:PDR 918}.',
      porteDepart: 1000,
      cotes: Array(2).fill(cotes14(1035, 1125, 173.5)),
      preparer: [elec('18,6', '18', 35), AIR, EAU, sol('1 967', 200, '174 kg'), chaleur('4,5')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 916', titre: 'Lave-linge Miele PWM 916, 16 kg', texte: 'Ses 16 kg de linge, bien essorés, entrent en une seule charge.' },
      questions: [
        Q_TCR([]),
        { q: 'PDR 518 ou PDR 522 ?', barres: [['PDR 518', 18, '18 kg · 325 L'], ['PDR 522', 22, '22 kg · 400 L']], r: 'Le PDR 522 sèche 4 kg de plus en 24 minutes. Il demande une protection de 50 A au lieu de 35 A et 127 mm de profondeur en plus. Il se justifie avec un lave-linge de 20 kg.' },
        Q_DELAI,
      ],
    },

    'PDR 918': {
      ...socle({ ref: 'PDR 918', kg: 18, tambour: 325, gamme: 'Performance Plus', min: 23 }, CYCLES_40),
      versions: VGAZ,
      galerie: [vue.tactile],
      enUneFois: lots(295, 68, 1, 3),
      cartes: [
        carteImg(vue.tactile, 'La même commande que le lave-linge', 'Écran tactile en couleur : les équipes passent du PWM 916 au séchoir sans changer d’habitudes.'),
        carte('23 min', 'pour 18 kg, en électrique', 'Un séchoir qui rattrape le retard', 'Il sèche deux fois plus vite que le lave-linge ne lave. De quoi absorber un pic de linge.'),
        carte('0,6 kW', 'd’électricité, en version gaz', 'Le gaz quand l’abonnement est plein', 'La version gaz se contente d’une prise en 230 V et d’une arrivée de 18 kW de gaz.'),
        carte('50 dB', 'annoncés par Miele', 'Un grand séchoir discret', 'Le PDR 918 reste supportable à côté d’un poste de pliage.'),
      ],
      nePasFaire: 'il ne se passe pas de gaine : l’air humide part dehors. Le parcours se vérifie avant la commande.',
      porteDepart: 1000,
      cotes: cotes14(1035, 1125, 173.5, 179.5),
      preparer: [...elecGaz('18,6', '18', 35, 18, '0,6'), AIR, sol('1 967', 200, '174 à 180 kg'), chaleur('4,5')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 916', titre: 'Lave-linge Miele PWM 916, 16 kg', texte: 'Même gamme Performance Plus. Le PWM 916 laisse 46 % d’humidité dans le linge : le séchage part avec de l’avance.' },
      questions: [
        qGaz(23, 26, 18, 'Au gaz, une protection de 10 A suffit, au lieu de 35 A.'),
        { q: 'PDR 918 ou PDR 518 ?', r: 'Le tambour est le même. Le PDR 918 apporte l’écran tactile programmable, l’inox et le gaz. Le PDR 518 existe en libre-service et coûte moins cher : à partir de {prix:PDR 518}, contre {prix:PDR 918}.' },
        Q_DELAI,
      ],
    },

    'PDR 522': {
      ...socle({ ref: 'PDR 522', kg: 22, tambour: 400, gamme: 'Performance', min: 24, kwhKg: 0.52, fs: '11717880' }, CYCLES_40),
      versions: ['TOP, minuterie', 'ROP, sonde d’humidité'],
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'Du volume, sans complication', 'La commande M Select se limite à l’essentiel. Le séchoir le plus simple pour de grosses charges.'),
        carte('22 kg', 'séchés en 24 minutes', 'Une charge de 20 kg d’un coup', 'Il prend tout le contenu d’un PWM 520, sans attendre ni partager.'),
        carte('22,1 L/h', 'd’eau évaporée', 'De la puissance en réserve', 'Ses 22,5 kW de chauffage viennent à bout d’un linge peu essoré.'),
        carte('400 L', 'dans 906 mm de large', 'Il grandit en profondeur', 'La façade reste celle d’un 14 kg. Prévoyez 1 162 mm de profondeur.'),
      ],
      nePasFaire: 'il n’existe ni au gaz, ni en libre-service. Le {lien:PDR 922} a une version gaz, le {lien:PDR 518} une version libre-service.',
      porteDepart: 1000,
      cotes: Array(2).fill(cotes14(1162, 1254, 198.9)),
      preparer: [elec('23,5', '22,5', 50), AIR, EAU, sol('2 275', 230, '199 kg'), ['Ventilation', 'L’appareil chauffe la pièce : la buanderie doit être aérée. Nous le vérifions au relevé.']],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 520', titre: 'Lave-linge Miele PWM 520, 20 kg', texte: 'Le PWM 520 laisse 53 % d’humidité dans le linge : le PDR 522 a la puissance qu’il faut derrière.' },
      questions: [
        { q: 'Minuterie ou sonde d’humidité ?', r: 'En version TOP, vous réglez une durée. En version ROP, une sonde arrête le séchage quand le linge est sec. Avec des charges variables, la sonde évite de sécher trop longtemps. Elle coûte {ecart} de plus.' },
        { q: 'PDR 522 ou PDR 922 ?', r: 'Même tambour de 400 litres. Le PDR 922 a l’écran tactile programmable, l’inox et une version gaz, à partir de {prix:PDR 922}. Le PDR 522 commence à {prix:PDR 522}.' },
        Q_DELAI,
      ],
    },

    'PDR 922': {
      ...socle({ ref: 'PDR 922', kg: 22, tambour: 400, gamme: 'Performance Plus', min: 23, kwhKg: 0.5, fs: '11718320' }, CYCLES_40),
      versions: VGAZ,
      galerie: [vue.tactile],
      enUneFois: lots(364, 84, 2, 3),
      cartes: [
        carteImg(vue.tactile, 'Des programmes pour chaque linge', 'La commande tactile M Touch Pro enregistre vos réglages : éponge bien sèche, draps juste humides pour la repasseuse.'),
        carte('23 min', 'pour 22 kg, en électrique', 'Deux charges dans l’heure', 'Soit 44 kg de linge sec, temps de chargement non compris.'),
        carte('21,5 kW', 'de gaz, à la place de l’électricité', 'Une version gaz complète', 'Elle ne demande que 1 kW d’électricité, contre 23,5 kW pour la version électrique.'),
        carte('0,50 kWh', 'par kilo de linge', 'Une consommation maîtrisée', 'C’est la consommation publiée par Miele pour la version électrique.'),
      ],
      nePasFaire: 'il demande une protection de 50 A en électrique. Vérifiez votre abonnement, ou regardez la version gaz.',
      porteDepart: 1000,
      cotes: cotes14(1162, 1254, 198.9, 203.9),
      preparer: [...elecGaz('23,5', '22,5', 50, '21,5', '1'), AIR, sol('2 275', 230, '199 à 204 kg'), chaleur('2,6')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 520', titre: 'Lave-linge Miele PWM 520, 20 kg', texte: 'Les 20 kg lavés entrent en une charge, avec un peu de marge.' },
      questions: [
        qGaz(23, 25, '21,5', 'Au gaz, la protection électrique descend de 50 A à 10 A.'),
        { q: 'PDR 922 ou PDR 928 ?', barres: [['PDR 922', 22, '22 kg · 400 L'], ['PDR 928', 28, '28 kg · 500 L']], r: 'Le PDR 928 sèche 6 kg de plus dans le même temps, pour {prix:PDR 928} au lieu de {prix:PDR 922}. Il est bien plus large (1 206 mm au lieu de 906) et sa pose coûte plus cher : regardez d’abord vos accès.' },
        Q_DELAI,
      ],
    },

    'PDR 528': {
      ...socle({ ref: 'PDR 528', kg: 28, tambour: 500, gamme: 'Performance', min: 25, kwhKg: 0.49, fs: '11718340' }, CYCLES_40),
      versions: ['Électrique', 'Gaz'],
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'Un très grand séchoir, une commande simple', 'La sonde d’humidité est de série. On choisit le degré de séchage, la machine s’arrête seule.'),
        carte('28 kg', 'par charge, tambour de 500 L', 'Taillé pour la blanchisserie', 'Il prend la charge complète d’un lave-linge de 27 kg.'),
        carte('25 min', 'en électrique, 23 au gaz', 'Il ne casse pas la cadence', 'Le lavage dure près d’une heure. Le séchoir est libre bien avant la charge suivante.'),
        carte('0,49 kWh', 'par kilo de linge', 'Économe au kilo', 'C’est la consommation la plus basse de nos séchoirs Miele à évacuation, en version électrique.'),
      ],
      nePasFaire: 'il ne passe pas par une porte standard : il lui faut plus d’un mètre de passage. Mesurez avant tout.',
      porteDepart: 1200, porteMax: 1600,
      cotes: [
        { l: 1206, p: 1019, h: 1640, poids: 243.3, emb: emb(1390, 1108, 1766) },
        { l: 1206, p: 1019, h: 1640, poids: 246.3, emb: emb(1390, 1108, 1766) },
      ],
      preparer: [...elecGaz('28,2', '27', 50, 30, '1,2'), AIR, sol('2 799', 285, '243 à 246 kg'), chaleur('3,3')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 927', titre: 'Lave-linge Miele PWM 927, 27 kg', texte: 'Tambour de 240 litres et essorage efficace : 46 % d’humidité restante, le séchoir gagne du temps.' },
      questions: [
        qGaz2(25, 23, 30, 'Au gaz, l’appareil se contente de 1,2 kW d’électricité au lieu de 28,2 kW.'),
        { q: 'PDR 528 ou PDR 928 ?', r: 'La capacité et le tambour sont identiques. Le PDR 928 ajoute l’écran tactile M Touch Pro et une finition inox, à partir de {prix:PDR 928}. Le PDR 528 commence à {prix:PDR 528}.' },
        Q_DELAI,
      ],
    },

    'PDR 928': {
      ...socle({ ref: 'PDR 928', kg: 28, tambour: 500, gamme: 'Performance Plus', min: 24, kwhKg: 0.51, fs: '11718330' }, CYCLES_40),
      versions: VGAZ,
      galerie: [vue.tactile],
      enUneFois: lots(545, 105, 2, 3),
      cartes: [
        carteImg(vue.tactile, 'Piloté depuis un écran tactile', 'Les programmes de séchage se nomment et se verrouillent. Utile quand plusieurs équipes se succèdent.'),
        carte('24 min', 'pour 28 kg, 23 au gaz', 'Une tournée de draps à la fois', 'Il évapore jusqu’à 27,2 litres d’eau par heure en électrique, 29,6 au gaz.'),
        carte('30 kW', 'de gaz, en version G', 'Le choix des gros volumes', 'La version gaz évite de renforcer l’alimentation électrique : 1,2 kW suffisent.'),
        carte('545', 'torchons de 22 g en une charge', 'Tout le linge de cuisine en un tour', 'Ou deux couettes synthétiques, d’après les capacités publiées par Miele.'),
      ],
      nePasFaire: 'il ne se loge pas dans une petite buanderie : 1 206 mm de large et 1 640 mm de haut, sans compter la gaine.',
      porteDepart: 1200, porteMax: 1600,
      cotes: [243.3, 243.3, 246.3].map((poids) => ({ l: 1206, p: 1019, h: 1640, poids, emb: emb(1390, 1108, 1766) })),
      preparer: [...elecGaz('28,2', '27', 50, 30, '1,2'), AIR, sol('2 799', 285, '243 à 246 kg'), chaleur('3,3')],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 927', titre: 'Lave-linge Miele PWM 927, 27 kg', texte: 'Même gamme et capacités accordées : 27 kg lavés, 28 kg séchés.' },
      questions: [
        qGaz(24, 23, 30, 'Au gaz, 10 A suffisent, au lieu de 50 A.'),
        { q: 'PDR 928 ou PDR 944 ?', barres: [['PDR 928', 28, '28 kg · 500 L'], ['PDR 944', 44, '44 kg · 800 L']], r: 'Même façade de 1 206 mm, mais le PDR 944 est plus profond (1 385 mm au lieu de 1 019). Il sèche 16 kg de plus en 28 minutes, pour {prix:PDR 944} au lieu de {prix:PDR 928}. Il accompagne un lave-linge de 35 kg.' },
        Q_DELAI,
      ],
    },

    'PDR 544': {
      ...socle({ ref: 'PDR 544', kg: 44, tambour: 800, gamme: 'Performance', min: 29, kwhKg: 0.53, fs: '11718350' }, CYCLES_40),
      versions: ['Électrique', 'Gaz'],
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'La puissance, sans le mode d’emploi', 'Une commande à sélecteur pour le plus grand tambour de la gamme. La sonde d’humidité gère la fin du séchage.'),
        carte('44 kg', 'séchés en 29 minutes', 'Près de 90 kg à l’heure', 'Deux charges complètes par heure, chargement non compris. Le format d’une blanchisserie centrale.'),
        carte('800 L', 'de tambour', 'Le linge a de la place', 'Les grandes pièces se déplient dans l’air chaud : le séchage est régulier.'),
        carte('36 kW', 'de gaz, en version G', 'Une alternative à 37,7 kW électriques', 'La version gaz ne demande que 1,7 kW d’électricité.'),
      ],
      nePasFaire: 'il n’est pas fait pour de petites charges. En dessous d’une vingtaine de kilos par tournée, le {lien:PDR 522} est mieux dimensionné.',
      porteDepart: 1300, porteMax: 1600,
      cotes: [294.3, 295.3].map((poids) => ({ l: 1206, p: 1385, h: 1640, poids, emb: emb(1390, 1474, 1766) })),
      preparer: [
        ['Électricité, version électrique', 'Triphasé 400 V + neutre. Puissance totale 37,7 kW. Protection 63 A.'],
        ['Électricité, version gaz', 'Triphasé 400 V + neutre : 1,7 kW, protection 10 A.'],
        ['Gaz', 'Puissance 36 kW. Nous vérifions votre type de gaz et votre arrivée avant la commande.'],
        AIR, sol('3 535', 360, '294 à 295 kg'), chaleur('4'),
      ],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 935', titre: 'Lave-linge Miele PWM 935, 35 kg', texte: 'La plus grande charge de notre catalogue Miele, séchée en une fois.' },
      questions: [
        qGaz2(29, 30, 36, 'Le gaz évite une alimentation protégée en 63 A.'),
        { q: 'PDR 544 ou PDR 944 ?', r: 'Même tambour de 800 litres et même encombrement. Le PDR 944 a l’écran tactile programmable, à partir de {prix:PDR 944}. Le PDR 544 commence à {prix:PDR 544}.' },
        Q_DELAI,
      ],
    },

    'PDR 944': {
      ...socle({ ref: 'PDR 944', kg: 44, tambour: 800, gamme: 'Performance Plus', min: 28, kwhKg: 0.52, fs: '11718380' }, CYCLES_40),
      versions: ['Électrique', 'Gaz'],
      galerie: [vue.tactile],
      enUneFois: lots(727, 168, 4, 8),
      cartes: [
        carteImg(vue.tactile, 'Le plus grand, et le plus réglable', 'L’écran tactile M Touch Pro garde un programme par type de linge, même avec 44 kg dans le tambour.'),
        carte('28 min', 'pour 44 kg, 30 au gaz', 'Le séchage tient la cadence', 'Il évapore jusqu’à 37,2 litres d’eau par heure en version électrique.'),
        carte('4', 'couettes synthétiques en une fois', 'Les changements de saison en un jour', 'Ou huit oreillers : pratique pour préparer toute une résidence.'),
        carte('1,7 kW', 'd’électricité, en version gaz', 'Pas de travaux sur le tableau', 'Au gaz, il lui faut 36 kW de gaz et une simple protection de 10 A.'),
      ],
      nePasFaire: 'il ne s’installe pas sans préparation : 1 206 mm de large, 1 385 mm de profondeur et près de 300 kg à amener en place.',
      porteDepart: 1300, porteMax: 1600,
      cotes: [294.3, 295.3].map((poids) => ({ l: 1206, p: 1385, h: 1640, poids, emb: emb(1390, 1474, 1766) })),
      preparer: [
        ['Électricité, version électrique', 'Triphasé 400 V + neutre. Puissance totale 37,7 kW. Protection 63 A.'],
        ['Électricité, version gaz', 'Triphasé 400 V + neutre : 1,7 kW, protection 10 A.'],
        ['Gaz', 'Puissance 36 kW. Nous vérifions votre type de gaz et votre arrivée avant la commande.'],
        AIR, sol('3 535', 360, '294 à 295 kg'), chaleur('4'),
      ],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 935', titre: 'Lave-linge Miele PWM 935, 35 kg', texte: 'Même gamme Performance Plus : une charge de 35 kg, un seul séchage.' },
      questions: [
        qGaz2(28, 30, 36, 'Au gaz, la protection électrique passe de 63 A à 10 A.'),
        { q: 'Un PDR 944 ou deux séchoirs plus petits ?', r: 'Un seul grand séchoir prend moins de place par kilo séché. Deux séchoirs gardent la buanderie en route si l’un s’arrête, et sèchent deux linges différents en même temps. À titre de repère : {prix:PDR 944} pour le PDR 944, {prix:PDR 922} pour un {lien:PDR 922}.' },
        Q_DELAI,
      ],
    },

    'PDR 511 SlimLine': {
      ...socle({ ref: 'PDR 511 SlimLine', kg: 11, tambour: 200, gamme: 'SlimLine', min: 59, kwhKg: 0.22, fs: '12295760' }, ['0,22 kWh', 'par kilo de linge']),
      versions: ['COP libre-service, 400 V', 'COP libre-service, 230 V', 'ROP sonde, 400 V', 'ROP sonde, 230 V'],
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'La commande des laveries', 'Un sélecteur, des symboles, un gros bouton. En version COP, elle est prévue pour un monnayeur.'),
        carte('71 cm', 'de large pour 11 kg', 'Tout en hauteur', 'Il monte à 1,80 m et prend moins de largeur qu’un séchoir classique de 14 kg, qui en fait 91.'),
        carte('3 kW', 'de puissance totale', 'Une pompe à chaleur, pas une résistance', 'Il se branche en 400 V ou en 230 V, avec une protection de 16 A.'),
        carte('0,22 kWh', 'par kilo séché', 'La facture d’électricité change', 'À titre de comparaison, le PDR 516 SlimLine à évacuation consomme 0,55 kWh par kilo.'),
      ],
      nePasFaire: 'il n’est pas le plus rapide : 59 minutes par charge. Si le temps prime, regardez le {lien:PDR 516 SlimLine}, 31 minutes, avec une gaine.',
      cotes: Array(4).fill({ l: 711, p: 1075, h: 1800, poids: 192.7, emb: emb(800, 1180, 1810) }),
      preparer: [
        ['Électricité', '400 V triphasé ou 230 V monophasé selon la version : 3 kW, protection 16 A.'],
        ['Air', 'Séchage par pompe à chaleur. Le local doit rester ventilé : l’appareil y dégage de la chaleur.'],
        sol('2 052', 210, '193 kg'),
        ['Hauteur', '1 800 mm : vérifiez la hauteur sous plafond et sous les portes.'],
        ['Fluide frigorigène', 'Circuit hermétique au R450A, 1,35 kg. Rien à raccorder sur place.'],
      ],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 511', titre: 'Lave-linge Miele PWM 511, 11 kg', texte: 'Même capacité et presque la même largeur : 70 cm pour l’un, 71 cm pour l’autre.' },
      questions: [
        { q: 'PDR 511 ou PDR 516 SlimLine ?', barres: [['PDR 511', 11, '11 kg · 200 L'], ['PDR 516', 16, '16 kg · 300 L']], r: 'Le PDR 511 est à pompe à chaleur : pas de gaine, 0,22 kWh par kilo, 59 minutes. Le PDR 516 est à évacuation : une gaine, 0,55 kWh par kilo, 31 minutes et 5 kg de plus. Comptez {prix:PDR 511 SlimLine} pour le premier et {prix:PDR 516 SlimLine} pour le second.' },
        { q: '230 V ou 400 V ?', r: 'Le prix, la puissance et le temps de séchage sont les mêmes. Prenez la version qui correspond à votre installation : nous regardons votre tableau avant de commander.' },
        { q: 'Libre-service ou sonde d’humidité ?', r: 'La version COP fonctionne à la minuterie, avec un monnayeur : c’est celle des campings et des laveries. La version ROP s’arrête quand le linge est sec : c’est celle d’une équipe. Elle coûte {ecart:2-0} de plus.' },
        Q_DELAI,
      ],
    },

    'PDR 516 SlimLine': {
      ...socle({ ref: 'PDR 516 SlimLine', kg: 16, tambour: 300, gamme: 'SlimLine', min: 31, kwhKg: 0.55, fs: '12260240' }, ['71 cm', 'de large seulement']),
      versions: ['TOP, électrique', 'COP, électrique, côtés galvanisés', 'COP, électrique, gris', 'ROP, électrique, côtés galvanisés', 'ROP, électrique, gris', 'COP, gaz, côtés galvanisés', 'COP, gaz, gris', 'ROP, gaz, côtés galvanisés', 'ROP, gaz, gris'],
      galerie: [v.benchmark],
      cartes: [
        carteImg(v.benchmark, 'Trois façons de le piloter', 'Minuterie, libre-service ou sonde d’humidité. Le séchoir s’adapte à une équipe comme à des clients de passage.'),
        carte('16 kg', 'dans 71 cm de large', 'Le rendement au mètre de mur', 'Deux PDR 516 côte à côte tiennent dans moins d’un mètre cinquante.'),
        carte('27 min', 'en version gaz, 31 en électrique', 'Des clients qui n’attendent pas', 'En laverie, un séchage court libère la machine plus souvent.'),
        carte('0,6 kW', 'd’électricité, au gaz', 'Le gaz, pour les laveries qui grandissent', 'La version gaz se branche en 230 V et demande une arrivée de 18 kW.'),
      ],
      nePasFaire: 'il ne fonctionne pas sans gaine. Si vous ne pouvez pas évacuer l’air dehors, prenez le {lien:PDR 511 SlimLine} à pompe à chaleur.',
      cotes: [145.7, 145.7, 145.7, 145.7, 145.7, 149.7, 149.7, 149.7, 149.7].map((poids) => ({ l: 711, p: 1089, h: 1800, poids, emb: emb(800, 1180, 1810) })),
      preparer: [...elecGaz('14,1', '13,5', 25, 18, '0,6'), AIR, sol('1 664 à 1 704', 175, '146 à 150 kg'), ['Hauteur', '1 800 mm : vérifiez la hauteur sous plafond et sous les portes.']],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 514', titre: 'Lave-linge Miele PWM 514, 14 kg', texte: 'Les 14 kg lavés entrent en une charge, avec 2 kg de marge.' },
      questions: [
        { q: 'Côtés galvanisés ou gris ?', r: 'La machine est la même, seuls les panneaux de côté changent. Entre deux murs ou deux machines, les côtés galvanisés ne se voient pas et coûtent moins cher : comptez {ecart:2-1} d’écart.' },
        { q: 'Minuterie, libre-service ou sonde ?', r: 'TOP : vous réglez une durée. COP : la version pour monnayeur, en laverie. ROP : la sonde arrête le séchage quand le linge est sec. Pour une équipe qui sèche des linges variés, la ROP est la plus économe.' },
        { q: 'Électrique ou gaz ?', r: 'Le gaz sèche un peu plus vite (27 minutes au lieu de 31) et ne demande que 10 A d’électricité au lieu de 25. Il coûte {ecart:5-1} de plus à version égale, plus l’arrivée de gaz si vous n’en avez pas.' },
        Q_DELAI,
      ],
    },

    'PDR 1108': {
      ...socle({ ref: 'PDR 1108', kg: 8, tambour: 120, gamme: 'SmartBiz', min: 134 }, ['15 000 h', 'de fonctionnement testées par Miele']),
      titre: 'Sèche-linge semi-professionnel Miele SmartBiz PDR 1108, 8 kg',
      chiffres: [['8 kg', 'par charge, tambour de 120 L'], ['0 gaine', 'séchage par pompe à chaleur'], ['15 000 h', 'de fonctionnement testées par Miele']],
      journee: {
        kg: 8, minutes: 134, cycles: 2, max: 6,
        phrase: 'Réglez le nombre de séchages que fait votre établissement dans une journée.',
        curseur: 'Séchages par jour', quantite: 'Linge séché par jour', temps: 'Temps de séchage, coton normal',
        note: 'Au-delà de trois ou quatre charges par jour, un séchoir professionnel vous fera gagner du temps. Dites-nous votre volume, nous comparons avec vous.',
      },
      passage: 'séchage',
      cycles: [['Programme ECO Normal', null, 0.89]],
      sourceCycles: 'consommation pondérée de 89 kWh pour 100 séchages en programme ECO Normal, fiche technique Miele PDR 1108, numéro de matériel 12507190',
      noteCout: 'Votre consommation dépend du programme et de l’essorage du linge.',
      galerie: [v.smartbiz, vue.colonne],
      cartes: [
        carte('10 A', 'une prise ordinaire suffit', 'Branché en quelques minutes', 'Il ne demande que 1,1 kW en 230 V. Aucun triphasé à tirer.'),
        carteImg(v.smartbiz, 'Simple comme un appareil de maison', 'Un sélecteur, un afficheur. Mais une construction Miele prévue pour un usage de tous les jours.'),
        carte('0,89 kWh', 'par séchage, en ECO Normal', 'Il consomme peu', 'La pompe à chaleur réutilise la chaleur de l’air au lieu de la rejeter dehors.'),
        carteImg(vue.colonne, 'En colonne sur le PWM 1108', 'Un cadre dédié permet de poser le séchoir sur le lave-linge SmartBiz.'),
      ],
      nePasFaire: 'il n’est pas rapide : 134 minutes pour une charge de coton. Pour un usage soutenu, le {lien:PDR 508} à évacuation sèche la même charge en 42 minutes.',
      cotes: [{ l: 596, p: 636, h: 850, poids: 53.5, emb: emb(660, 690, 940) }],
      preparer: [
        ['Électricité', '230 V monophasé : 1,1 kW, protection 10 A.'],
        ['Air', 'Aucune gaine : l’air reste dans la pièce. Prévoyez une aération.'],
        ['Eau de condensation', 'L’eau retirée du linge doit être évacuée.'],
        ['Sol', 'Charge au sol de 920 N, soit environ 95 kg. Machine de 54 kg, à poser de niveau.'],
      ],
      associe: { bloc: 'Le lave-linge qui va avec', ref: 'PWM 1108', titre: 'Lave-linge Miele SmartBiz PWM 1108, 8 kg', texte: 'Même gamme, même capacité, même largeur. Les deux se branchent en 230 V.' },
      questions: [
        { q: 'SmartBiz ou séchoir professionnel ?', r: 'Le PDR 1108 coûte {prix:PDR 1108}. Un {lien:PDR 508} commence à {prix:PDR 508}, sèche trois fois plus vite et supporte un usage continu. Pour un gîte ou un petit restaurant qui sèche une ou deux charges par jour, le SmartBiz convient.' },
        { q: 'Faut-il percer un mur ?', r: 'Non. La pompe à chaleur ne rejette pas d’air dehors. Il faut seulement une prise en 230 V et de quoi évacuer l’eau de condensation.' },
        Q_DELAI,
      ],
    },
  };
};

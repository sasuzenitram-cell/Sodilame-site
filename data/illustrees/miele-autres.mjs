// Fiches illustrées : lave-linge spécialisés (franges, SmartBiz, libre-service,
// 27 et 35 kg), colonne et repasseuses Miele. Chiffres : fiches officielles
// Miele de chaque version, lues le 31/12/2026.
export const autresMiele = ({ IMG, NOTE, vue, carte, carteImg, carteEauChaude, emb, socle, VERSIONS_4, preparer60, EAU_1, VIDANGE_1, DOSAGE, Q_POMPE, Q_230, Q_DELAI, qEauChaude }) => {
  const v = {
    special: { src: IMG + 'miele-ecran-special.jpg', alt: 'Bandeau de commande d’un lave-linge Miele Professional blanc' },
    smartbiz: { src: IMG + 'miele-ecran-smartbiz.jpg', alt: 'Sélecteur de programmes d’un lave-linge Miele SmartBiz' },
    colonne909: { src: IMG + 'miele-colonne-909.jpg', alt: 'Colonne Miele : lave-linge en bas, sèche-linge en haut' },
    assise: { src: IMG + 'miele-assise.jpg', alt: 'Personne assise repassant du linge plat avec une repasseuse à cylindre Miele' },
    pedale: { src: IMG + 'miele-pedale.jpg', alt: 'Barre de commande au pied d’une repasseuse à cylindre Miele' },
    drap: { src: IMG + 'miele-drap.jpg', alt: 'Drap repassé et linge plié' },
    buanderie: { src: IMG + 'miele-buanderie.jpg', alt: 'Lave-linge et sèche-linge Miele Professional dans une buanderie' },
  };
  const SECHOIR = 'Le séchoir qui va avec';

  const M506 = { ref: 'PWM 506 MOPSTAR', kg: 6, tambour: 57, gamme: 'Performance', fs: '11947230', f: [52, 1, 59], c: [49, 0.36, 49] };
  const M927 = { ref: 'PWM 927', kg: 27, tambour: 240, gamme: 'Performance Plus', fs: '12886660', f: [201, 5.9, 57], c: [197.9, 1.61, 47] };
  const M935 = { ref: 'PWM 935', kg: 35, tambour: 320, gamme: 'Performance Plus', fs: '12886800', f: [262.5, 7.6, 61], c: [261.6, 2.16, 49] };
  const M511 = { ref: 'PWM 511 SES', kg: 11, tambour: 100, gamme: 'Performance', fs: '11926540', f: [78.4, 1.37, 54], c: [75.7, 0.32, 49] };

  const V7 = ['Électrique', 'Chauffe réduite', 'Robinet de prélèvement', 'Tambour grosses salissures', 'Pesée automatique', 'Vapeur indirecte', 'Vapeur directe'];
  const cotes7 = (p, kg, kgWp) => Array.from({ length: 7 }, (_, i) => ({
    l: 1090, p, h: i === 4 ? 1708 : 1646, poids: i === 4 ? kgWp : kg, emb: emb(1365, 1425, i === 4 ? 1855 : 1793),
  }));
  const preparerGros = (kw, a, rh, arh, sol, mj) => [
    ['Électricité, versions électriques', `Triphasé 400 V + neutre : ${kw} kW, protection ${a} A. Version à chauffe réduite : ${rh} kW, ${arh} A.`],
    ['Électricité et vapeur, versions vapeur', 'Triphasé 400 V + neutre : 6,1 kW, protection 16 A, plus votre réseau de vapeur.'],
    ['Eau', '4 arrivées d’eau froide et 2 d’eau chaude, tuyaux 1/2 pouce, raccords 3/4 de pouce. En option : 2 arrivées d’eau dure.'],
    VIDANGE_1,
    ['Sol', sol],
    ['Ventilation', `La machine dégage ${mj} MJ de chaleur par heure dans la pièce : la buanderie doit être aérée.`],
  ];
  const Q_CHAUFFE = (kw, a, rh, arh) => ({
    q: 'Quelle version de chauffage choisir ?',
    r: `La version électrique demande ${kw} kW et une protection de ${a} A. Si votre abonnement est limité, la version à chauffe réduite descend à ${rh} kW et ${arh} A : le cycle est un peu plus long en eau froide. Les versions vapeur conviennent aux sites qui ont déjà une chaudière.`,
  });

  const SES_NOTE = 'Le monnayeur se commande à part. Nous le proposons sur le même devis.';

  return {
    'PWM 506 MOPSTAR': {
      ...socle(M506),
      titre: 'Lave-linge spécial franges et lavettes Miele PWM 506 Mop Star, 6 kg',
      chiffres: [['6 kg', 'par cycle, tambour de 57 L'], ['59 min', 'le cycle en eau froide, 49 en eau chaude'], ['20 %', 'd’humidité restante dans les lavettes']],
      versions: ['À vanne', 'À pompe'],
      galerie: [v.special, vue.hublot, vue.colonne],
      cartes: [
        carteImg(v.special, 'Une machine pour le nettoyage, et rien d’autre', 'Franges, lavettes et serpillières ne croisent plus le linge des clients. L’hygiène est plus simple à prouver.'),
        carte('20 %', 'd’humidité restante', 'Des lavettes presque prêtes', 'Après l’essorage, les lavettes gardent peu d’eau. L’équipe peut les reprendre rapidement.'),
        carteEauChaude(M506, 'Les franges tournent plus vite', 'L’eau chaude raccourcit chaque lavage de dix minutes.'),
        carte('DN 22', 'pompe avec filtre fin', 'Les fibres n’iront pas dans vos tuyaux', 'La version à pompe a un filtre fin, prévu pour les peluches et les fils des franges.'),
      ],
      nePasFaire: 'elle ne remplace pas un lave-linge pour les draps et l’éponge : 6 kg et 1 400 tr/min. Pour le linge, prenez un {lien:PWM 906} ou un {lien:PWM 507}.',
      enUneFois: [[31, 'serpillières coton de 40 cm'], [27, 'serpillières coton de 50 cm'], [50, 'serpillières microfibre de 40 cm'], [35, 'serpillières microfibre de 50 cm'], [136, 'torchons de 22 g']],
      cotes: Array(2).fill({ l: 596, p: 714, h: 850, poids: 99, emb: emb(660, 768, 944) }),
      preparer: [
        ['Électricité', '400 V, deux phases et neutre : 4,8 kW, protection 16 A. En 230 V monophasé : 2,5 kW, protection 16 A.'],
        ...EAU_1,
        ['Évacuation', 'Version à pompe : sortie DN 22, avec filtre fin. Version à vanne : DN 70, par gravité, vers un siphon de sol.'],
        ['Sol', 'Charge au sol de 2 820 N, soit environ 290 kg. Machine de 99 kg, à poser sur un sol plat et stable.'],
        DOSAGE,
      ],
      associe: { bloc: 'Le lave-linge pour le reste', ref: 'PWM 908', titre: 'Lave-linge Miele PWM 908, 8 kg', texte: 'Le même format pour les draps, l’éponge et les tenues. Chacun sa machine, chacun ses programmes.' },
      questions: [
        { q: 'Pourquoi une machine à part pour les franges ?', r: 'Les franges portent la saleté des sols, parfois des sanitaires. Les laver avec les torchons ou les serviettes mélange deux circuits que votre plan de nettoyage sépare. Une machine dédiée règle la question.' },
        { ...Q_POMPE, r: 'Avec un siphon de sol derrière la machine, la version à vanne se vide par gravité. Sans siphon, prenez la version à pompe : elle a un filtre fin qui retient les fibres. Les deux sont au même prix.' },
        { ...Q_230, r: 'Oui. En 230 V monophasé, la puissance est de 2,5 kW au lieu de 4,8 kW en 400 V. L’eau chauffe moins vite : si vous lavez toute la journée, préférez le 400 V.' },
        Q_DELAI,
      ],
    },

    'PWM 1108': {
      titre: 'Lave-linge semi-professionnel Miele SmartBiz PWM 1108, 8 kg',
      gamme: 'Miele Professional · gamme SmartBiz',
      chiffres: [['8 kg', 'par cycle, tambour de 64 L'], ['79 min', 'le cycle, en eau froide'], ['15 000 h', 'de fonctionnement testées par Miele']],
      versions: ['Standard', 'TwinDos'],
      galerie: [v.smartbiz, vue.hublot, vue.colonne],
      noteGalerie: NOTE,
      journee: { kg: 8, minutes: 79, cycles: 3, max: 6 },
      cycles: [['Eau froide', 52, 1.3]],
      sourceCycles: 'fiche technique Miele PWM 1108, numéro de matériel 12506640',
      noteCout: 'Lessive non comptée.',
      cartes: [
        carte('10 A', 'en 230 V, prise fournie', 'Une prise, une arrivée d’eau, c’est tout', 'Pas de triphasé ni de siphon de sol : la machine se vide par une pompe.'),
        carteImg(v.smartbiz, 'Tout de suite familier', 'Un sélecteur de programmes, comme à la maison. Et un essorage à 1 400 tr/min, qui laisse 49 % d’humidité dans le linge.'),
        carte('TwinDos', 'en option de version', 'La lessive se dose seule', 'La version TwinDos puise dans deux cartouches. Plus de gobelet, plus de surdosage.'),
        carteImg(vue.colonne, 'Le séchoir au-dessus', 'Elle s’installe en colonne avec le PDR 1108. L’ensemble tient sur 60 cm de large.'),
      ],
      nePasFaire: 'elle n’est pas faite pour tourner toute la journée, et ne se raccorde qu’à l’eau froide. Au-delà de quelques cycles par jour, prenez un {lien:PWM 507}.',
      cotes: Array(2).fill({ l: 596, p: 636, h: 850, poids: 91, emb: emb(660, 690, 944) }),
      preparer: [
        ['Électricité', '230 V monophasé, prise fournie. Puissance de 2,1 à 2,4 kW, protection 10 A.'],
        ['Eau froide', '1 tuyau 1/2 pouce, raccord fileté 3/4 de pouce. Pas de raccordement à l’eau chaude.'],
        ['Évacuation', 'Pompe de vidange, sortie DN 22.'],
        ['Sol', 'Charge au sol de 2 820 N, soit environ 290 kg. Machine de 91 kg, à poser sur un sol plat et stable.'],
      ],
      associe: { bloc: SECHOIR, ref: 'PDR 1108', titre: 'Sèche-linge Miele SmartBiz PDR 1108, 8 kg', texte: 'Même capacité, en 230 V, sans gaine d’évacuation grâce à sa pompe à chaleur.' },
      questions: [
        { q: 'SmartBiz ou lave-linge professionnel ?', barres: [['PWM 1108', 15, '15 000 h testées'], ['PWM 507', 30, '30 000 h testées']], r: 'Le {lien:PWM 507} est testé sur deux fois plus d’heures et lave en 59 minutes au lieu de 79. Il coûte {prix:PWM 507} au lieu de {prix:PWM 1108}. Pour deux ou trois machines par jour, le SmartBiz suffit. Au-delà, le PWM 507 revient moins cher dans la durée.' },
        { q: 'La version TwinDos vaut-elle le coup ?', r: 'Elle coûte {ecart} de plus et dose la lessive toute seule, à partir de deux cartouches. Elle est utile si plusieurs personnes lancent les machines : la dose est toujours la bonne.' },
        Q_DELAI,
      ],
    },

    'PWM 907 SeS': {
      titre: 'Lave-linge libre-service Miele PWM 907, 7 kg',
      gamme: 'Miele Professional · gamme Performance Plus, version libre-service',
      chiffres: [['7 kg', 'par cycle, tambour de 64 L'], ['49 min', 'le cycle, en eau froide et chaude'], ['30 000 h', 'de fonctionnement testées par Miele']],
      versions: VERSIONS_4,
      galerie: [vue.flex, vue.hublot, vue.colonne],
      noteGalerie: NOTE,
      journee: { kg: 7, minutes: 49, cycles: 8, max: 14, temps: 'Temps d’occupation de la machine', phrase: 'Réglez le nombre de lavages que feraient vos clients dans une journée.', note: 'Combien de machines pour votre camping ou votre résidence ? Cela dépend de vos emplacements et de votre saison : nous le calculons avec vous.' },
      cycles: [['Eau froide et chaude', 46, 0.44]],
      sourceCycles: 'fiche technique Miele PWM 907, numéro de matériel 11734930',
      cartes: [
        carte('Monnayeur', 'en option', 'Vos clients paient à la machine', 'La version libre-service accepte un système de paiement. Vous n’avez pas à surveiller la buanderie.'),
        carteImg(vue.flex, 'Des programmes faciles à comprendre', 'L’écran tactile M Touch Flex guide le client : il choisit son linge, la machine règle le reste.'),
        carteImg(vue.hublot, 'Un linge presque sec à la sortie', 'À 1 600 tr/min, il reste 45 % d’humidité après un rinçage chaud. Vos clients attendent moins au séchoir.'),
        carteImg(vue.colonne, 'Deux services sur un emplacement', 'Avec un sèche-linge au-dessus, chaque colonne lave et sèche sur 60 cm de large.'),
      ],
      nePasFaire: 'elle ne prend pas les grandes couettes. Pour ces pièces, ajoutez un {lien:PWM 511 SES}, 11 kg, dans la même laverie.',
      cotes: [101, 102, 101, 102].map((poids, i) => ({ l: i < 2 ? 596 : 605, p: 714, h: 850, poids, emb: emb(660, 768, 940) })),
      preparer: preparer60('Charge au sol de 2 820 N, soit environ 290 kg. Machine de 101 à 102 kg, à poser sur un sol plat et stable.'),
      associe: { bloc: SECHOIR, ref: 'PDR 510', titre: 'Sèche-linge Miele PDR 510, 10 kg', texte: 'Sa version COP est prévue pour le libre-service, avec monnayeur. Une charge sèche en 36 minutes.' },
      questions: [
        { q: 'Le système de paiement est-il compris ?', r: `Non. ${SES_NOTE} Jetons ou pièces : dites-nous ce que vous préférez pour votre clientèle.` },
        Q_POMPE,
        { q: 'PWM 907 ou PWM 511 en libre-service ?', barres: [['PWM 907', 7, '7 kg · 64 L'], ['PWM 511', 11, '11 kg · 100 L']], r: 'Le PWM 907 convient au linge courant d’une famille, pour {prix:PWM 907 SeS}. Le PWM 511 prend les couettes et les grosses charges, pour {prix:PWM 511 SES}. Beaucoup de laveries combinent les deux.' },
        Q_DELAI,
      ],
    },

    'PWM 511 SES': {
      ...socle(M511),
      titre: 'Lave-linge libre-service Miele PWM 511, 11 kg',
      gamme: 'Miele Professional · gamme Performance, version libre-service',
      versions: ['Avec chauffage électrique', 'Sans chauffage, eau chaude'],
      galerie: [vue.porte, vue.nid, vue.hublot],
      journee: { kg: 11, minutes: 54, cycles: 8, max: 14, temps: 'Temps d’occupation, en eau froide', phrase: 'Réglez le nombre de lavages que feraient vos clients dans une journée.', note: 'Combien de machines pour votre site ? Cela dépend de vos emplacements et de votre saison : nous le calculons avec vous.' },
      cartes: [
        carte('Couette', 'synthétique ou en plumes', 'La machine que vos clients cherchent', 'Dans un camping, c’est souvent la couette ou le sac de linge de la semaine qui ne rentre pas ailleurs.'),
        carte('70 cm', 'de large pour 11 kg', 'Une grosse capacité, un petit local', 'Le tambour de 100 litres tient dans la largeur d’une machine de 9 kg.'),
        carteEauChaude(M511, 'Un coût d’électricité réduit', 'Avec l’eau chaude du site, la machine chauffe très peu.'),
        carte('0,9 kW', 'en version sans chauffage', 'Alimentée par votre eau chaude', 'Une prise en 230 V suffit. La version sans chauffage évite de tirer du triphasé jusqu’à la laverie.'),
      ],
      nePasFaire: 'elle n’a ni bac à produits, ni pompe de vidange. La lessive arrive par pompes doseuses, et l’eau part dans un siphon de sol.',
      enUneFois: [[1, 'couette synthétique'], [2, 'oreillers synthétiques'], [1, 'couette en plumes'], [2, 'oreillers en plumes']],
      cotes: Array(2).fill({ l: 700, p: 845, h: 1020, poids: 148, emb: emb(750, 917, 1214) }),
      preparer: [
        ['Électricité, avec chauffage', 'Triphasé 400 V + neutre : 8,2 kW, protection 16 A.'],
        ['Électricité, sans chauffage', '230 V monophasé : 0,9 kW, protection 10 A.'],
        ...EAU_1, VIDANGE_1,
        ['Sol', 'Charge au sol de 2 577 N, soit environ 265 kg. Machine de 148 kg, à poser sur un sol plat et stable.'],
        ['Lessive', 'Pas de bac à produits : prévoyez les pompes doseuses (6 au maximum) et la place des bidons.'],
      ],
      associe: { bloc: SECHOIR, ref: 'PDR 514', titre: 'Sèche-linge Miele PDR 514, 14 kg', texte: 'La version COP est prévue pour le libre-service. Les couettes y ont de la place : 250 litres.' },
      questions: [
        { q: 'Avec ou sans chauffage ?', r: 'Les deux versions sont au même prix. Sans chauffage, la machine dépend entièrement de votre production d’eau chaude, mais se branche en 230 V. Avec chauffage, elle lave même si l’eau arrive froide. Nous regardons votre installation avant de conseiller.' },
        { q: 'Le système de paiement est-il compris ?', r: `Non. ${SES_NOTE}` },
        { q: 'Et si la laverie n’a pas de siphon de sol ?', r: 'Cette version se vide par une vanne DN 70 : le siphon est obligatoire. Sans siphon, le {lien:PWM 907 SeS} existe avec une pompe de vidange.' },
        Q_DELAI,
      ],
    },

    'PWM 514 / 520 SeS': {
      titre: 'Lave-linge libre-service Miele PWM 514 et PWM 520, 14 et 20 kg',
      gamme: 'Miele Professional · gamme Performance, version libre-service',
      chiffres: [['14 ou 20 kg', 'tambour de 130 ou 180 L'], ['49 min', 'le cycle en eau chaude'], ['30 000 h', 'de fonctionnement testées par Miele']],
      versions: ['PWM 514, 14 kg', 'PWM 520, 20 kg'],
      galerie: [vue.tactile, vue.porte, vue.nid],
      noteGalerie: NOTE,
      choixCout: 'Machine et raccordement',
      cycles: [['14 kg, eau froide', 109.2, 2.8], ['14 kg, eau chaude', 100.8, 0.98], ['20 kg, eau froide', 156, 4], ['20 kg, eau chaude', 144, 1.4]],
      sourceCycles: 'fiches techniques Miele PWM 514 et PWM 520 libre-service, numéros de matériel 11580330 et 11580370',
      cartes: [
        carteImg(vue.tactile, 'Le client choisit, la machine fait', 'L’écran tactile se programme pour des clients qui ne connaissent pas la machine.'),
        carte('2', 'couettes synthétiques dans la 20 kg', 'Le linge d’une semaine en un tour', 'Ou quatre oreillers. La 14 kg prend une couette ou trois oreillers, d’après Miele.'),
        carteImg(vue.porte, 'Une grande porte, facile à charger', 'Ouverture de 415 mm, à 180° : même un sac de linge plein se vide d’un geste.'),
        carte('12', 'pompes doseuses raccordables', 'Vous maîtrisez la lessive', 'Le dosage est automatique : pas de mousse, pas de lessive inadaptée apportée par les clients.'),
      ],
      nePasFaire: 'elles n’ont ni bac à produits, ni pompe de vidange. Il faut des pompes doseuses et un siphon de sol.',
      porteDepart: 1000,
      cotes: [
        { l: 799, p: 986, h: 1350, poids: 272, emb: emb(1090, 1130, 1480) },
        { l: 924, p: 926, h: 1450, poids: 385, emb: emb(1090, 1130, 1585) },
      ],
      preparer: [
        ['Électricité, 14 kg', 'Triphasé 400 V + neutre. 9,6 kW, dont 9 kW de chauffage. Protection 16 A.'],
        ['Électricité, 20 kg', 'Triphasé 400 V + neutre. 16 kW, dont 15 kW de chauffage. Protection 25 A.'],
        ['Eau', '2 arrivées d’eau froide et 1 d’eau chaude, tuyaux 1/2 pouce. En option : 2 arrivées d’eau dure.'],
        VIDANGE_1,
        ['Sol', 'Charge au sol de 4 414 N (environ 450 kg) pour la 14 kg, 5 716 N (environ 585 kg) pour la 20 kg. Sol porteur et plan.'],
        ['Ventilation', 'Chaque machine dégage 6,48 MJ de chaleur par heure dans la pièce : la laverie doit être aérée.'],
      ],
      associe: { bloc: SECHOIR, ref: 'PDR 518', titre: 'Sèche-linge Miele PDR 518, 18 kg', texte: 'Sa version COP est prévue pour le libre-service. Il prend la charge complète de la 14 kg.' },
      questions: [
        { q: '14 ou 20 kg ?', barres: [['PWM 514', 14, '14 kg · 130 L'], ['PWM 520', 20, '20 kg · 180 L']], r: 'La 20 kg coûte {ecart} de plus. Elle vaut la peine si vos clients viennent laver des couettes ou le linge d’un groupe. Pour une laverie de camping, une 14 kg à côté de machines de 7 ou 11 kg couvre la plupart des besoins.' },
        { q: 'Le système de paiement est-il compris ?', r: `Non. ${SES_NOTE}` },
        Q_DELAI,
      ],
    },

    'PDW 909 + PDR 909': {
      titre: 'Colonne lave-linge et sèche-linge Miele PDW 909, 9 kg',
      gamme: 'Miele Professional · gamme Performance Plus',
      chiffres: [['9 + 9 kg', 'un lavage et un séchage en même temps'], ['45 min', 'le lavage en eau chaude, 36 le séchage'], ['69 cm', 'de large au sol']],
      versions: ['Gris acier', 'Inox'],
      galerie: [v.colonne909, vue.porte, vue.nid],
      noteGalerie: NOTE,
      journee: { titre: 'Une journée avec la colonne', kg: 9, minutes: 45, cycles: 6, max: 10, temps: 'Temps de lavage, en eau chaude', note: 'Le séchage se fait en même temps que le lavage suivant : 36 minutes contre 45, le séchoir n’est jamais en retard.' },
      choixCout: 'Opération',
      cycles: [['Laver et sécher', 59.4, 4.86], ['Laver, en eau chaude', 59.4, 0.27], ['Sécher', null, 4.59]],
      sourceCycles: '6,6 L et 0,03 kWh par kilo au lavage, 0,51 kWh par kilo au séchage, fiche technique Miele PDW 909, numéro de matériel 11969160',
      noteCout: 'Calcul pour 9 kg de linge. Lessive et production d’eau chaude non comptées.',
      cartes: [
        carteImg(v.colonne909, 'Une buanderie complète sur un demi-mètre carré', 'Lave-linge en bas, séchoir en haut : 69 cm de large et 76 cm de profondeur au sol.'),
        carte('36 min', 'le séchage, 45 le lavage', 'Les deux tournent ensemble', 'Pendant qu’une charge sèche, la suivante lave. La colonne travaille sans temps mort.'),
        carte('47 %', 'd’humidité restante', 'Le séchoir a moins à faire', 'Le lave-linge essore à 1 300 tr/min. Avec un rinçage chaud, il ne reste que 44 % d’humidité.'),
        carte('6', 'pompes doseuses raccordables', 'Le dosage automatique est prévu', 'La colonne accepte aussi un monnayeur, en option, pour une laverie en libre-service.'),
      ],
      nePasFaire: 'elle ne se passe pas de gaine : le séchoir rejette l’air humide dehors. Et avec 1 940 mm de haut, le passage se vérifie avant la commande.',
      enUneFois: [[204, 'torchons de 22 g'], [42, 'serpillières coton de 40 cm'], [1, 'couette synthétique'], [2, 'oreillers synthétiques']],
      cotes: Array(2).fill({ l: 692, p: 761, h: 1940, poids: 208 }),
      preparer: [
        ['Électricité', 'Deux alimentations en triphasé 400 V + neutre : 8,2 kW et 16 A pour le lave-linge, 8,2 kW et 16 A pour le séchoir.'],
        ['Eau', '1 arrivée d’eau froide et 1 d’eau chaude, tuyaux 1/2 pouce, raccords 3/4 de pouce.'],
        ['Évacuation', 'Pompe de vidange, sortie DN 22 : pas besoin de siphon de sol.'],
        ['Air', 'Une gaine vers l’extérieur et une entrée d’air dans le local. Nous les dimensionnons au relevé.'],
        ['Sol', 'Charge au sol de 3 235 N, soit environ 330 kg. Colonne de 208 kg, à poser sur un sol plat et stable.'],
        ['Hauteur', '1 940 mm : vérifiez la hauteur sous plafond et sous les portes.'],
      ],
      questions: [
        { q: 'Colonne ou deux machines séparées ?', r: 'Deux machines côte à côte ({lien:PWM 909} et {lien:PDR 910}) coûtent {prix:PWM 909} et {prix:PDR 910}. La colonne coûte {prix:PDW 909 + PDR 909} et prend deux fois moins de place au sol. Si vous avez la place, les machines séparées se chargent plus confortablement.' },
        { q: 'Peut-on l’utiliser en libre-service ?', r: 'Oui, un système de paiement est possible en option. Dites-le-nous dès le devis, pour prévoir le raccordement.' },
        Q_DELAI,
      ],
    },

    'PWM 927': {
      ...socle(M927),
      versions: V7,
      galerie: [vue.tactile, vue.porte],
      journee: { kg: 27, minutes: 57, cycles: 6, max: 10 },
      cartes: [
        carte('27 kg', 'dans un tambour de 240 L', 'La blanchisserie change d’échelle', 'Une seule charge remplace trois machines de 9 kg. Moins de manipulations, moins d’attente.'),
        carteEauChaude(M927, 'Trois fois et demie moins d’électricité', 'Sur cette taille, le raccordement à l’eau chaude devient vite intéressant.'),
        carte('46 %', 'd’humidité restante', 'Il essore comme un petit', 'À 1 100 tr/min, le facteur G atteint 541. Avec un rinçage chaud, il ne reste que 41 % d’humidité.'),
        carte('7', 'versions au catalogue', 'Adaptée à votre site', 'Électrique, chauffe réduite ou vapeur. Avec pesée, robinet de prélèvement ou tambour pour grosses salissures.'),
      ],
      nePasFaire: 'elle ne s’installe pas sur un plancher ordinaire. Avec 643 kg, il lui faut une dalle, un accès dégagé et un siphon de sol.',
      enUneFois: [[620, 'torchons de 22 g'], [142, 'serpillières coton de 40 cm'], [3, 'couettes synthétiques'], [6, 'oreillers synthétiques']],
      porteDepart: 1200, porteMax: 1600,
      cotes: cotes7(1226, 643, 665),
      preparer: preparerGros('25,6', 50, '13,6', 25, 'Charge au sol de 8 993 N, soit environ 915 kg. Machine de 643 kg, à poser sur une dalle. Version à pesée : 665 kg et 9 240 N.', '4,7'),
      associe: { bloc: SECHOIR, ref: 'PDR 928', titre: 'Sèche-linge Miele PDR 928, 28 kg', texte: 'Les 27 kg lavés sèchent en une fois, en 24 minutes. En électrique ou au gaz.' },
      questions: [
        { q: 'PWM 927 ou PWM 935 ?', barres: [['PWM 927', 27, '27 kg · 240 L'], ['PWM 935', 35, '35 kg · 320 L']], r: 'Le PWM 935 lave 8 kg de plus, pour {prix:PWM 935} au lieu de {prix:PWM 927}. L’encombrement est presque le même, mais il demande 63 A au lieu de 50 A et laisse un peu plus d’humidité dans le linge (51 % au lieu de 46 %).' },
        Q_CHAUFFE('25,6', 50, '13,6', 25),
        { q: 'À quoi sert le tambour pour grosses salissures ?', r: 'C’est une version pour le linge très sale. Elle coûte {ecart:3-0} de plus. Pour du linge d’hôtel ou d’EHPAD classique, la version électrique standard suffit.' },
        Q_DELAI,
      ],
    },

    'PWM 935': {
      ...socle(M935),
      versions: V7,
      galerie: [vue.tactile, vue.porte],
      journee: { kg: 35, minutes: 61, cycles: 6, max: 10 },
      cartes: [
        carte('35 kg', 'dans un tambour de 320 L', 'Le plus grand format de notre catalogue Miele', 'Pour les établissements qui comptent leur linge en centaines de kilos par jour.'),
        carteEauChaude(M935, 'Douze minutes gagnées par charge', 'À raison de plusieurs cycles par jour, c’est une charge de plus dans la journée.'),
        carte('800', 'torchons de 22 g en une fois', 'Tout le linge d’un service', 'Ou quatre couettes synthétiques, d’après les capacités publiées par Miele.'),
        carteImg(vue.tactile, 'Pilotée comme les petites', 'Même écran tactile et mêmes programmes que les PWM 912 et 916. L’équipe n’a rien à réapprendre.'),
      ],
      nePasFaire: 'elle n’est pas économique à moitié vide. Si vos charges varient, la version à pesée ajuste l’eau et les produits, ou deux machines plus petites conviennent mieux.',
      enUneFois: [[800, 'torchons de 22 g'], [184, 'serpillières coton de 40 cm'], [4, 'couettes synthétiques'], [8, 'oreillers synthétiques']],
      porteDepart: 1200, porteMax: 1600,
      cotes: cotes7(1275, 658, 680),
      preparer: preparerGros('31,6', 63, '16,6', 35, 'Charge au sol de 9 458 N, soit environ 965 kg. Machine de 658 kg, à poser sur une dalle. Version à pesée : 680 kg et 9 715 N.', '6,1'),
      associe: { bloc: SECHOIR, ref: 'PDR 944', titre: 'Sèche-linge Miele PDR 944, 44 kg', texte: 'Un tambour de 800 litres, pour sécher les 35 kg en une fois, en 28 minutes.' },
      questions: [
        { q: 'Un PWM 935 ou deux PWM 916 ?', r: 'Deux {lien:PWM 916} lavent 32 kg en 49 minutes, contre 35 kg en 61 minutes pour un PWM 935. Ils permettent de séparer les linges et de continuer si l’un s’arrête. Un PWM 935 coûte {prix:PWM 935}, un PWM 916 {prix:PWM 916}. Nous comparons avec vos volumes.' },
        Q_CHAUFFE('31,6', 63, '16,6', 35),
        { q: 'Quand prendre la version à pesée ?', r: 'Quand les charges varient beaucoup. La machine pèse le linge, puis dose l’eau et les produits sur la charge réelle. Elle coûte {ecart:4-0} de plus et mesure 62 mm de plus en hauteur.' },
        Q_DELAI,
      ],
    },

    'HM 16-83': {
      titre: 'Repasseuse à cylindre Miele HM 16-83, 83 cm',
      gamme: 'Miele Professional',
      chiffres: [['83 cm', 'de largeur de repassage'], ['15 kg/h', 'de linge, à 20 % d’humidité'], ['4,5 m/min', 'de vitesse maximale']],
      galerie: [v.assise, v.drap],
      noteGalerie: NOTE,
      journee: { titre: 'Une journée avec la HM 16-83', kg: 15, cycles: 2, max: 6, phrase: 'Réglez le temps que votre équipe passe au repassage dans une journée.', curseur: 'Heures de repassage par jour', quantite: 'Linge repassé par jour, au maximum', note: 'Rendement maximal annoncé par Miele : 15 kg par heure, avec un linge à 20 % d’humidité. Les petites pièces prennent plus de temps que les nappes.' },
      cartes: [
        carteImg(v.assise, 'On repasse assis', 'La machine se règle pour travailler assis, les deux mains sur le linge. Le dos et les épaules apprécient.'),
        carte('Pied', 'commande par pédale', 'Les mains restent sur le linge', 'La pédale lance et arrête le cylindre. On guide la pièce sans lâcher.'),
        carte('4', 'roulettes', 'Elle se range après le service', 'Avec 40 kg et 38 cm de profondeur, elle se déplace et tient contre un mur.'),
        carteImg(v.drap, 'Un linge net en un passage', 'Serviettes, taies, chemins de table : le cylindre donne un tombé régulier, difficile à obtenir au fer.'),
      ],
      nePasFaire: 'elle ne repasse pas les vêtements ni les housses ouvertes. Au-delà de 83 cm, la pièce doit être pliée : pour les nappes, voyez la {lien:PRI 210}.',
      lieu: 'l’emplacement',
      cotes: [{ l: 1050, p: 380, h: 960, poids: 40, emb: emb(1110, 445, 1010) }],
      preparer: [
        ['Électricité', '230 V monophasé : de 2,8 à 3,3 kW, protection 16 A.'],
        ['Emplacement', '1 050 mm de large et 380 mm de profondeur, avec de la place devant pour s’asseoir et poser le linge.'],
        ['Linge', 'Le linge doit arriver légèrement humide, autour de 20 %. Un séchoir à sonde d’humidité s’arrête au bon moment.'],
      ],
      associe: { bloc: 'Pour ce que le cylindre ne repasse pas', ref: 'PIB 100', titre: 'Centre de repassage vapeur PIB 100', texte: 'Table, fer et générateur réunis : vestes, chemises et tabliers passent ici.' },
      questions: [
        { q: 'HM 16-83 ou PRI 210 ?', barres: [['HM 16-83', 83, '83 cm'], ['PRI 210', 100, '100 cm']], r: 'La PRI 210 repasse jusqu’à 30 kg par heure, contre 15 pour la HM 16-83, et son cylindre fait un mètre. Elle coûte {prix:PRI 210} au lieu de {prix:HM 16-83} et demande du triphasé. Pour des serviettes et des taies, la HM 16-83 suffit.' },
        { q: 'Faut-il un branchement spécial ?', r: 'Non, une prise en 230 V protégée en 16 A. Elle doit être réservée à la repasseuse, qui prend jusqu’à 3,3 kW.' },
        Q_DELAI,
      ],
    },

    'PRI 210': {
      titre: 'Repasseuse à cylindre Miele PRI 210, 1 m',
      gamme: 'Miele Professional',
      chiffres: [['1 m', 'de largeur de repassage'], ['30 kg/h', 'à 15 % d’humidité, 35 en EPR'], ['20 000 h', 'de fonctionnement testées par Miele']],
      versions: ['Standard', 'EPR, extraction de l’air'],
      galerie: [v.pedale, v.drap],
      noteGalerie: NOTE,
      journee: { titre: 'Une journée avec la PRI 210', kg: 30, cycles: 3, max: 8, phrase: 'Réglez le temps que votre équipe passe au repassage dans une journée.', curseur: 'Heures de repassage par jour', quantite: 'Linge repassé par jour, au maximum', note: 'Rendement maximal annoncé par Miele pour la version standard : 30 kg par heure, avec un linge à 15 % d’humidité.' },
      cartes: [
        carteImg(v.pedale, 'Tout se commande au pied', 'Une barre sur toute la largeur lance et arrête le cylindre. Les deux mains restent sur la nappe.'),
        carte('4 m/min', 'de vitesse réglable', 'Vous choisissez le rythme', 'De 1,5 à 4 mètres par minute : lentement pour une nappe épaisse, vite pour des serviettes.'),
        carte('Tactile', 'avec programmes favoris', 'Le bon réglage, tout de suite', 'L’écran garde les températures et les vitesses de vos linges habituels.'),
        carteImg(v.drap, 'Des nappes prêtes à poser', 'Un passage suffit sur un linge à la bonne humidité. Les plis disparaissent, le tombé est net.'),
      ],
      nePasFaire: 'elle ne plie pas le linge et ne repasse pas les vêtements. Un drap se passe plié en deux ou en trois.',
      lieu: 'l’emplacement',
      cotes: Array(2).fill({ l: 1579, p: 476, h: 1032, poids: 122, emb: emb(1763, 660, 1374) }),
      preparer: [
        ['Électricité', 'Triphasé 400 V + neutre. Puissance totale 5 kW, dont 4,5 kW de chauffage. Protection 16 A.'],
        ['Air', 'Le repassage dégage de la vapeur. En version EPR, un kit extrait l’air : prévoyez son évacuation.'],
        ['Sol', 'Charge au sol de 1 220 N, soit environ 125 kg. Machine de 122 kg.'],
        ['Ventilation', 'La repasseuse dégage 4,5 MJ de chaleur par heure dans la pièce : elle doit être aérée.'],
      ],
      associe: { bloc: 'Pour ce que le cylindre ne repasse pas', ref: 'PIB 100', titre: 'Centre de repassage vapeur PIB 100', texte: 'Table, fer et générateur réunis, pour les vestes, chemises et tenues de service.' },
      questions: [
        { q: 'À quoi sert la version EPR ?', r: 'Elle aspire l’air et la vapeur à travers le cylindre perforé. Le linge sèche plus vite : 35 kg par heure au lieu de 30, et la pièce reste plus saine. Elle coûte {ecart} de plus. C’est utile dans une petite buanderie.' },
        { q: 'Faut-il sécher le linge avant ?', r: 'En partie. Miele donne ses rendements avec 15 % d’humidité dans le linge. Un séchoir à sonde d’humidité, réglé sur un séchage pour repassage, sort le linge au bon moment.' },
        Q_DELAI,
      ],
    },
  };
};

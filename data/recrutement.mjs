// ---------------------------------------------------------------------------
// OFFRES D'EMPLOI
//
// Source unique pour la page /recrutement, les pages d'offre, le schéma
// JobPosting lu par Google for Jobs, et la liste déroulante du formulaire de
// candidature. Ajouter une offre ici suffit : la page, le sitemap, le menu du
// formulaire et le balisage suivent.
//
// ⚠️  DEUX CHAMPS À SURVEILLER
//
//     `publieeLe` et `valideJusquau` ne sont pas décoratifs : Google for Jobs
//     retire une offre dont la date de validité est dépassée, et signale en
//     Search Console celles qui n'en portent pas. Une offre pourvue doit
//     passer à `active: false` — la page bascule alors en « poste pourvu »
//     plutôt que de disparaître (une page qui disparaît renvoie un 404 aux
//     candidats qui ont gardé le lien, et fait perdre le référencement acquis).
//
//     `salaire` est affiché ET balisé. La directive européenne 2023/970 sur la
//     transparence des rémunérations imposera de communiquer la rémunération
//     initiale ou sa fourchette avant le premier entretien ; sa transposition
//     française a pris du retard, mais afficher la fourchette est déjà la
//     bonne habitude — et c'est ce qui fait le plus monter le nombre de
//     candidatures sur un poste technique.
// ---------------------------------------------------------------------------

// Les candidatures ne vont pas dans la boîte partagée de l'équipe : un CV
// contient un nom, une adresse, un parcours, parfois une date de naissance. Il
// s'arrête à la direction. C'est aussi l'adresse que l'annonce diffusée sur les
// réseaux indique, et les deux doivent rester les mêmes.
export const emailRecrutement = 'direction@sodilame.fr';

export const offres = [
  {
    slug: 'technicien-maintenance-cuisine-professionnelle',
    active: true,

    titre: 'Technicien de maintenance en cuisine professionnelle (H/F)',
    // Libellé du menu « Poste » et de la carte /recrutement : il doit se
    // distinguer de l'offre blanchisserie.
    titreCourt: 'Technicien cuisine professionnelle',
    contrat: 'CDI',
    contratSchema: 'FULL_TIME',
    tempsTravail: '35 h, du lundi au vendredi',
    lieu: 'Saint-Martin-de-Crau (13310)',
    // Session de recrutement ouverte le 22/12/2026 pour une prise de poste en
    // mars 2027 (première diffusion : 05/10/2026). `publieeLe` a été remise à
    // jour : Google for Jobs fait descendre puis disparaître les offres dont
    // la date de publication vieillit, même quand elles restent valides.
    publieeLe: '2026-12-22',
    valideJusquau: '2027-03-31',

    // Affichée sur la page et dans le balisage (jobStartDate).
    priseDePoste: { date: '2027-03-01', texte: 'Mars 2027' },

    // Fourchette affichée et balisée. Décision du 05/10/2026 : la fourchette
    // seule, sans détailler le salaire d'embauche — la page est lue aussi par
    // les salariés en poste.
    salaire: {
      min: 2000,
      max: 3500,
      devise: 'EUR',
      unite: 'MONTH',
      texte: 'De 2 000 à 3 500 € brut par mois selon expérience',
    },

    accroche:
      "Dépanner un four qui s'arrête en plein service, remettre une chambre froide en température, installer une laverie neuve : un métier technique, varié, où l'on voit le résultat de sa journée.",

    resume:
      "Nous cherchons quelqu'un de curieux et débrouillard, à l'aise avec un tournevis comme avec un multimètre. Le matériel de cuisine professionnelle, ça s'apprend : nous nous chargeons de la formation.",

    missions: [
      "Dépanner les équipements de nos clients : fours, lave-vaisselle, lave-verres, matériel de froid, machines de laverie et de buanderie.",
      "Assurer les visites d'entretien préventif chez les établissements sous contrat.",
      "Installer et raccorder le matériel neuf, le mettre en service et montrer son fonctionnement à l'équipe de cuisine.",
      "Rédiger le compte rendu d'intervention et signaler ce qui devra être repris.",
    ],

    profil: [
      "De bonnes bases en électricité et en plomberie — le reste s'apprend chez nous.",
      "Le goût du diagnostic : comprendre <i>pourquoi</i> une machine est tombée en panne, pas seulement la faire repartir.",
      "Le permis B, indispensable : vous êtes en tournée chez les clients toute la journée.",
      "La capacité à travailler seul chez un client, et à dire quand on ne sait pas.",
    ],

    // Argument décisif sur ce poste : nous recrutons sur le potentiel, pas sur
    // la connaissance préalable d'un matériel que personne n'apprend à l'école.
    debutantAccepte: true,

    avantages: [
      { titre: 'CDI 35 h du lundi au vendredi', detail: "Pas d'astreinte le week-end imposée à l'embauche." },
      { titre: 'Véhicule technique équipé', detail: 'Outillage fourni, stock de pièces embarqué.' },
      { titre: 'Carte professionnelle pour les repas', detail: 'Les midis sont pris en charge.' },
      { titre: 'Heures supplémentaires payées', detail: 'Payées sur la fiche de paie, pas récupérées en repos.' },
      { titre: 'Formations constructeurs', detail: 'Rational, Winterhalter, Nordisk et les autres marques que nous installons.' },
      { titre: 'Évolution vers le froid', detail: "Possibilité de passer l'attestation d'aptitude aux fluides frigorigènes." },
    ],

    // Dire ce que le poste n'est pas vaut mieux qu'un candidat qui démissionne
    // au bout de six semaines.
    franchise: [
      "Vous passerez du temps sur la route : notre zone couvre les Bouches-du-Rhône, le Gard et le Vaucluse.",
      "Une cuisine professionnelle en plein service est chaude, bruyante et pressée. Y intervenir demande du sang-froid.",
      "Certaines journées finissent plus tard que prévu, parce qu'un restaurant doit rouvrir le soir même. Ces heures-là sont payées.",
    ],

    // Photos prises par SODILAME chez ses clients (fournies par Mathieu le
    // 22/12/2026), exportées sans métadonnées. Aucun client nommé.
    photosTitre: 'Le matériel sur lequel vous travaillerez',
    photosTexte: "Des équipements que nous installons et que nous entretenons, photographiés chez nos clients.",
    photos: [
      {
        fichier: 'cuisine-unox-cheftop.jpg', largeur: 900, hauteur: 1200, etiquette: 'Unox',
        alt: 'Four mixte Unox Cheftop sur piètement inox, sous la hotte d’une cuisine de restaurant à côté d’un fourneau',
      },
      {
        fichier: 'cuisine-rational-selfcookingcenter.jpg', largeur: 900, hauteur: 1200, etiquette: 'Rational',
        alt: 'Four mixte Rational SelfCookingCenter dix niveaux sur son support, dans une cuisine de collectivité',
      },
      {
        fichier: 'cuisine-mkn-spacecombi.jpg', largeur: 900, hauteur: 1200, etiquette: 'MKN',
        alt: 'Four mixte compact MKN SpaceCombi sur piètement, avec son filtre à eau, dans une petite cuisine carrelée',
      },
      {
        fichier: 'cuisine-rational-ivario.jpg', largeur: 900, hauteur: 1200, etiquette: 'iVario',
        alt: 'Sauteuse multifonction Rational iVario Pro couvercle ouvert, raccordée dans une cuisine',
      },
      {
        fichier: 'cuisine-table-refrigeree.jpg', largeur: 900, hauteur: 1200, etiquette: 'Froid',
        alt: 'Table réfrigérée inox trois portes avec l’étiquette SAV SODILAME, dans le couloir d’une cuisine',
      },
      {
        fichier: 'cuisine-winterhalter-uc.jpg', largeur: 900, hauteur: 1200, etiquette: 'Laverie',
        alt: 'Lave-verres Winterhalter UC sur son socle à portillon, sous le comptoir d’un bar',
      },
      {
        fichier: 'cuisine-infrico-saladette.jpg', largeur: 1200, hauteur: 900, etiquette: 'Préparation',
        alt: 'Plan de travail réfrigéré Infrico à tiroirs, plan granit et vitrine à bacs gastronormes, dans une pizzeria',
      },
    ],

    motsCles: [
      'technicien de maintenance',
      'technicien SAV cuisine professionnelle',
      'dépannage four mixte',
      'frigoriste',
      'Saint-Martin-de-Crau',
      'Arles',
      'Bouches-du-Rhône',
    ],
  },

  // Ouverte le 22/12/2026, même session que l'offre cuisine (prise de poste en
  // mars 2027). Décisions de Mathieu : même fourchette de salaire, CDI 35 h,
  // et le poste est ouvert aux deux profils — technicien déjà formé sur le
  // matériel de blanchisserie, ou débutant que nous formons.
  {
    slug: 'technicien-maintenance-blanchisserie-professionnelle',
    active: true,

    titre: 'Technicien de maintenance en buanderie et blanchisserie professionnelle (H/F)',
    titreCourt: 'Technicien buanderie / blanchisserie',
    icone: 'buanderie',
    contrat: 'CDI',
    contratSchema: 'FULL_TIME',
    tempsTravail: '35 h, du lundi au vendredi',
    lieu: 'Saint-Martin-de-Crau (13310)',
    publieeLe: '2026-12-22',
    valideJusquau: '2027-03-31',
    priseDePoste: { date: '2027-03-01', texte: 'Mars 2027' },

    salaire: {
      min: 2000,
      max: 3500,
      devise: 'EUR',
      unite: 'MONTH',
      texte: 'De 2 000 à 3 500 € brut par mois selon expérience',
    },

    accroche:
      "Remettre en route le lave-linge d'un hôtel avant le départ des clients, régler les séchoirs d'une maison de retraite, installer la buanderie neuve d'un domaine : un métier technique, où le linge propre du lendemain dépend de vous.",

    resume:
      "Nous cherchons un technicien pour le matériel de buanderie et de blanchisserie de nos clients : lave-linge, séchoirs, repasseuses. Vous connaissez déjà ce matériel ? Votre expérience compte. Vous ne l'avez jamais dépanné ? Nous vous formons.",

    missions: [
      "Dépanner les machines de nos clients — lave-linge essoreurs, séchoirs, repasseuses et calandres — dans les hôtels, les établissements de santé, les campings, les restaurants et les laveries.",
      "Assurer l'entretien préventif : roulements, courroies, joints de porte, filtres à peluches, sondes de température, contrôle des sécurités.",
      "Installer et raccorder le matériel neuf (eau, électricité, évacuation, extraction des séchoirs), programmer les cycles et montrer son fonctionnement au personnel.",
      "Régler les pompes de dosage des produits lessiviels avec le client, pour un linge propre sans surconsommation.",
      "Rédiger le compte rendu d'intervention et signaler les machines en fin de vie.",
    ],

    profil: [
      "De bonnes bases en électricité — lire un schéma, mesurer au multimètre — et en plomberie.",
      "Une expérience sur du matériel de blanchisserie est un vrai plus, et elle sera reconnue dans la rémunération. Elle n'est pas obligatoire.",
      "Le goût du diagnostic : comprendre <i>pourquoi</i> une machine se met en défaut, qu'il s'agisse d'une courroie, d'un variateur ou d'une carte électronique.",
      "Le permis B, indispensable : vous êtes en tournée chez les clients toute la journée.",
      "La capacité à travailler seul chez un client, et à dire quand on ne sait pas.",
    ],

    // Les deux profils sont bienvenus : l'encadré et la ligne « Expérience »
    // le disent, au lieu du texte générique de l'offre cuisine.
    debutantAccepte: true,
    experienceTexte: 'Expérimenté ou débutant formé par nos soins',
    debutantTitre: 'Expérimenté ou débutant ? Les deux nous intéressent.',
    debutantTexte:
      "Le dépannage des machines de blanchisserie ne s'apprend pas à l'école : nous formons sur notre matériel, en binôme, jusqu'à ce que vous soyez autonome. Et si vous avez déjà travaillé sur ce matériel, chez un fabricant, un loueur ou une blanchisserie, tant mieux : vous serez autonome plus vite, et votre rémunération en tiendra compte.",

    avantages: [
      { titre: 'CDI 35 h du lundi au vendredi', detail: "Pas d'astreinte le week-end imposée à l'embauche." },
      { titre: 'Véhicule technique équipé', detail: 'Outillage fourni, stock de pièces embarqué.' },
      { titre: 'Carte professionnelle pour les repas', detail: 'Les midis sont pris en charge.' },
      { titre: 'Heures supplémentaires payées', detail: 'Payées sur la fiche de paie, pas récupérées en repos.' },
      { titre: 'Formations constructeurs', detail: 'Miele Professional, Girbau, Danube : les marques de blanchisserie que nous vendons et installons.' },
      { titre: 'Polyvalence si vous le souhaitez', detail: 'Laverie vaisselle et cuisine professionnelle, aux côtés de nos autres techniciens.' },
    ],

    franchise: [
      "Vous passerez du temps sur la route : notre zone couvre les Bouches-du-Rhône, le Gard et le Vaucluse.",
      "Une buanderie, c'est souvent un local chaud et humide, où les machines tournent tous les jours. Une machine arrêtée, c'est du linge qui ne sera pas prêt le lendemain : on attend de vous du sang-froid et de la méthode.",
      "Le poste est physique : un lave-linge professionnel pèse plusieurs centaines de kilos. La manutention se fait à deux et avec le bon matériel, mais il faut aimer le terrain.",
    ],

    // Photos prises par SODILAME chez ses clients (fournies par Mathieu le
    // 22/12/2026), exportées sans métadonnées. Aucun client nommé.
    photosTitre: 'Le matériel sur lequel vous travaillerez',
    photosTexte: "Des machines que nous avons installées et que nous entretenons, photographiées chez nos clients.",
    photos: [
      {
        fichier: 'buanderie-girbau-lave-linge-ecran.jpg', largeur: 900, hauteur: 1200, etiquette: 'Girbau',
        alt: 'Lave-linge essoreur Girbau à écran tactile en fin de cycle, installé dans une buanderie',
      },
      {
        fichier: 'buanderie-girbau-calandre.jpg', largeur: 900, hauteur: 1200, etiquette: 'Calandre',
        alt: 'Calandre Girbau PB5119 raccordée à son conduit d’extraction en inox, dans une buanderie en sous-sol',
      },
      {
        fichier: 'buanderie-miele-lave-linge.jpg', largeur: 900, hauteur: 1200, etiquette: 'Miele',
        alt: 'Lave-linge Miele Professional gris acier à écran tactile et arrêt d’urgence, avec l’étiquette SAV SODILAME',
      },
      {
        fichier: 'buanderie-miele-dosage.jpg', largeur: 900, hauteur: 1200, etiquette: 'Dosage',
        alt: 'Deux lave-linge Miele Professional blancs sous une rangée de pompes de dosage automatique des produits lessiviels',
      },
    ],

    secteur: 'Blanchisserie et buanderie professionnelles',
    qualifications:
      'Permis B. Bases en électricité et en plomberie. Expérience en blanchisserie appréciée ; débutant motivé accepté, formation assurée en interne.',

    motsCles: [
      'technicien blanchisserie',
      'technicien buanderie industrielle',
      'dépannage lave-linge professionnel',
      'technicien SAV laverie',
      'Saint-Martin-de-Crau',
      'Arles',
      'Bouches-du-Rhône',
    ],
  },
];

export const offresActives = offres.filter((o) => o.active);

/** Les choix du menu « Poste » du formulaire de candidature. */
export const postes = [
  ...offresActives.map((o) => o.titreCourt),
  'Candidature spontanée',
];

/** Une candidature spontanée reste possible même sans offre ouverte. */
export const SPONTANEE = 'Candidature spontanée';

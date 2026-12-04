// ---------------------------------------------------------------------------
// « À COMMANDER AVEC » — produits complémentaires des fiches machine
// (accord de la direction du 03/12/2026)
//
// Clé : champ `ref` de la fiche machine. Valeur : `ref` des fiches proposées,
// dans l'ordre d'affichage (quatre au plus). Le build affiche le bloc sous les
// caractéristiques ; un produit retiré de la vente dans l'administration en
// disparaît de lui-même (panier.js), et un test vérifie que chaque référence
// existe.
// ---------------------------------------------------------------------------
const UC = ['F420e', 'B100N', 'A15MC', 'Sel régénérant fin'];
const EAU_OSMOSEE = ['F420e', 'B2S', 'A15MC', 'SEL25'];
const PT = ['F300', 'B100N', 'A15MC', 'Sel régénérant fin'];
const USTENSILES = ['F8700', 'F6800', 'B100N', 'A70LS'];
const ICOMBI_PRO = ['56.01.535', '56.00.562', '56.01.912', '56.01.914'];
const ICOMBI_CLASSIC = ['56.01.535', '56.00.562'];
const LAVE_LINGE = ['ProCare Tex 10 A', 'ProCare Tex 11', 'ProCare Tex 70 S', 'ProCare Tex 10 B+'];
const GLACONS = ['Filtre ITV', 'Cartouche ITV', 'CALKLIN'];

export const complements = {
  // Winterhalter — laverie
  'UC-S': UC,
  'UC-M': UC,
  'UC-L': UC,
  'UC-XL': UC,
  'UC Excellence': EAU_OSMOSEE,
  'Pack CARSAT': EAU_OSMOSEE,
  'PT-M': PT,
  'PT-L': PT,
  'PT-XL': PT,
  'UF-M': USTENSILES,
  'UF-L': USTENSILES,
  'UF-XL': USTENSILES,
  'GS 630': USTENSILES,
  'MonoMatik 3': ['SEL25'],
  'DuoMatik 3': ['SEL25'],
  'BiBloc Compact': ['SEL25'],
  'AT Excellence': ['B2S', 'SEL25'],
  // RATIONAL — fours mixtes
  'iCombi Pro XS 6-2/3': ICOMBI_PRO,
  'iCombi Pro 6-1/1': ICOMBI_PRO,
  'iCombi Pro 10-1/1': ICOMBI_PRO,
  'iCombi Pro 6-2/1': ICOMBI_PRO,
  'iCombi Pro 10-2/1': ICOMBI_PRO,
  'iCombi Pro 20-1/1': ICOMBI_PRO,
  'iCombi Classic 6-1/1': ICOMBI_CLASSIC,
  'iCombi Classic 10-1/1': ICOMBI_CLASSIC,
  'iCombi Classic 6-2/1': ICOMBI_CLASSIC,
  'iCombi Classic 10-2/1': ICOMBI_CLASSIC,
  'iCombi Classic 20-1/1': ICOMBI_CLASSIC,
  // Miele Professional — lave-linge
  'PWM 906': LAVE_LINGE,
  'PWM 507': LAVE_LINGE,
  'PWM 508': LAVE_LINGE,
  'PWM 908': LAVE_LINGE,
  'PWM 506 MOPSTAR': LAVE_LINGE,
  'PWM 509': LAVE_LINGE,
  'PWM 909': LAVE_LINGE,
  'PWM 511': LAVE_LINGE,
  'PWM 912': LAVE_LINGE,
  'PWM 514': LAVE_LINGE,
  'PWM 916': LAVE_LINGE,
  'PWM 520': LAVE_LINGE,
  'PWM 1108': LAVE_LINGE,
  'PWM 927': LAVE_LINGE,
  'PWM 935': LAVE_LINGE,
  'PWM 907 SeS': LAVE_LINGE,
  'PWM 511 SES': LAVE_LINGE,
  'PWM 514 / 520 SeS': LAVE_LINGE,
  'PDW 909 + PDR 909': LAVE_LINGE,
  // ITV — machines à glaçons
  STELLA: GLACONS,
  GALA: GLACONS,
  'DELTA-MAX': GLACONS,
  ELEGANCE: GLACONS,
  QUASAR: GLACONS,
  SPIKA: GLACONS,
  'ICE QUEEN': GLACONS,
};

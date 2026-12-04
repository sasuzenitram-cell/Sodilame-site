// ---------------------------------------------------------------------------
// POSE GROUPÉE — lave-verres + traitement de l'eau (décision du 03/12/2026)
//
// Un lave-verres Winterhalter UC et son traitement d'eau (osmoseur, adoucisseur)
// posés ensemble demandent une seule intervention : c'est le tarif du pack
// CARSAT. Commandés séparément, chacun portait son forfait (350 € + 750 € +
// 750 € = 1 850 €). Désormais, quand une commande réunit les deux, chaque
// groupe « 1 lave-verres + jusqu'à 2 traitements d'eau » est facturé au prix du
// forfait du pack, par une ligne de remise.
//
// La règle est appliquée deux fois, avec le même calcul :
//   — par le serveur (api/commande.js), qui fait foi ;
//   — par le panier (static/assets/panier.js), pour l'afficher au client.
//     Le build lui transmet cette configuration (attribut data-poses).
// ---------------------------------------------------------------------------
export const POSES_GROUPEES = [
  {
    id: 'carsat',
    libelle: 'Pose groupée lave-verres + traitement de l’eau (tarif du pack CARSAT)',
    // Machines du groupe et traitements d'eau qui s'y rattachent (champ `ref` des fiches).
    machines: ['UC-S', 'UC-M', 'UC-L', 'UC-XL', 'UC Excellence'],
    traitements: ['AT Excellence', 'MonoMatik 3', 'DuoMatik 3', 'BiBloc Compact'],
    parMachine: 2,
    // Le prix d'un groupe est celui du forfait de cette fiche (modifiable dans
    // l'administration comme les autres forfaits).
    forfaitDe: 'Pack CARSAT',
  },
];

/**
 * Montant de la remise d'une règle, à partir des lignes de la commande.
 *   lignes : [{ ref, qte, forfaitPrix }] — une ligne par machine, avec le prix
 *            unitaire de SON forfait (null si inconnu) ;
 *   prixGroupe : prix d'un groupe (forfait du pack).
 * Les lave-verres et traitements sont pris par forfait décroissant ; chaque
 * groupe absorbe jusqu'à `parMachine` traitements. Retourne 0 si rien à faire.
 */
export function remisePose(regle, lignes, prixGroupe) {
  if (typeof prixGroupe !== 'number') return 0;
  const unites = (refs) =>
    lignes
      .filter((l) => refs.includes(l.ref) && typeof l.forfaitPrix === 'number')
      .flatMap((l) => Array(l.qte).fill(l.forfaitPrix))
      .sort((a, b) => b - a);
  const m = unites(regle.machines);
  const t = unites(regle.traitements);
  const k = Math.min(t.length, regle.parMachine * m.length);
  if (!k) return 0;
  const g = Math.ceil(k / regle.parMachine);
  const somme = (l, n) => l.slice(0, n).reduce((s, x) => s + x, 0);
  const remise = somme(t, k) + somme(m, g) - g * prixGroupe;
  return remise > 0 ? Math.round(remise * 100) / 100 : 0;
}

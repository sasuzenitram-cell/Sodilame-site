// ---------------------------------------------------------------------------
// Assemblage commun des fiches des fournisseurs intégrés à partir de leurs
// exports Dolibarr (Atosa, groupe Furnotel, Angelo Po, Bartscher).
//
// Chaque fichier de marque écrit ses fiches à la main (textes SODILAME) et
// liste ses versions par v('<réf. exacte du tarif>', '<précision>'). Le prix
// et le lien de la fiche technique viennent de data/<cle>-tarif.mjs, généré
// par outils/tarif-dolibarr.py ; la photo, de data/<cle>-visuels.mjs.
// ---------------------------------------------------------------------------
export const v = (ref, court) => ({ ref, court });

/** Références des versions introuvables dans le tarif (doit rester vide). */
export const refsManquantes = (fiches, tarif) =>
  fiches.flatMap((f) => f.versions.map((x) => x.ref)).filter((r) => !(tarif[r]?.prix > 0));

/**
 * Fiches → produits de la boutique.
 *   fiche.cle    : clé de la photo dans `photos` ;
 *   fiche.marque : marque affichée ; fiche.credit : nom du « Visuel © ».
 * Les machines (`type: 'machine'`) reçoivent leur forfait dans produits.mjs ;
 * le reste est commandé chez le fabricant (`surCommande`).
 */
export function assembler(fiches, tarif, photos = {}) {
  return fiches.map((f) => {
    const { cle, versions, credit, ...reste } = f;
    return {
      creditVisuel: credit ?? f.marque,
      photo: photos[cle] ?? null,
      usages: [],
      ...(f.type === 'machine' ? {} : { surCommande: true }),
      ...reste,
      conditionnements: versions.map((x) => {
        const t = tarif[x.ref] || {};
        return {
          label: `${x.ref} · ${x.court}`,
          refFabricant: x.ref,
          prix: typeof t.prix === 'number' ? t.prix : null,
          ...(t.fiche ? { ficheFabricant: t.fiche, ficheTitre: `Fiche technique ${x.ref}` } : {}),
        };
      }),
    };
  });
}

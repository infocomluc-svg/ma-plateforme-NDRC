/* ═══════════════════════════════════════════════════════════════
   GRANDILIS (entreprise fictive) : prix, marges et règles de vente
   SEUL fichier à modifier pour changer un tarif ou une hypothèse.
   Le catalogue et l'offre PDF sont à refaire si les prix changent.
   ═══════════════════════════════════════════════════════════════ */
window.GRANDILIS = (function () {
  "use strict";
  const TVA = 0.055;       // taux des aides techniques pour malvoyants
  const MARGE = 0.60;      // marge commerciale, en part du prix public HT
  const REVENDEUR = 0.25;  // part laissée au revendeur (remise sur le prix public HT)
  const APPORTEUR = 0.20;  // commission de l'apporteur d'affaires, en part du prix public HT

  // Prix publics TTC, alignés sur ceux du marché en décembre 2026
  const GAMME = [
    { cle: "mobile", nom: "Mobile", ttc: 169.48, quoi: "support éclairé qui transforme un smartphone en agrandisseur, avec lecture à voix haute par application gratuite" },
    { cle: "table", nom: "Table", ttc: 967.50, quoi: "téléagrandisseur en forme de lampe, à relier à un téléviseur ou un ordinateur" },
    { cle: "voix", nom: "Voix", ttc: 1290, quoi: "le modèle Table, avec lecture du texte à voix haute" },
  ];
  const c = (x) => Math.round(x * 100 + 1e-6) / 100;
  GAMME.forEach((p) => {
    p.ht = c(p.ttc / (1 + TVA)); p.cout = c(p.ht * (1 - MARGE));
    p.achat = c(p.ht * (1 - REVENDEUR)); p.commission = c(p.ht * APPORTEUR);
  });

  // Issue d'un échange, selon le bilan sur 20
  const SEUIL_CLIENT = 12, SEUIL_REFLEXION = 8;
  // HYPOTHÈSES PÉDAGOGIQUES : appareils vendus sur 3 mois [Mobile, Table, Voix]
  // pour une démarche correcte (12 à 13), bonne (14 à 16), excellente (17 et plus).
  // Revendeur : ce qu'il commande. Prescripteur : ce qu'achètent les personnes qu'il oriente.
  const VENTES = {
    opticien:    [[1, 1, 0], [2, 1, 1], [3, 2, 1]],
    pharmacie:   [[2, 0, 0], [3, 1, 0], [5, 1, 0]],
    medical:     [[1, 1, 0], [2, 2, 1], [3, 3, 2]],
    association: [[1, 0, 0], [1, 1, 0], [2, 1, 1]],
    ophtalmo:    [[0, 1, 0], [1, 1, 1], [1, 2, 1]],
    ehpad:       [[0, 1, 0], [1, 1, 0], [1, 1, 1]],
    domicile:    [[1, 0, 0], [2, 0, 0], [2, 1, 0]],
    orthoptiste: [[0, 1, 0], [1, 1, 0], [1, 1, 1]],
    autrerev:    [[1, 0, 0], [1, 1, 0], [2, 1, 0]],
    autrepre:    [[1, 0, 0], [1, 1, 0], [1, 1, 0]],
  };

  const eur = (x) => x.toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") + "\u00a0€";
  const simple = (x) => eur(x).replace(/[\u202f\u00a0]/g, " "); // pour l'IA
  // Professionnel de santé : aucune commission possible
  const sante = (cible, ape) => cible === "ophtalmo" || cible === "orthoptiste" || (cible === "autrepre" && /^86/.test(ape || ""));

  /* Résultat commercial d'un prospect. Aucune IA ici : à démarche égale, résultat égal. */
  function vente({ cible, type, ape, note, objectif, interdit }) {
    const issue = interdit || note < SEUIL_REFLEXION || /^non/i.test(objectif || "") ? "Perdu" : note < SEUIL_CLIENT ? "En réflexion" : "Client";
    const q = issue === "Client" ? (VENTES[cible] || VENTES.autrepre)[note >= 17 ? 2 : note >= 14 ? 1 : 0] : [0, 0, 0];
    const rev = type === "Revendeur", com = !rev && !sante(cible, ape);
    const s = (f) => c(GAMME.reduce((t, p, i) => t + q[i] * f(p), 0));
    const ca = s((p) => (rev ? p.achat : p.ht)), cout = s((p) => p.cout), commission = com ? s((p) => p.commission) : 0;
    return { issue, q, ca, ttc: c(ca * (1 + TVA)), cout, commission, marge: c(ca - cout - commission) };
  }

  const faits = `L'ENTREPRISE GRANDILIS (fictive) conçoit, fabrique et vend des appareils pour personnes malvoyantes.
${GAMME.map((p) => `- Grandilis ${p.nom} : ${p.quoi}. Prix public ${simple(p.ttc)} TTC, soit ${simple(p.ht)} HT.`).join("\n")}
- Prise en main simple : brancher, connecter, allumer. Garantie 2 ans, assistance par téléphone. TVA à 5,5 %.
- Design de lampe, discret et non stigmatisant. Assemblage en atelier protégé, une part des bénéfices est versée à une association.
- L'appareil ne remplace ni un traitement ni un suivi médical.`;
  const offre = {
    Revendeur: `- Offre revendeur : 25 % de remise sur le prix public HT, soit des prix d'achat de ${GAMME.map((p) => simple(p.achat) + " (" + p.nom + ")").join(", ")}. Appareil de démonstration prêté 3 mois, formation d'une heure sur place, première commande sans minimum, paiement à 30 jours, livraison offerte dès 1 000 € HT.`,
    Prescripteur: `- Pour les prescripteurs : démonstration gratuite de 20 minutes, sans engagement. Aucune vente aux personnes accompagnées pendant la séance.
- Apporteur d'affaires : commission de 20 % du prix public HT par vente, possible seulement avec un accord écrit et une information claire des personnes. JAMAIS pour un professionnel de santé : ses règles professionnelles le lui interdisent.`,
  };
  return { TVA, MARGE, REVENDEUR, APPORTEUR, GAMME, SEUIL_CLIENT, SEUIL_REFLEXION, VENTES, eur, sante, vente, faits, offre };
})();

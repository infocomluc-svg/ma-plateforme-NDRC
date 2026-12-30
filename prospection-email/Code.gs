/* ═══════════════════════════════════════════════════════════════
   PROSPECTION PAR EMAIL — envoi de test, BTS NDRC
   À coller dans le tableur Google issu de modeles-emails.xlsx :
   Extensions > Apps Script.

   1. Donne à la plateforme les modèles d'emails du tableur.
   2. Envoie un email de test, avec sa pièce jointe.
   3. Tient le journal des envois.

   SÉCURITÉ : le destinataire n'est JAMAIS transmis par la page web.
   C'est toujours l'adresse écrite dans l'onglet « Reglages ».
   ═══════════════════════════════════════════════════════════════ */

const FUSEAU = "Europe/Paris";

function feuille_(nom) {
  const f = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(nom);
  if (!f) throw new Error("Onglet introuvable : " + nom);
  return f;
}

function lignes_(nom) {
  return feuille_(nom).getDataRange().getValues().slice(1).filter((l) => String(l[0]).trim());
}

function reglages_() {
  const r = {};
  lignes_("Reglages").forEach((l) => (r[String(l[0]).trim()] = String(l[1]).trim()));
  const nombre = (v, defaut) => (Number(v) > 0 ? Math.floor(Number(v)) : defaut);
  return {
    adresse: r["Adresse de test"] || "",
    code: r["Code de la classe"] || "",
    expediteur: r["Nom de l'expéditeur"] || "Exercice BTS NDRC",
    maxJour: nombre(r["Maximum par jour"], 80),
    maxLot: nombre(r["Maximum par lot"], 2),
  };
}

function modeles_() {
  return lignes_("Modeles").map((l) => ({
    cle: String(l[0]).trim(), cible: String(l[1]).trim(), etape: String(l[2]),
    objet: String(l[3]), corps: String(l[4]), piece: String(l[5]).trim(),
  }));
}

function pieces_() {
  return lignes_("Pieces jointes").map((l) => ({ cle: String(l[0]).trim(), nom: String(l[1]), url: String(l[2]).trim() }));
}

function reponse_(objet) {
  return ContentService.createTextOutput(JSON.stringify(objet)).setMimeType(ContentService.MimeType.JSON);
}

// ── La plateforme demande les modèles (ni l'adresse de test ni le code ne sont transmis)
function doGet() {
  try {
    return reponse_({ ok: true, modeles: modeles_(), pieces: pieces_(), maxLot: reglages_().maxLot });
  } catch (e) {
    return reponse_({ ok: false, erreur: e.message });
  }
}

// ── La plateforme demande un envoi de test
function doPost(e) {
  const verrou = LockService.getScriptLock();
  try {
    verrou.waitLock(20000);
    return reponse_(envoyer_(JSON.parse(e.postData.contents)));
  } catch (err) {
    return reponse_({ ok: false, erreur: err.message || "Erreur inconnue" });
  } finally {
    verrou.releaseLock();
  }
}

function envoyer_(d) {
  const r = reglages_();
  const texte = (v, max) => String(v == null ? "" : v).slice(0, max);

  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(r.adresse)) return { ok: false, erreur: "L'adresse de test n'est pas réglée dans le tableur." };
  if (r.code.length < 8) return { ok: false, erreur: "Le code de la classe n'est pas réglé dans le tableur (8 caractères au moins)." };
  if (texte(d.code, 100).trim() !== r.code) return { ok: false, erreur: "Code de la classe incorrect.", codeFaux: true };

  const objet = texte(d.objet, 200).replace(/[\r\n]+/g, " ").trim();
  const corps = texte(d.corps, 6000).trim();
  if (!objet || !corps) return { ok: false, erreur: "L'objet ou le message est vide." };

  // Plafond quotidien
  const memoire = PropertiesService.getScriptProperties();
  const jour = Utilities.formatDate(new Date(), FUSEAU, "yyyy-MM-dd");
  const compteur = JSON.parse(memoire.getProperty("compteur") || "{}");
  const dejaEnvoyes = compteur.jour === jour ? compteur.n : 0;
  if (dejaEnvoyes >= r.maxJour || MailApp.getRemainingDailyQuota() < 1) {
    return { ok: false, erreur: "Le nombre maximum d'envois du jour est atteint.", quota: true };
  }

  const prospect = texte(d.prospect, 150);
  const etudiant = texte(d.etudiant, 40);
  const message = {
    to: r.adresse,
    subject: "[EXERCICE] " + objet,
    name: r.expediteur,
    body: "EXERCICE PÉDAGOGIQUE - email de test, non envoyé au prospect.\n" +
      "Étudiant : " + etudiant + " | Prospect visé : " + prospect + "\n" +
      "------------------------------------------------------------\n\n" + corps,
  };

  // La page n'envoie qu'une clé : le fichier vient toujours du tableur
  const piece = pieces_().filter((p) => p.cle === d.piece)[0];
  if (piece) {
    const fichier = UrlFetchApp.fetch(piece.url, { muteHttpExceptions: true });
    if (fichier.getResponseCode() !== 200) return { ok: false, erreur: "Pièce jointe introuvable : " + piece.nom };
    message.attachments = [fichier.getBlob().setName(piece.nom + ".pdf")];
  }

  MailApp.sendEmail(message);
  memoire.setProperty("compteur", JSON.stringify({ jour: jour, n: dejaEnvoyes + 1 }));

  // Une valeur qui commence par = + - @ serait lue comme une formule par le tableur
  const sur = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v);
  feuille_("Journal").appendRow([
    Utilities.formatDate(new Date(), FUSEAU, "dd/MM/yyyy HH:mm"), sur(etudiant), sur(prospect),
    sur(texte(d.modele, 20)), sur(objet), piece ? piece.nom : "", "Envoyé",
  ]);
  return { ok: true, reste: r.maxJour - dejaEnvoyes - 1 };
}

// ── À lancer une fois depuis l'éditeur : donne les autorisations et envoie un premier test
function testerEnvoi() {
  const r = reglages_();
  const resultat = envoyer_({
    code: r.code, etudiant: "Test formateur", prospect: "Aucun", modele: "test", piece: pieces_()[0].cle,
    objet: "Le script d'envoi fonctionne", corps: "Si vous lisez ce message avec sa pièce jointe, l'installation est réussie.",
  });
  Logger.log(JSON.stringify(resultat));
  if (!resultat.ok) throw new Error(resultat.erreur);
}

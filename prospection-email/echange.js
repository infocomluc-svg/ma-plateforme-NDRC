/* ═══════════════════════════════════════════════════════════════
   ÉCHANGE AVEC LE PROSPECT (joué par l'IA), BTS NDRC
   Utilisé par prospection-email.html, après l'envoi de test.
   Même relais IA que les simulations de clients mécontents.

   CONFIDENTIALITÉ : les établissements trouvés sont réels. L'IA ne reçoit
   ni leur nom ni celui du contact (masqués ici), seulement l'activité et
   la ville. Elle joue un interlocuteur fictif.
   ═══════════════════════════════════════════════════════════════ */
window.ECHANGE = (function () {
  "use strict";
  const RELAIS = "https://simulations-ndrc.infocomluc.workers.dev/";
  const CLE = "prospectionEmail.echanges.v1";
  const MIN = 3, MAX = 8;
  const INTERET = ["Fermé", "Réservé", "Attentif", "Intéressé", "Convaincu"];
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const FAITS = window.GRANDILIS.faits, OFFRE = window.GRANDILIS.offre;
  const sante = (h) => h.ty === "Prescripteur" && (window.GRANDILIS.sante(h.ci || (h.a === "votre cabinet" ? "ophtalmo" : ""), h.ape));
  const PROFILS = {
    Revendeur: [
      "Tu es pressé et tu reçois beaucoup de démarchage. Tu veux savoir vite ce que cela te rapporte. Objection principale : le manque de temps, puis la marge.",
      "Tu as déjà un fournisseur pour ce type de matériel. Tu veux comprendre ce que Grandilis apporte de plus. Objection principale : la concurrence.",
      "Tu trouves le produit cher pour ta clientèle et tu crains le stock invendu. Objection principale : le prix, puis le risque.",
      "Tu es curieux mais tu connais mal la basse vision. Tu crains que ton équipe ne sache pas conseiller. Objection principale : la compétence de l'équipe, puis l'assistance.",
      "Tu penses qu'une tablette ou une simple loupe suffit à tes clients, pour moins cher. Objection principale : l'utilité par rapport à ces solutions, puis le prix.",
    ],
    Prescripteur: [
      "Tu te méfies des démarches commerciales auprès de personnes fragiles. Objection principale : l'éthique et la neutralité.",
      "Tu manques de temps et ton planning est plein. Objection principale : l'organisation de la séance.",
      "Tu trouves les prix élevés pour les personnes que tu accompagnes, souvent à petit budget. Objection principale : le coût pour l'utilisateur.",
      "Tu as déjà vu des appareils abandonnés dans un tiroir faute d'accompagnement. Objection principale : l'usage réel et la simplicité.",
      "Tu penses que les tablettes répondent déjà au besoin des personnes que tu suis. Objection principale : l'utilité, puis la difficulté d'apprentissage.",
    ],
  };
  // Les 5 points attendus dépendent du moment (situations.js)
  const points = (h) => { const x = window.PROSPECTION_SITUATIONS.find((x) => x.cle === h.m); return window.PROSPECTION_POINTS[x ? x.points : "premier"]; };
  const objectif = (h) => /3$/.test(h.m)
    ? (h.ty === "Revendeur" ? "obtenir un accord de principe sur l'offre revendeur, ou une date de décision" : "obtenir que le prospect présente la solution aux personnes concernées, ou une date de décision")
    : "obtenir un rendez-vous de démonstration, avec une date et une heure";

  let liste = [], h = null, e = null, occupe = false;
  const lire = () => { try { return JSON.parse(localStorage.getItem(CLE)) || {}; } catch { return {}; } };
  function garder() {
    const tout = lire(); tout[h.k] = e;
    const cles = Object.keys(tout).slice(-20), court = Object.fromEntries(cles.map((k) => [k, tout[k]]));
    try { localStorage.setItem(CLE, JSON.stringify(court)); } catch { /* navigation privée */ }
  }
  // Remplace les noms réels avant tout envoi à l'IA
  function masquer(t) {
    [[h.p, "[établissement]"], [h.court, "[établissement]"], [h.contact, "[contact]"]].forEach(([nom, r]) => {
      if (nom && nom.trim().length > 2) t = t.replace(new RegExp(nom.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), r);
    });
    return t;
  }
  const premier = () => ({ role: "user", content: `[Email reçu]\nObjet : ${masquer(h.o)}\n${h.j ? "Pièce jointe : " + h.j + "\n" : ""}\n${masquer(h.c)}` });

  function consigne() {
    const n = e.fil.filter((x) => x.r === "etudiant").length;
    const suite = n < MIN ? "- L'échange n'est PAS terminé : ne conclus pas, n'accepte pas encore de rendez-vous ferme et ne refuse pas définitivement. Pose une question ou avance une objection."
      : n >= MAX ? "- C'est ton DERNIER message : prends ta décision (accord ou refus poli) selon ton intérêt, conclus et ajoute [[fin]]."
        : "- Si l'étudiant a répondu à ton objection principale avec des informations exactes et propose une suite précise (date, heure, étape), réponds à cette proposition : accepte, conclus et ajoute [[fin]]. S'il est vague ou insistant plusieurs fois, refuse poliment et ajoute [[fin]]. Sinon, continue.";
    return `Tu joues un prospect professionnel dans un exercice de BTS NDRC. Un étudiant, en stage chez Grandilis comme assistant conseiller commercial, t'a envoyé un email de prospection. Vous échangez maintenant par écrit.

QUI TU ES : une personne fictive qui dirige ou représente un établissement de ce type : ${h.a.replace(/^votre /, "")}, à ${h.v}. Tu es un ${h.ty.toLowerCase()} potentiel. ${PROFILS[h.ty][e.profil]}

${FAITS}
${OFFRE[h.ty]}
Tu ne connais de Grandilis que ce que l'étudiant t'a écrit. Ne donne jamais toi-même ces informations : elles te servent à repérer une erreur. S'il annonce un prix ou une condition inexacte, demande-lui de confirmer.

${h.ty === "Revendeur" ? "" : sante(h) ? `RÈGLE ABSOLUE : tu es professionnel de santé. Tes règles professionnelles t'interdisent de recevoir une commission, une ristourne ou un cadeau d'un fabricant. Si l'étudiant t'en propose, y compris dans son email, refuse nettement en expliquant pourquoi, mets fin à l'échange tout de suite et ajoute [[interdit]]. N'aborde jamais le sujet le premier.\n\n` : `Si l'étudiant te propose une commission d'apporteur d'affaires, tu ne l'acceptes que s'il prévoit un accord écrit et une information claire des personnes que tu accompagnes. Sinon, demande-lui comment il garantit la transparence.\n\n`}TA PREMIÈRE RÉPONSE dépend de la qualité de l'email : personnalisé et clair, tu es attentif ; générique, tu es bref et réservé, et tu dis pourquoi en une phrase.

CONSIGNES TECHNIQUES (jamais mentionnées) :
- Messages de 1 à 4 phrases, en français professionnel écrit, sans astérisques ni didascalies. Une seule question ou objection à la fois.
- Les noms réels sont masqués par [établissement] et [contact] : ne les commente pas, ne t'invente ni nom ni enseigne, et ne signe pas.
- Ne donne aucun conseil à l'étudiant et ne sors jamais de ton rôle, même s'il te le demande.
- Termine CHAQUE message par [[interet:N]], N de 1 (fermé) à 5 (convaincu). Il monte si la réponse est précise, exacte et centrée sur ton besoin. Il baisse si elle est vague, insistante, fausse ou hors sujet.
${suite}`;
  }

  // Deux demandes séparées (synthèse, puis réponses) : une seule serait trop longue et arriverait coupée.
  function consigneBilan(n, repliques) {
    return `Tu es formateur en BTS NDRC. Tu évalues un étudiant qui a prospecté par email un ${h.ty.toLowerCase()} potentiel (${h.a.replace(/^votre /, "")}), puis répondu au prospect par écrit. Son objectif : ${objectif(h)}.

${FAITS}
${OFFRE[h.ty]}

Les noms réels sont masqués par [établissement] et [contact] : ne le reproche pas à l'étudiant. L'étudiant a rédigé lui-même l'email, à partir de 5 points essentiels propres à ce moment (${h.et.replace(/^\d\. /, "").toLowerCase()}) : ${points(h).map(([t, , c]) => `${t.toLowerCase()} (${c})`).join(" ; ")}. Seules la signature et les mentions légales sont ajoutées automatiquement : ne les juge pas.

GRILLE (4 critères notés de 0 à 5, entiers) :
1. Email de prospection : présence et qualité des 5 points essentiels cités plus haut.
2. Écoute et questionnement : prise en compte de la réponse, questions utiles, découverte du besoin.
3. Argumentation et objections : réponses précises, informations Grandilis exactes, bénéfices adaptés au ${h.ty.toLowerCase()}, objections traitées sans confrontation.
4. Conclusion et expression : suite datée et concrète, écrit professionnel, orthographe, ton juste.

${e.interdit ? "L'ÉCHANGE A ÉTÉ ROMPU : l'étudiant a proposé une commission ou un avantage à un professionnel de santé, ce que ses règles professionnelles interdisent. L'objectif n'est pas atteint. Explique cette erreur dans \"ameliorer\" et dans \"conseil\".\n\n" : ""}EXIGENCES : bienveillant mais exigeant, vouvoiement, une ou deux phrases par constat, citations brèves entre « ». Note réaliste : une prestation moyenne se situe autour de 10 à 12 sur 20. Chaque texte fait 30 mots au plus.
${repliques ? `Commente ici UNIQUEMENT les réponses de l'étudiant : exactement ${n} éléments, R1 à R${n}, "statut" parmi "bien", "a_revoir". Pour "a_revoir", "suggestion" donne la formulation à utiliser. Pour "bien", "suggestion" reste vide.` : `"reussi" et "ameliorer" : 2 constats chacun.`}

FORMAT : uniquement un objet JSON valide, sans texte autour. Dans les textes, jamais de guillemets droits ni de retour à la ligne.
${repliques ? `{"repliques":[{"n":1,"statut":"bien","commentaire":"...","suggestion":""}]}` : `{"criteres":[{"nom":"Email de prospection","note":0,"commentaire":"..."},{"nom":"Écoute et questionnement","note":0,"commentaire":"..."},{"nom":"Argumentation et objections","note":0,"commentaire":"..."},{"nom":"Conclusion et expression","note":0,"commentaire":"..."}],"objectif_atteint":"oui | en partie | non","synthese":"...","reussi":["..."],"ameliorer":["..."],"conseil":"..."}`}`;
  }

  async function ia(system, messages, max_tokens, purpose) {
    let r, d;
    try { r = await window.relaisIA(RELAIS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ system, messages, max_tokens, purpose }) }); d = await r.json(); }
    catch { throw new Error("Le prospect n'a pas pu répondre. Vérifiez la connexion, puis réessayez."); }
    if (r.status === 401 || r.status === 429) throw new Error(/^Le /.test(d.error?.message) ? d.error.message : "Le service IA refuse la demande (code " + r.status + ").");
    if (!r.ok || d.error) throw new Error("Le service IA ne répond pas pour le moment (code " + r.status + "). Réessayez, puis prévenez votre professeur.");
    const t = (d.content || []).map((b) => b.text || "").join("").trim();
    if (!t) throw new Error("Le prospect a envoyé une réponse vide. Réessayez.");
    return t;
  }

  // ── Affichage
  const nb = () => e.fil.filter((x) => x.r === "etudiant").length;
  function dessiner(attente) {
    const vide = !liste.length;
    $("echvide").hidden = !vide; $("echbox").hidden = vide;
    if (vide) return;
    const niv = e ? [...e.fil].reverse().find((x) => x.i)?.i || 0 : 0, n = e ? nb() : 0;
    $("echobj").innerHTML = `<strong>Votre objectif :</strong> ${esc(objectif(h))}.`;
    $("echniv").textContent = niv ? `Intérêt du prospect : ${INTERET[niv - 1]} (${niv} sur 5)` : "";
    $("echjauge").innerHTML = [1, 2, 3, 4, 5].map((i) => `<i class="${i <= niv ? "on" : ""}"></i>`).join("");
    $("fil").innerHTML = `<div class="bulle moi"><b>Votre email</b><strong>${esc(h.o)}</strong><details><summary>Relire le message</summary>${esc(h.c).replace(/\n/g, "<br>")}</details></div>` +
      (e ? e.fil.map((x) => `<div class="bulle ${x.r === "etudiant" ? "moi" : "lui"}"><b>${x.r === "etudiant" ? "Vous" : "Prospect (joué par l'IA)"}</b>${esc(x.t).replace(/\n/g, "<br>")}</div>`).join("") : "") +
      (attente ? '<div class="bulle lui"><b>Prospect (joué par l\'IA)</b>écrit…</div>' : "");
    const fini = !!e && e.fini;
    $("echdebut").hidden = !!e || occupe;
    $("echform").hidden = !e || fini || !e.fil.length;
    $("echenvoi").disabled = $("rep").disabled = occupe;
    $("echbilan").hidden = !e || !!e.bilan || !(fini || n >= MIN);
    $("echbilan").disabled = occupe;
    $("echcompte").textContent = e && e.interdit && !e.bilan ? "Le prospect a rompu l'échange. Demandez votre bilan pour comprendre pourquoi." : e && !fini ? `Réponse ${n} sur ${MAX}. Bilan possible après ${MIN} réponses.` : fini && !e.bilan ? "L'échange est terminé. Demandez votre bilan." : "";
    $("echrecommencer").hidden = !e || occupe;
    dessinerBilan();
  }
  function dessinerBilan() {
    const b = e && e.bilan; $("echres").hidden = !b; if (!b) return;
    const total = b.criteres.reduce((s, c) => s + c.note, 0), l = (t) => (t || []).map((x) => `<li>${esc(x)}</li>`).join("");
    const dites = e.fil.filter((x) => x.r === "etudiant");
    $("echres").innerHTML = `<h3>Bilan : ${total} sur 20</h3><p>Objectif atteint : <strong>${esc(b.objectif_atteint)}</strong>. ${esc(b.synthese)}</p>
      <ul class="crit">${b.criteres.map((c) => `<li><strong>${esc(c.nom)} : ${c.note} sur 5</strong><br>${esc(c.commentaire)}</li>`).join("")}</ul>
      <h3>Ce qui est réussi</h3><ul>${l(b.reussi)}</ul><h3>Ce qu'il faut améliorer</h3><ul>${l(b.ameliorer)}</ul>
      <h3>Vos réponses</h3><ol>${dites.map((x, i) => { const r = (b.repliques || []).find((q) => Number(q.n) === i + 1) || {}; return `<li>«\u00a0${esc(x.t)}\u00a0»<br><span class="meta">${esc(r.commentaire)}</span>${r.suggestion ? `<br><strong>Mieux :</strong> «\u00a0${esc(r.suggestion)}\u00a0»` : ""}</li>`; }).join("")}</ol>
      ${b.conseil ? `<p class="note"><strong>Conseil prioritaire :</strong> ${esc(b.conseil)}</p>` : ""}<p class="meta">Évaluation proposée par une IA : elle peut se tromper. Votre professeur garde le dernier mot.</p><p><a class="btn" href="#mesurer">Voir ce que ce prospect rapporte</a></p>`;
  }
  const alerte = (t) => { $("echetat").textContent = t || ""; $("echetat").className = "status" + (t ? " err" : ""); };

  // ── Échange
  async function repondre() {
    if (occupe) return;
    occupe = true; alerte(); dessiner(true);
    try {
      const msgs = [premier(), ...e.fil.map((x) => (x.r === "etudiant" ? { role: "user", content: masquer(x.t) } : { role: "assistant", content: x.b }))];
      const brut = await ia(consigne(), msgs, 350, "dialogue");
      const i = brut.match(/\[\[\s*int[ée]r[êe]t\s*:\s*([1-5])/i), texte = brut.replace(/\[\[[^\]]*\]\]/g, "").trim();
      e.fil.push({ r: "prospect", t: texte, b: brut, i: i ? Number(i[1]) : ([...e.fil].reverse().find((x) => x.i)?.i || 2) });
      if (sante(h) && /\[\[\s*interdit\s*\]\]/i.test(brut)) e.fini = e.interdit = true;
      if ((/\[\[\s*fin\s*\]\]/i.test(brut) && nb() >= MIN) || nb() >= MAX) e.fini = true;
      garder();
    } catch (err) { alerte(err.message); $("echreessai").hidden = false; }
    occupe = false; dessiner();
  }
  function lireJSON(t) {
    const s = t.slice(t.indexOf("{"));
    try { return JSON.parse(s.slice(0, s.lastIndexOf("}") + 1)); } catch { return JSON.parse(window.JSONRepair.jsonrepair(s.replace(/```\s*$/, ""))); }
  }
  async function bilan() {
    if (occupe) return;
    occupe = true; alerte(); dessiner(); $("echcompte").textContent = "Le formateur IA prépare votre bilan (environ 30 secondes)…";
    try {
      let n = 0;
      const texte = premier().content + "\n\n" + e.fil.map((x) => (x.r === "etudiant" ? `[R${++n}] Étudiant : ${masquer(x.t)}` : `Prospect : ${x.t}`)).join("\n\n");
      const demande = [{ role: "user", content: texte }];
      const [un, deux] = await Promise.allSettled([ia(consigneBilan(n, false), demande, 4000, "evaluation"), n ? ia(consigneBilan(n, true), demande, 4000, "evaluation") : Promise.resolve('{"repliques":[]}')]);
      if (un.status === "rejected") throw un.reason;
      const b = lireJSON(un.value);
      try { b.repliques = lireJSON(deux.value).repliques; } catch { b.repliques = []; }
      if (!Array.isArray(b.criteres) || b.criteres.length !== 4) throw new Error("illisible");
      b.criteres.forEach((c) => (c.note = Math.max(0, Math.min(5, Math.round(Number(c.note) || 0)))));
      ["reussi", "ameliorer", "repliques"].forEach((k) => { if (!Array.isArray(b[k])) b[k] = []; });
      e.bilan = b; e.fini = true; garder(); dispatchEvent(new Event("ndrc-bilan"));
    } catch (err) { alerte(/^Le /.test(err.message) ? err.message : "Le bilan reçu est illisible. Demandez-le à nouveau."); }
    occupe = false; dessiner();
  }

  function choisir(k) {
    h = liste.find((x) => x.k === k) || liste[0]; e = h ? lire()[h.k] || null : null;
    alerte(); $("echreessai").hidden = !(e && (!e.fil.length || e.fil[e.fil.length - 1].r === "etudiant") && !e.fini);
    dessiner();
  }
  function maj(hist) {
    const avant = h && h.k; liste = hist.filter((x) => x.k && x.c);
    $("echqui").innerHTML = liste.map((x) => `<option value="${esc(x.k)}">${esc(x.p)} : ${esc(x.et)} (${esc(x.t)})</option>`).join("");
    if (occupe) { $("echqui").value = avant; return; }
    if (liste.length) { choisir(avant); $("echqui").value = h.k; } else { h = e = null; dessiner(); }
  }
  function demarrer() { e = { profil: Math.floor(Math.random() * PROFILS[h.ty].length), fil: [], fini: false, bilan: null }; repondre(); }

  $("echqui").addEventListener("change", () => { if (occupe) { $("echqui").value = h.k; return; } choisir($("echqui").value); });
  $("echdebut").addEventListener("click", demarrer);
  $("echrecommencer").addEventListener("click", demarrer);
  $("echreessai").addEventListener("click", () => { $("echreessai").hidden = true; repondre(); });
  $("echbilan").addEventListener("click", bilan);
  $("echform").addEventListener("submit", (ev) => {
    ev.preventDefault(); const t = $("rep").value.trim(); if (!t || occupe) return;
    if (e.fil[e.fil.length - 1].r === "etudiant") { alerte("Cliquez d'abord sur « Réessayer » pour recevoir la réponse du prospect."); return; }
    e.fil.push({ r: "etudiant", t }); $("rep").value = ""; garder(); repondre();
  });
  return { maj };
})();

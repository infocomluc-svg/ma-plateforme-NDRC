/* ═══════════════════════════════════════════════════════════════
   CLASSEMENT DES CIBLES ET ANALYSE DE PERFORMANCE, BTS NDRC
   Classement : un pari de départ, confronté ensuite aux résultats.
   Résultats : calculés par grandilis.js à partir du bilan de l'échange.
   ═══════════════════════════════════════════════════════════════ */
window.PERFORMANCE = (function () {
  "use strict";
  const KR = "prospectionEmail.classement.v1", KA = "prospectionEmail.analyse.v1", KE = "prospectionEmail.echanges.v1", KH = "prospectionEmail.historique.v1";
  const G = window.GRANDILIS, $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* navigation privée */ } };
  let CIBLES = {}, cles = [], rang = null, etudiant = () => "", classe = null;

  // ── Classement
  const place = (cle) => (rang.valide ? rang.ordre.indexOf(cle) + 1 : 0);
  function dessinerRang() {
    const fige = rang.valide && lignes().some((l) => l.note !== "");
    $("rangform").hidden = rang.valide; $("rangfait").hidden = !rang.valide; $("rangmodif").hidden = fige;
    $("ranglist").innerHTML = rang.ordre.map((k, i) => `<li><span class="n">${i + 1}</span><span class="ico" aria-hidden="true">${CIBLES[k].ico}</span><b>${esc(CIBLES[k].nom)}</b>
      <button type="button" data-k="${k}" data-d="-1" aria-label="Monter ${esc(CIBLES[k].nom)}"${i ? "" : " disabled"}>▲</button><button type="button" data-k="${k}" data-d="1" aria-label="Descendre ${esc(CIBLES[k].nom)}"${i < rang.ordre.length - 1 ? "" : " disabled"}>▼</button></li>`).join("");
    [0, 1].forEach((i) => ($("rj" + i + "l").textContent = `Pourquoi « ${CIBLES[rang.ordre[i]].nom} » en ${i ? "deuxième" : "premier"} ?`));
    if (rang.valide) $("rangres").innerHTML = rang.ordre.map((k) => `<li>${esc(CIBLES[k].nom)}</li>`).join("");
    $("rangnote").textContent = fige ? "Votre classement est figé : vous le comparerez à vos résultats à l'étape 6." : "Vous pouvez encore le modifier, jusqu'à votre premier bilan.";
    document.querySelectorAll("#cibles button").forEach((b) => {
      b.querySelector(".rang")?.remove(); const p = cles.includes(b.dataset.k) && place(b.dataset.k);
      if (p) b.insertAdjacentHTML("beforeend", `<span class="rang" title="Votre priorité">Priorité ${p}</span>`);
    });
  }
  function brancherRang() {
    $("ranglist").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const o = rang.ordre, i = o.indexOf(b.dataset.k), j = i + Number(b.dataset.d); if (j < 0 || j >= o.length) return;
      [o[i], o[j]] = [o[j], o[i]]; ecrire(KR, rang); dessinerRang();
      const l = $("ranglist").querySelectorAll(`[data-k="${b.dataset.k}"]`); (l[b.dataset.d === "-1" ? 0 : 1].disabled ? l[b.dataset.d === "-1" ? 1 : 0] : l[b.dataset.d === "-1" ? 0 : 1]).focus();
    });
    [0, 1].forEach((i) => { $("rj" + i).value = rang.j[i] || ""; $("rj" + i).addEventListener("input", () => { rang.j[i] = $("rj" + i).value; ecrire(KR, rang); }); });
    $("rangform").addEventListener("submit", (e) => {
      e.preventDefault(); const st = $("rangetat");
      if (rang.j.some((t) => t.trim().length < 15) || rang.j.length < 2) { st.textContent = "Justifiez vos deux premiers choix en une phrase chacun."; return; }
      st.textContent = ""; rang.valide = true; ecrire(KR, rang); dessinerRang(); dessiner(); $("rangfait").focus();
    });
    $("rangmodif").addEventListener("click", () => { rang.valide = false; ecrire(KR, rang); dessinerRang(); dessiner(); });
  }

  // ── Résultats : une ligne par prospect, d'après son dernier bilan
  const cibleDe = (h) => h.ci || Object.keys(CIBLES).find((k) => CIBLES[k].act === h.a) || (h.ty === "Revendeur" ? "autrerev" : "autrepre");
  const nomCible = (k) => CIBLES[k]?.nom || { autrerev: "Autre revendeur", autrepre: "Autre prescripteur", orthoptiste: "Orthoptistes" }[k] || k;
  function lignes() {
    const hist = lire(KH, []), ech = lire(KE, {}) || {}, vus = new Map();
    (Array.isArray(hist) ? hist : []).forEach((h) => { // du plus récent au plus ancien
      if (!h.p) return; const e = ech[h.k], b = e && e.bilan, deja = vus.get(h.p);
      if (deja && (deja.note !== "" || !b)) return;
      const ci = cibleDe(h), base = { etudiant: etudiant(), prospect: h.p, ci, cible: nomCible(ci), type: h.ty, rang: cles.includes(ci) ? place(ci) || "" : "", note: "", issue: "En cours", q: [0, 0, 0], ca: 0, ttc: 0, cout: 0, commission: 0, marge: 0, interdit: false, faible: "" };
      if (b) {
        base.note = b.criteres.reduce((s, c) => s + c.note, 0); base.interdit = !!e.interdit;
        Object.assign(base, G.vente({ cible: ci, type: h.ty, ape: h.ape, note: base.note, objectif: b.objectif_atteint, interdit: base.interdit }));
        base.faible = [...b.criteres].sort((x, y) => x.note - y.note)[0].nom;
      }
      vus.set(h.p, base);
    });
    return [...vus.values()];
  }
  const somme = (l, f) => Math.round(l.reduce((s, x) => s + f(x), 0) * 100) / 100;
  const pc = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : 0).toString().replace(".", ",") + "\u00a0%";

  function chiffres(l) {
    const cl = l.filter((x) => x.issue === "Client"), ca = somme(l, (x) => x.ca), marge = somme(l, (x) => x.marge), n = l.reduce((s, x) => s + x.q[0] + x.q[1] + x.q[2], 0);
    return [["Prospects contactés", l.length], ["Clients gagnés", cl.length], ["Taux de conversion", pc(cl.length, l.length)], ["Appareils vendus", n], ["CA HT", G.eur(ca)], ["CA TTC", G.eur(somme(l, (x) => x.ttc))], ["Marge brute", G.eur(marge)], ["Taux de marge sur CA HT", pc(marge, ca)], ["CA HT moyen par client", cl.length ? G.eur(ca / cl.length) : "—"]];
  }
  function parCible(l) {
    const g = {}; l.forEach((x) => (g[x.cible] ||= []).push(x));
    const t = Object.entries(g).map(([nom, x]) => ({ nom, rang: x[0].rang, n: x.length, evalues: x.filter((y) => y.note !== "").length, clients: x.filter((y) => y.issue === "Client").length, ca: somme(x, (y) => y.ca), marge: somme(x, (y) => y.marge) }));
    t.sort((a, b) => b.marge / (b.evalues || 1) - a.marge / (a.evalues || 1) || b.evalues - a.evalues);
    let r = 0, prec = null; t.forEach((x) => { if (!x.evalues) { x.reel = ""; return; } const m = x.marge / x.evalues; if (m !== prec) { r = t.indexOf(x) + 1; prec = m; } x.reel = r; });
    return t;
  }
  const raison = (x) => x.issue === "En cours" ? "Terminez l'échange et demandez le bilan." : x.interdit ? "Commission proposée à un professionnel de santé : interdite, le prospect rompt le contact." : x.issue === "Client" ? (x.type === "Revendeur" ? "Il commande pour son magasin." : "Il oriente des personnes, qui achètent.") : `À retravailler : ${x.faible.toLowerCase()}.`;
  const cellules = (tete, corps) => `<div class="defile"><table class="hist perf"><thead><tr>${tete.map((t) => `<th>${t}</th>`).join("")}</tr></thead><tbody>${corps.map((r) => `<tr>${r.map((v, i) => `<td data-l="${tete[i]}">${v}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  function dessiner() {
    const l = classe || lignes(), fait = l.some((x) => x.note !== "");
    $("perfvide").hidden = fait; $("perfbox").hidden = !fait; if (rang) dessinerRang(); if (!fait) return;
    const groupe = !!classe, eleves = new Set(l.map((x) => x.etudiant)).size;
    $("perftitre").textContent = groupe ? `Résultats de la classe : ${eleves} étudiant${eleves > 1 ? "s" : ""}` : "Mes résultats";
    $("perfmoi").hidden = !groupe;
    $("perfkpi").innerHTML = chiffres(l).map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join("");
    $("perflignes").hidden = groupe;
    $("perflignes").innerHTML = `<h3>Prospect par prospect</h3>` + cellules(["Prospect", "Issue", "Bilan", "Appareils", "CA HT", "Commission", "Marge brute"], l.map((x) => [`<strong>${esc(x.prospect)}</strong><br><span class="meta">${esc(x.cible)}</span>`, `<span class="issue ${x.issue === "Client" ? "ok" : x.issue === "Perdu" ? "ko" : ""}">${x.issue}</span><br><span class="meta">${esc(raison(x))}</span>`, x.note === "" ? "—" : x.note + "\u00a0/\u00a020", x.q.map((n, i) => (n ? `${n} ${G.GAMME[i].nom}` : "")).filter(Boolean).join(", ") || "—", G.eur(x.ca), G.eur(x.commission), G.eur(x.marge)]));
    $("perfcibles").innerHTML = `<h3>${groupe ? "Rentabilité par cible" : "Mon classement face aux résultats"}</h3>` + cellules([...(groupe ? [] : ["Priorité prévue"]), "Cible", "Contactés", "Clients", "CA HT", "Marge brute", "Marge par prospect évalué", "Rang réel"], parCible(l).map((t) => [...(groupe ? [] : [t.rang || "—"]), `<strong>${esc(t.nom)}</strong>`, t.n, t.clients, G.eur(t.ca), G.eur(t.marge), t.evalues ? G.eur(t.marge / t.evalues) : "—", t.reel || "—"])) +
      `<p class="meta">${groupe ? "Cibles classées selon la marge par prospect évalué." : `Rang réel : marge par prospect évalué. ${l.filter((x) => x.note !== "").length < 5 ? "Vous avez encore peu de résultats : ces chiffres donnent une tendance, pas une preuve. Comparez-les à ceux de la classe." : ""}`}</p>`;
  }

  // ── Export, regroupement de la classe
  const TETE = ["Étudiant", "Prospect", "Cible", "Type", "Priorité prévue", "Bilan sur 20", "Issue", "Mobile", "Table", "Voix", "CA HT", "CA TTC", "Coût de revient", "Commission", "Marge brute"];
  function csv() {
    const q = (v) => { v = String(v ?? "").replace(/\r?\n/g, " "); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; }, n = (x) => String(x).replace(".", ",");
    const t = [TETE, ...lignes().map((x) => [x.etudiant || "Étudiant non renseigné", x.prospect, x.cible, x.type, x.rang, x.note, x.issue, ...x.q, n(x.ca), n(x.ttc), n(x.cout), n(x.commission), n(x.marge)])].map((r) => r.map(q).join(";")).join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + t], { type: "text/csv;charset=utf-8" })); a.download = `resultats-prospection-${(etudiant() || "etudiant").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}.csv`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  function lireCsv(texte) {
    const r = [[""]]; let g = false; texte = texte.replace(/^\ufeff/, "");
    for (let i = 0; i < texte.length; i++) {
      const c = texte[i], l = r[r.length - 1];
      if (g) { if (c === '"') { if (texte[i + 1] === '"') { l[l.length - 1] += '"'; i++; } else g = false; } else l[l.length - 1] += c; }
      else if (c === '"') g = true; else if (c === ";") l.push(""); else if (c === "\n") r.push([""]); else if (c !== "\r") l[l.length - 1] += c;
    }
    if (r[0][0] !== TETE[0] || r[0].length < TETE.length) throw new Error();
    const n = (v) => Number(String(v).replace(/[\s\u202f\u00a0]/g, "").replace(",", ".")) || 0;
    return r.slice(1).filter((l) => l.length >= TETE.length).map((l) => ({ etudiant: l[0], prospect: l[1], cible: l[2], type: l[3], rang: l[4], note: l[5] === "" ? "" : n(l[5]), issue: l[6], q: [n(l[7]), n(l[8]), n(l[9])], ca: n(l[10]), ttc: n(l[11]), cout: n(l[12]), commission: n(l[13]), marge: n(l[14]), faible: "" }));
  }
  async function reunir(fichiers) {
    const tous = [], ko = [], vus = new Set();
    for (const f of fichiers) { try { lireCsv(await f.text()).forEach((x) => { const id = x.etudiant + "|" + x.prospect; if (!vus.has(id)) { vus.add(id); tous.push(x); } }); } catch { ko.push(f.name); } }
    $("perfetat").textContent = ko.length ? `Fichier non reconnu : ${ko.join(", ")}.` : tous.length ? "" : "Aucun résultat dans ces fichiers.";
    if (tous.some((x) => x.note !== "")) { classe = tous; dessiner(); $("perfbox").scrollIntoView({ block: "start" }); }
  }

  // Repris dans le fichier « Mon travail »
  function resume() {
    const l = lignes(), a = lire(KA, []), r = [];
    if (rang.valide) r.push(["Mon classement des cibles", rang.ordre.map((k, i) => `${i + 1}. ${CIBLES[k].nom}`).concat(`Premier choix : ${rang.j[0]}`, `Deuxième choix : ${rang.j[1]}`)]);
    if (l.some((x) => x.note !== "")) {
      r.push(["Ma performance commerciale", chiffres(l).map(([t, v]) => `${t} : ${v}`).concat(l.map((x) => `${x.prospect} (${x.cible}) : ${x.issue}${x.note === "" ? "" : `, bilan ${x.note} sur 20, marge ${G.eur(x.marge)}`}`))]);
      if (a.some(Boolean)) r.push(["Mon analyse", QUESTIONS.map((q, i) => `${q} ${a[i] || "(sans réponse)"}`)]);
    }
    return r;
  }
  const QUESTIONS = ["Votre classement de départ se confirme-t-il ? Pourquoi ?", "Quelle cible est la plus rentable, et est-ce celle qui génère le plus de CA ?", "Que changeriez-vous dans votre démarche pour gagner plus de clients ?"];

  function brancher(cibles, qui) {
    CIBLES = cibles; etudiant = qui; cles = Object.keys(cibles).filter((k) => !cibles[k].libre);
    rang = lire(KR, null);
    if (!rang || !Array.isArray(rang.ordre) || rang.ordre.length !== cles.length || !rang.ordre.every((k) => cles.includes(k))) {
      const o = [...cles]; for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } // ordre de départ au hasard : il ne souffle rien
      rang = { ordre: o, valide: false, j: ["", ""] }; ecrire(KR, rang);
    }
    brancherRang();
    const a = lire(KA, []);
    $("perfquestions").innerHTML = QUESTIONS.map((q, i) => `<div class="f"><label for="pa${i}">${q}</label><textarea id="pa${i}" rows="3" maxlength="1000">${esc(a[i])}</textarea></div>`).join("");
    $("perfquestions").addEventListener("input", (e) => { a[Number(e.target.id.slice(2))] = e.target.value; ecrire(KA, a); });
    $("perfregles").innerHTML = `<ul><li><strong>Client</strong> à partir de ${G.SEUIL_CLIENT} sur 20 au bilan, <strong>en réflexion</strong> de ${G.SEUIL_REFLEXION} à ${G.SEUIL_CLIENT - 1}, <strong>perdu</strong> en dessous, ou si l'objectif n'est pas atteint.</li><li>Plus votre démarche est convaincante, plus le client commande. Les quantités sont des hypothèses pédagogiques, sur 3 mois.</li><li><strong>Revendeur :</strong> Grandilis encaisse le prix public HT moins 25 %. <strong>Prescripteur :</strong> les personnes qu'il oriente paient le prix public.</li><li><strong>Marge brute</strong> = CA HT, moins coût de revient (40 % du prix public HT), moins commission.</li><li><strong>Commission d'apporteur :</strong> 20 % du prix public HT, avec un accord écrit et transparent. Aucune pour un professionnel de santé.</li></ul>` +
      cellules(["Appareil", "Prix TTC", "Prix HT", "Coût de revient", "Prix revendeur HT", "Commission"], G.GAMME.map((p) => [`<strong>${p.nom}</strong>`, G.eur(p.ttc), G.eur(p.ht), G.eur(p.cout), G.eur(p.achat), G.eur(p.commission)]));
    $("perfcsv").addEventListener("click", csv);
    $("perfdoc").addEventListener("click", () => window.TUTEUR.fichier());
    $("perfclasse").addEventListener("change", (e) => { reunir([...e.target.files]); e.target.value = ""; });
    $("perfmoi").addEventListener("click", () => { classe = null; dessiner(); });
    dessiner();
  }
  return { brancher, dessiner, resume, fait: () => lignes().some((x) => x.note !== ""), classe: () => rang.valide };
})();

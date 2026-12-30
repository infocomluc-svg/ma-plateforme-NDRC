/* Moteur des questionnaires : marketing stratégique (BTS NDRC) */
(function () {
  const PROXY_URL = "https://simulations-ndrc.infocomluc.workers.dev/";
  const RESULTS_URL = "https://script.google.com/macros/s/AKfycbzpJW-GoEdCC5ZMw9YZd936CC6PTX7gNKWNPwNflQfZ_F-5O62GWValhiAKiKp-aBER/exec";
  const STORE = "ndrc-quiz-marketing-scores";
  const WHO_KEY = "ndrc-simulations-etudiant"; // même identité que le simulateur
  const THEMES = window.QUIZ_THEMES, SWOT = window.QUIZ_SWOT, OUVERTS = window.QUIZ_OUVERTS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ── Identité : prénom + initiale du nom, mémorisés sur l'appareil ── */
  let who = null;
  function loadWho() { try { const w = JSON.parse(localStorage.getItem(WHO_KEY)); return w && w.prenom && w.initiale ? w : null; } catch { return null; } }
  const whoLabel = (w) => `${w.prenom} ${w.initiale}.`;
  const cap = (t) => t.toLocaleLowerCase("fr").replace(/(^|[\s'-])(\p{L})/gu, (m, a, b) => a + b.toLocaleUpperCase("fr"));
  function showWho() {
    $("#who-form-zone").hidden = !!who;
    $("#who-ok").hidden = !who;
    if (who) $("#who-name").textContent = whoLabel(who);
    document.body.classList.toggle("qz-locked", !who);
    renderThemes();
  }
  function initWho() {
    who = loadWho();
    $("#who-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      const prenom = cap($("#who-prenom").value.trim().replace(/\s+/g, " "));
      const initiale = $("#who-initiale").value.trim().toLocaleUpperCase("fr");
      const err = $("#who-err");
      let msg = "";
      if (!/^\p{L}[\p{L}' -]{1,29}$/u.test(prenom)) msg = "Indiquez votre prénom, en lettres uniquement.";
      else if (!/^\p{L}$/u.test(initiale)) msg = "Indiquez la première lettre de votre nom de famille.";
      err.hidden = !msg; err.textContent = msg;
      if (msg) return;
      who = { prenom, initiale };
      try { localStorage.setItem(WHO_KEY, JSON.stringify(who)); } catch {}
      showWho();
    });
    $("#who-change").onclick = () => {
      who = null;
      try { localStorage.removeItem(WHO_KEY); } catch {}
      $("#who-prenom").value = ""; $("#who-initiale").value = "";
      showWho(); $("#who-prenom").focus();
    };
    showWho();
  }
  // Renvoie true si l'étudiant est identifié ; sinon l'amène au formulaire.
  function needWho() {
    if (who) return true;
    const z = $("#identite");
    z.scrollIntoView({ behavior: "smooth", block: "center" });
    z.classList.remove("flash"); void z.offsetWidth; z.classList.add("flash");
    const err = $("#who-err"); err.hidden = false; err.textContent = "Identifiez-vous d'abord : vos résultats seront transmis à votre formateur.";
    setTimeout(() => $("#who-prenom").focus(), 400);
    return false;
  }

  /* ── Meilleurs scores, par étudiant, sur l'appareil ── */
  function loadScores() {
    try { const all = JSON.parse(localStorage.getItem(STORE)) || {}; const m = who && all[whoLabel(who)]; return m && typeof m === "object" ? m : {}; } catch { return {}; }
  }
  function saveScore(id, pct) {
    if (!who) return;
    let all = {}; try { all = JSON.parse(localStorage.getItem(STORE)) || {}; } catch {}
    const k = whoLabel(who), mine = all[k] && typeof all[k] === "object" ? all[k] : {};
    if (!(id in mine) || pct > mine[id]) mine[id] = pct;
    all[k] = mine;
    try { localStorage.setItem(STORE, JSON.stringify(all)); } catch {}
  }

  /* ── Transmission au relevé Google du formateur ── */
  async function sendResult(r, el) {
    if (!who) return;
    const payload = { type: "quiz", id: `${r.code}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      etudiant: whoLabel(who), ...r };
    if (el) { el.hidden = false; el.className = "sent wait"; el.textContent = "Transmission à votre formateur…"; }
    for (let i = 0; i < 2; i++) {
      try {
        const res = await fetch(RESULTS_URL, { method: "POST", body: JSON.stringify(payload), headers: { "Content-Type": "text/plain;charset=utf-8" } });
        const data = await res.json();
        if (data.ok) { if (el) { el.className = "sent ok"; el.textContent = "✔ Résultat transmis à votre formateur."; } return; }
        console.warn("Relevé :", data);
      } catch (e) { console.warn("Relevé :", e); }
      await new Promise((ok) => setTimeout(ok, 1500));
    }
    if (el) { el.className = "sent ko"; el.textContent = "Le résultat n'a pas pu être transmis. Faites une capture d'écran pour votre formateur."; }
  }

  /* ── 1. Choix du questionnaire ── */
  function renderThemes() {
    const sc = loadScores();
    const all = THEMES.reduce((n, t) => n + t.questions.length, 0);
    const cards = THEMES.map((t, i) => {
      const best = sc[t.id];
      return `<button class="qz-theme" data-id="${t.id}"><span class="qz-num">${i + 1}</span><span class="qz-tt">${esc(t.titre)}</span><span class="qz-meta">${t.questions.length} questions${best != null ? ` · meilleur score <b>${best} %</b>` : ""}</span></button>`;
    }).join("");
    const bestExam = sc.examen;
    $("#qz-themes").innerHTML = cards +
      `<button class="qz-theme exam" data-id="examen"><span class="qz-num">★</span><span class="qz-tt">Examen blanc : 20 questions tirées au hasard</span><span class="qz-meta">parmi les ${all} questions${bestExam != null ? ` · meilleur score <b>${bestExam} %</b>` : ""}</span></button>`;
    $("#qz-themes").querySelectorAll(".qz-theme").forEach((b) => b.onclick = () => startQuiz(b.dataset.id));
  }

  // Infographie proposée après une erreur (medias.js) ; rien si le catalogue n'est pas chargé
  const media = (cle, ouvert) => (window.MEDIAS_NDRC_APRES_ERREUR ? window.MEDIAS_NDRC_APRES_ERREUR(cle, ouvert) : "");

  /* ── 2. Questionnaire ── */
  let current = null;
  function startQuiz(id) {
    if (!needWho()) return;
    let titre, qs, lien = null;
    if (id === "examen") {
      titre = "Examen blanc";
      qs = shuffle(THEMES.flatMap((t) => t.questions.map((q) => ({ ...q, lien: t.lien, theme: t.titre, tid: t.id })))).slice(0, 20);
    } else {
      const t = THEMES.find((x) => x.id === id);
      titre = t.titre; lien = t.lien;
      qs = t.questions.map((q) => ({ ...q, lien: t.lien, tid: t.id }));
    }
    const code = id === "examen" ? "EX" : "T" + (THEMES.findIndex((x) => x.id === id) + 1);
    current = { id, code, titre, items: qs.map((q) => ({ ...q, opts: shuffle(q.o.map((txt, k) => ({ txt, ok: k === 0 }))) })) };
    const z = $("#qz-zone");
    z.hidden = false;
    z.innerHTML = `<div class="qz-head"><h3>${esc(titre)}</h3><span>${current.items.length} questions · une seule bonne réponse par question</span></div>` +
      current.items.map((q, i) => `<fieldset class="qz-q" id="qq${i}"><legend><b>${i + 1}.</b> ${esc(q.q)}${q.theme ? ` <em class="qz-tag">${esc(q.theme)}</em>` : ""}</legend>` +
        q.opts.map((o, k) => `<label class="qz-opt"><input type="radio" name="q${i}" value="${k}"><span>${esc(o.txt)}</span></label>`).join("") +
        `<div class="qz-expl" hidden></div></fieldset>`).join("") +
      `<div class="qz-actions"><button class="qz-btn" id="qz-valider">Valider mes réponses</button><button class="qz-btn alt" id="qz-retour">Choisir un autre questionnaire</button></div><div id="qz-result" hidden></div>`;
    $("#qz-valider").onclick = corriger;
    $("#qz-retour").onclick = () => { z.hidden = true; $("#choisir").scrollIntoView({ behavior: "smooth" }); };
    z.scrollIntoView({ behavior: "smooth" });
  }

  function corriger() {
    const items = current.items;
    const sans = items.filter((_, i) => !document.querySelector(`input[name=q${i}]:checked`)).length;
    if (sans && !confirm(`${sans} question(s) sans réponse. Valider quand même ?`)) return;
    let bons = 0;
    items.forEach((q, i) => {
      const fs = $("#qq" + i), sel = fs.querySelector("input:checked");
      const good = q.opts.findIndex((o) => o.ok);
      const ok = sel && +sel.value === good;
      if (ok) bons++;
      fs.classList.remove("ok", "ko"); fs.classList.add(ok ? "ok" : "ko");
      fs.querySelectorAll(".qz-opt").forEach((l, k) => { l.classList.toggle("good", k === good); l.querySelector("input").disabled = true; });
      const ex = fs.querySelector(".qz-expl");
      ex.hidden = false;
      ex.innerHTML = `<b>${ok ? "✔ Exact." : sel ? "✘ Inexact." : "✘ Sans réponse."}</b> ${esc(q.e)} <a href="${q.lien}" target="_blank">Revoir le cours</a>` + (ok ? "" : media("quiz-" + q.tid));
    });
    const pct = Math.round((bons / items.length) * 100);
    saveScore(current.id, pct);
    const msg = pct >= 80 ? "Très bonne maîtrise de ce thème." : pct >= 60 ? "Bases acquises : relisez les explications des erreurs." : "Notions encore fragiles : relisez la partie du cours puis recommencez.";
    const r = $("#qz-result");
    r.hidden = false;
    r.className = "qz-result " + (pct >= 80 ? "hi" : pct >= 60 ? "mid" : "lo");
    r.innerHTML = `<div class="qz-score">${bons} / ${items.length} <small>(${pct} %)</small></div><p>${msg}</p><div class="op-fb qz-ai" id="qz-ai" hidden></div><div class="sent" id="qz-sent" hidden></div><button class="qz-btn" id="qz-again">Recommencer (questions et réponses mélangées)</button>`;
    const fautes = items.map((q, i) => ({ q, i, sel: document.querySelector(`#qq${i} input:checked`) }))
      .filter((x) => !x.sel || !x.q.opts[+x.sel.value].ok);
    const erreurs = fautes.map((x) => `Q${x.i + 1} ${x.sel ? "" : "(sans réponse) "}: ${x.q.q.length > 90 ? x.q.q.slice(0, 88) + "…" : x.q.q}`);
    const quiz = current;
    const pourIA = fautes.map((x) => `- ${x.q.theme ? `[${x.q.theme}] ` : ""}Question : ${x.q.q}\n  Réponse choisie : ${x.sel ? x.q.opts[+x.sel.value].txt : "aucune"}\n  Bonne réponse : ${x.q.opts.find((o) => o.ok).txt}\n  Explication du cours : ${x.q.e}`).join("\n");
    const liens = [...new Map(fautes.map((x) => [x.q.lien, x.q.theme || quiz.titre])).entries()];
    apprecier(`QCM « ${quiz.titre} »`, bons, items.length, pourIA, liens, $("#qz-ai")).then((ap) =>
      sendResult({ code: quiz.code, questionnaire: quiz.code === "EX" ? "Examen blanc (20 questions)" : `${quiz.code} · ${quiz.titre}`,
        score: bons, sur: items.length, detail: (ap ? `Appréciation : ${ap}\n\n` : "") + (erreurs.length ? "Erreurs :\n" + erreurs.join("\n") : "Aucune erreur") }, $("#qz-sent")));
    $("#qz-again").onclick = () => startQuiz(current.id);
    $("#qz-valider").disabled = true;
    renderThemes();
    r.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  /* ── 3. Classement SWOT ── */
  let swotItems = [];
  function renderSwot() {
    swotItems = shuffle(SWOT);
    $("#swot-list").innerHTML = swotItems.map((s, i) => `<div class="sw-row" id="sw${i}"><span class="sw-t">${i + 1}. ${esc(s.t)}</span>
      <select aria-label="Classement de l'information ${i + 1}"><option value="">Classer…</option><option value="S">Force (S)</option><option value="W">Faiblesse (W)</option><option value="O">Opportunité (O)</option><option value="T">Menace (T)</option></select><span class="sw-fb"></span></div>`).join("");
    $("#swot-result").textContent = "";
  }
  const LIB = { S: "Force", W: "Faiblesse", O: "Opportunité", T: "Menace" };
  function corrigerSwot() {
    if (!needWho()) return;
    let ok = 0;
    swotItems.forEach((s, i) => {
      const row = $("#sw" + i), v = row.querySelector("select").value, fb = row.querySelector(".sw-fb");
      const good = v === s.r; if (good) ok++;
      row.classList.remove("ok", "ko"); row.classList.add(good ? "ok" : "ko");
      fb.innerHTML = good ? `✔ ${esc(s.e)}` : `✘ Réponse : <b>${LIB[s.r]}</b>. ${esc(s.e)}`;
    });
    const pct = Math.round((ok / swotItems.length) * 100);
    saveScore("swot-ex", pct);
    const err = swotItems.map((s, i) => ({ s, v: $("#sw" + i + " select").value })).filter((x) => x.v !== x.s.r)
      .map((x) => `« ${x.s.t} » classé ${x.v ? LIB[x.v] : "(sans réponse)"} au lieu de ${LIB[x.s.r]}`);
    $("#swot-result").innerHTML = `<b>${ok} / ${swotItems.length}</b> bien classées. Rappel de la méthode : (1) l'information décrit-elle l'entreprise ou son environnement ? (2) son effet est-il favorable ou défavorable ?` + (ok < swotItems.length ? media("swot-classement", true) : "") + `<div class="op-fb qz-ai" id="swot-ai" hidden></div>`;
    const pourIA = swotItems.map((s, i) => ({ s, v: $("#sw" + i + " select").value })).filter((x) => x.v !== x.s.r)
      .map((x) => `- Information : ${x.s.t}\n  Classée : ${x.v ? LIB[x.v] : "sans réponse"} ; attendu : ${LIB[x.s.r]}\n  Explication : ${x.s.e}`).join("\n");
    apprecier("Classement d'informations dans une matrice SWOT", ok, swotItems.length, pourIA, [], $("#swot-ai")).then((ap) =>
      sendResult({ code: "SW", questionnaire: "Classement SWOT", score: ok, sur: swotItems.length,
        detail: (ap ? `Appréciation : ${ap}\n\n` : "") + (err.length ? "Erreurs :\n" + err.join("\n") : "Aucune erreur") }, $("#swot-sent")));
    renderThemes();
  }

  /* ── 4. Exercices rédigés corrigés par l'IA ── */
  const stars = (n) => "★".repeat(n) + "☆".repeat(4 - n);
  const toStars = (note) => (note <= 5 ? 1 : note <= 10 ? 2 : note <= 15 ? 3 : 4);
  function renderOuverts() {
    $("#ouverts-list").innerHTML = OUVERTS.map((x, i) => `<div class="op-card" id="${x.id}"><h3>${i + 1}. ${esc(x.titre)}</h3><p class="op-consigne">${esc(x.consigne)}</p>
      <textarea rows="7" placeholder="Rédigez votre réponse ici…"></textarea>
      <div class="qz-actions"><button class="qz-btn" data-op="${i}">🤖 Faire corriger par l'IA</button></div><div class="op-fb" hidden></div></div>`).join("");
    $("#ouverts-list").querySelectorAll("button[data-op]").forEach((b) => b.onclick = () => corrigerOuvert(+b.dataset.op, b));
  }

  async function corrigerOuvert(i, btn) {
    if (!needWho()) return;
    const x = OUVERTS[i], card = $("#" + x.id), rep = card.querySelector("textarea").value.trim(), fb = card.querySelector(".op-fb");
    fb.hidden = false;
    if (rep.length < 60) { fb.className = "op-fb err"; fb.textContent = "Votre réponse est trop courte pour être corrigée : développez (au moins 2 à 3 phrases)."; return; }
    btn.disabled = true; fb.className = "op-fb wait"; fb.textContent = "Correction en cours…";
    const system = `Tu es professeur de BTS NDRC (Négociation et Digitalisation de la Relation Client) et tu corriges un exercice de marketing stratégique. Exigence élevée : précision des notions, vocabulaire professionnel exact (diagnostic, SWOT, segmentation, ciblage, positionnement, PESTEL, indicateurs), technicité et rigueur du raisonnement. Sanctionne les formules creuses, les généralisations non prouvées et les notions confondues. Tutoiement interdit : vouvoie l'étudiant. Réponds UNIQUEMENT par un objet JSON valide, sans texte autour, de la forme :
{"note": entier de 0 à 20, "appreciation": "2 phrases maximum", "points_forts": ["…"], "a_ameliorer": ["… (précis et actionnable)"], "proposition_corrigee": "une réponse modèle courte et rigoureuse"}`;
    const content = `CONSIGNE : ${x.consigne}\n\nÉLÉMENTS ATTENDUS (grille du professeur) : ${x.attendus}\n\nRÉPONSE DE L'ÉTUDIANT :\n${rep}`;
    try {
      const r = await appel(system, content).catch(() => appel(system, content));
      const n = Math.max(0, Math.min(20, Math.round(+r.note || 0)));
      const li = (a) => (Array.isArray(a) ? a : []).map((t) => `<li>${esc(t)}</li>`).join("");
      fb.className = "op-fb done";
      fb.innerHTML = `<div class="op-stars" title="Évaluation">${stars(toStars(n))}</div><p>${esc(r.appreciation || "")}</p>
        ${r.points_forts?.length ? `<h4>Points forts</h4><ul>${li(r.points_forts)}</ul>` : ""}
        ${r.a_ameliorer?.length ? `<h4>À améliorer</h4><ul>${li(r.a_ameliorer)}</ul>` : ""}
        ${r.proposition_corrigee ? `<h4>Proposition de corrigé</h4><p class="op-model">${esc(r.proposition_corrigee)}</p>` : ""}` + (n < 12 ? media("exercice-" + x.id) : "");
      saveScore(x.id, n * 5);
      const sent = document.createElement("div"); sent.className = "sent"; fb.appendChild(sent);
      sendResult({ code: "R" + (i + 1), questionnaire: `Exercice rédigé ${i + 1} · ${x.titre}`, score: n, sur: 20, etoiles: toStars(n),
        detail: `${r.appreciation || ""}\nÀ améliorer : ${(r.a_ameliorer || []).join(" ; ")}\n\nRéponse de l'étudiant :\n${rep.slice(0, 1500)}` }, sent);
    } catch (e) {
      fb.className = "op-fb err";
      fb.textContent = "La correction automatique n'a pas abouti (" + e.message + "). Réessayez dans un instant.";
    } finally { btn.disabled = false; }
  }

  /* ── Appréciation personnalisée par l'IA à partir des erreurs (QCM et SWOT) ──
     Renvoie le texte de l'appréciation (transmis au formateur), ou null si l'IA ne répond pas. */
  async function apprecier(exercice, bons, total, erreursTexte, liens, box) {
    if (!box) return null;
    box.hidden = false;
    if (!erreursTexte) {
      box.className = "op-fb qz-ai done";
      box.innerHTML = "<p><b>Sans faute.</b> Toutes les notions de cet exercice sont maîtrisées : passez à un autre thème ou à l'examen blanc.</p>";
      return "Sans faute.";
    }
    box.className = "op-fb qz-ai wait";
    box.textContent = "Analyse de vos erreurs en cours…";
    const system = `Tu es professeur de BTS NDRC (Négociation et Digitalisation de la Relation Client). Un étudiant vient de terminer un exercice autocorrigé de marketing stratégique. À partir de ses erreurs, tu rédiges une appréciation personnalisée.
Objectif : identifier ce que révèlent les erreurs (notions confondues, raisonnement erroné, lecture trop rapide), et non répéter la correction question par question, que l'étudiant a déjà sous les yeux.
Exigence élevée, ton bienveillant et direct. Vouvoie l'étudiant. Vocabulaire exact du marketing. Phrases courtes.
Réponds UNIQUEMENT par un objet JSON valide, sans texte autour ; n'utilise jamais de guillemets droits à l'intérieur des textes, seulement « » :
{"appreciation": "2 phrases maximum sur le niveau et la difficulté principale", "confusions": ["1 à 3 notions confondues ou mal comprises, chacune nommée précisément avec la distinction à retenir"], "conseil": "une action concrète pour progresser avant la prochaine tentative"}`;
    const content = `EXERCICE : ${exercice}\nRÉSULTAT : ${bons} bonnes réponses sur ${total}\n\nERREURS DE L'ÉTUDIANT :\n${erreursTexte}`;
    try {
      const r = await appel(system, content, 900).catch(() => appel(system, content, 900));
      const li = (a) => (Array.isArray(a) ? a : []).map((t) => `<li>${esc(t)}</li>`).join("");
      box.className = "op-fb qz-ai done";
      box.innerHTML = `<h4>L'appréciation de votre professeur IA</h4><p>${esc(r.appreciation || "")}</p>
        ${r.confusions?.length ? `<h4>Ce que révèlent vos erreurs</h4><ul>${li(r.confusions)}</ul>` : ""}
        ${r.conseil ? `<h4>Pour progresser</h4><p>${esc(r.conseil)}</p>` : ""}
        ${liens.length ? `<p class="qz-ai-links">${liens.map(([href, t]) => `<a href="${esc(href)}" target="_blank">Revoir : ${esc(t)}</a>`).join(" · ")}</p>` : ""}`;
      return [r.appreciation, ...(r.confusions || []).map((c) => "• " + c), r.conseil ? "Conseil : " + r.conseil : ""].filter(Boolean).join("\n");
    } catch (e) {
      console.warn("Appréciation :", e);
      box.hidden = true;
      return null;
    }
  }

  async function appel(system, content, maxTokens = 2000) {
    const res = await window.relaisIA(PROXY_URL, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ purpose: "evaluation", max_tokens: maxTokens, system, messages: [{ role: "user", content }] }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) throw new Error(data.error?.message || `erreur ${res.status}`);
    const raw = (data.content || []).map((b) => b.text || "").join("");
    const a = raw.indexOf("{");
    if (a < 0) throw new Error("réponse inexploitable");
    try { return JSON.parse(raw.slice(a, raw.lastIndexOf("}") + 1)); }
    catch { return JSON.parse(window.JSONRepair.jsonrepair(raw.slice(a))); }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderSwot(); renderOuverts(); initWho();
    $("#swot-check").onclick = corrigerSwot;
    $("#swot-reset").onclick = renderSwot;
  });
})();

/* Moteur des questionnaires : marketing stratégique (BTS NDRC) */
(function () {
  const PROXY_URL = "https://simulations-ndrc.infocomluc.workers.dev/";
  const STORE = "ndrc-quiz-marketing-scores";
  const THEMES = window.QUIZ_THEMES, SWOT = window.QUIZ_SWOT, OUVERTS = window.QUIZ_OUVERTS;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function loadScores() { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } }
  function saveScore(id, pct) {
    const s = loadScores();
    if (!(id in s) || pct > s[id]) { s[id] = pct; try { localStorage.setItem(STORE, JSON.stringify(s)); } catch {} }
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

  /* ── 2. Questionnaire ── */
  let current = null;
  function startQuiz(id) {
    let titre, qs, lien = null;
    if (id === "examen") {
      titre = "Examen blanc";
      qs = shuffle(THEMES.flatMap((t) => t.questions.map((q) => ({ ...q, lien: t.lien, theme: t.titre })))).slice(0, 20);
    } else {
      const t = THEMES.find((x) => x.id === id);
      titre = t.titre; lien = t.lien;
      qs = t.questions.map((q) => ({ ...q, lien: t.lien }));
    }
    current = { id, items: qs.map((q) => ({ ...q, opts: shuffle(q.o.map((txt, k) => ({ txt, ok: k === 0 }))) })) };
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
      ex.innerHTML = `<b>${ok ? "✔ Exact." : sel ? "✘ Inexact." : "✘ Sans réponse."}</b> ${esc(q.e)} <a href="${q.lien}" target="_blank">Revoir le cours</a>`;
    });
    const pct = Math.round((bons / items.length) * 100);
    saveScore(current.id, pct);
    const msg = pct >= 80 ? "Très bonne maîtrise de ce thème." : pct >= 60 ? "Bases acquises : relisez les explications des erreurs." : "Notions encore fragiles : relisez la partie du cours puis recommencez.";
    const r = $("#qz-result");
    r.hidden = false;
    r.className = "qz-result " + (pct >= 80 ? "hi" : pct >= 60 ? "mid" : "lo");
    r.innerHTML = `<div class="qz-score">${bons} / ${items.length} <small>(${pct} %)</small></div><p>${msg}</p><button class="qz-btn" id="qz-again">Recommencer (questions et réponses mélangées)</button>`;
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
    let ok = 0;
    swotItems.forEach((s, i) => {
      const row = $("#sw" + i), v = row.querySelector("select").value, fb = row.querySelector(".sw-fb");
      const good = v === s.r; if (good) ok++;
      row.classList.remove("ok", "ko"); row.classList.add(good ? "ok" : "ko");
      fb.innerHTML = good ? `✔ ${esc(s.e)}` : `✘ Réponse : <b>${LIB[s.r]}</b>. ${esc(s.e)}`;
    });
    const pct = Math.round((ok / swotItems.length) * 100);
    saveScore("swot", pct);
    $("#swot-result").innerHTML = `<b>${ok} / ${swotItems.length}</b> bien classées. Rappel de la méthode : (1) l'information décrit-elle l'entreprise ou son environnement ? (2) son effet est-il favorable ou défavorable ?`;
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
        ${r.proposition_corrigee ? `<h4>Proposition de corrigé</h4><p class="op-model">${esc(r.proposition_corrigee)}</p>` : ""}`;
      saveScore(x.id, n * 5);
    } catch (e) {
      fb.className = "op-fb err";
      fb.textContent = "La correction automatique n'a pas abouti (" + e.message + "). Réessayez dans un instant.";
    } finally { btn.disabled = false; }
  }

  async function appel(system, content) {
    const res = await fetch(PROXY_URL, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ purpose: "evaluation", max_tokens: 2000, system, messages: [{ role: "user", content }] }) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.error) throw new Error(data.error?.message || `erreur ${res.status}`);
    const raw = (data.content || []).map((b) => b.text || "").join("");
    const a = raw.indexOf("{");
    if (a < 0) throw new Error("réponse inexploitable");
    try { return JSON.parse(raw.slice(a, raw.lastIndexOf("}") + 1)); }
    catch { return JSON.parse(window.JSONRepair.jsonrepair(raw.slice(a))); }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderThemes(); renderSwot(); renderOuverts();
    $("#swot-check").onclick = corrigerSwot;
    $("#swot-reset").onclick = renderSwot;
  });
})();

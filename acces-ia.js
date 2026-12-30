/* ═══════════════════════════════════════════════════════════════
   CODE D'ACCÈS À L'IA, commun à toutes les activités de la plateforme
   Le code n'est PAS dans ce fichier : c'est le relais Cloudflare qui le
   vérifie (secret CODE_ACCES). Ici, on le demande à l'étudiant quand le
   relais le réclame, puis on le garde dans son navigateur.
   ═══════════════════════════════════════════════════════════════ */
window.relaisIA = (function () {
  "use strict";
  // <script src="acces-ia.js" data-porte="adresse de l'accueil"> : le code est demandé dès l'ouverture de la page
  const accueil = document.currentScript?.dataset.porte;
  const RELAIS = "https://simulations-ndrc.infocomluc.workers.dev/";
  const CLE = "ndrc-code-acces";
  let memoire = "", enCours = null, refusLe = 0;
  try { memoire = localStorage.getItem(CLE) || ""; } catch { /* navigation privée */ }
  const garder = (c) => { memoire = c; try { c ? localStorage.setItem(CLE, c) : localStorage.removeItem(CLE); } catch { /* idem */ } };

  // Une seule fenêtre à la fois, même si deux demandes partent ensemble
  function demander(faux, porte) {
    if (enCours) return enCours;
    if (!porte && Date.now() - refusLe < 4000) return Promise.resolve("");
    enCours = new Promise((fin) => {
      const d = document.createElement("dialog");
      d.className = porte ? "code-ia porte" : "code-ia";
      d.setAttribute("aria-labelledby", "code-ia-titre");
      d.innerHTML = `<style>
        .code-ia{position:fixed;inset:0;margin:auto;height:fit-content;border:0;border-top:7px solid #00B4FF;border-radius:18px;padding:26px;width:min(420px,calc(100vw - 32px));color:#0B1F4D;background:#fff;font:16px/1.55 Manrope,system-ui,sans-serif;box-shadow:0 24px 70px rgba(11,31,77,.35)}
        .code-ia::backdrop{background:rgba(11,31,77,.6)}
        .code-ia.porte::backdrop{background:rgba(11,31,77,.94)}
        .code-ia h2{margin:0 0 6px;font:800 1.4rem/1.2 Sora,system-ui,sans-serif;color:#0B1F4D}
        .code-ia p{margin:0 0 14px;color:#3D5280}.code-ia .faux{color:#C8234A;font-weight:700}
        .code-ia label{display:block;font-weight:700;margin-bottom:6px}
        .code-ia input{box-sizing:border-box;width:100%;min-height:46px;padding:8px 12px;font:inherit;border:1.5px solid #8FA6CF;border-radius:10px;background:#fff;color:#0B1F4D}
        .code-ia div{display:flex;gap:10px;margin-top:16px}
        .code-ia button{flex:1;min-height:46px;border-radius:12px;font:inherit;font-weight:700;cursor:pointer;border:2px solid #D6E8FF;background:#fff;color:#0B1F4D}
        .code-ia button[type=submit]{background:#0B1F4D;border-color:#0B1F4D;color:#fff}
        .code-ia :focus-visible{outline:3px solid #0B5FD9;outline-offset:2px}</style>
        <form><h2 id="code-ia-titre">Code d'accès à l'IA</h2>
        <p class="${faux ? "faux" : ""}">${faux ? "Ce code n'est pas le bon, ou il a changé. Demandez le nouveau à votre professeur." : "Cette activité utilise l'intelligence artificielle. Saisissez le code donné par votre professeur."}</p>
        <label for="code-ia-champ">Code</label><input id="code-ia-champ" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="100" required>
        <div><button type="button">${porte ? "Retour à l'accueil" : "Annuler"}</button><button type="submit">Valider</button></div></form>`;
      const fermer = (v) => { d.close(); d.remove(); enCours = null; if (!v) refusLe = Date.now(); fin(v); };
      d.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); const v = d.querySelector("input").value.trim(); if (v) fermer(v); });
      d.querySelector("button[type=button]").addEventListener("click", () => fermer(""));
      d.addEventListener("cancel", (e) => { e.preventDefault(); fermer(""); });
      document.body.appendChild(d);
      d.showModal();
    });
    return enCours;
  }

  // Vérifie un code sans rien demander à l'IA : une demande vide est refusée (400) si le code est bon,
  // et refusée pour le code (401) s'il est faux. Aucun token n'est dépensé.
  async function codeValable(code) {
    const r = await fetch(RELAIS, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code }) });
    return r.status !== 401;
  }
  async function porte() {
    let faux = false;
    try {
      while (!(memoire && await codeValable(memoire))) {
        if (memoire) { faux = true; garder(""); }
        const c = await demander(faux, true);
        if (!c) { location.href = accueil; return; }
        memoire = c;
      }
      garder(memoire);
    } catch { /* relais injoignable : la page s'ouvre, mais l'IA restera protégée par le relais */ }
  }
  if (accueil) document.readyState === "loading" ? addEventListener("DOMContentLoaded", porte) : porte();

  // S'utilise comme fetch(adresse, options)
  return async function (adresse, options) {
    const corps = JSON.parse(options.body);
    for (;;) {
      const essai = memoire;
      const rep = await fetch(adresse, { ...options, body: JSON.stringify(essai ? { ...corps, code: essai } : corps) });
      if (rep.status !== 401) return rep;
      const d = await rep.clone().json().catch(() => ({}));
      if (d.error?.type !== "code_acces") return rep; // autre refus : ce n'est pas l'affaire du code
      if (memoire !== essai) continue;                // le bon code vient d'être saisi pour une autre demande
      const nouveau = await demander(!!essai);
      if (!nouveau) return rep;
      garder(nouveau);
    }
  };
})();

/* ═══════════════════════════════════════════════════════════════
   VOIX DES PERSONNAGES
   Lit les messages avec la synthèse vocale du navigateur : gratuit,
   sans clé et sans token. La qualité dépend de l'appareil.
   ═══════════════════════════════════════════════════════════════ */
window.VOIX = (function () {
  "use strict";
  const synth = window.speechSynthesis;
  const possible = !!synth && "SpeechSynthesisUtterance" in window;
  const DEBIT = 1.3; // débit général : 1 = débit normal de la voix, 1.5 = très rapide
  const CLE = "ndrc-voix-auto";
  const FEMMES = /denise|[ée]loise|hortense|julie|am[ée]lie|audrey|aur[ée]lie|marie|virginie|vivienne|brigitte|c[ée]line|coralie|jacqueline|jos[ée]phine|yvette|charline|ariane|sylvie|google fran|female|femme/i;
  const HOMMES = /henri|paul|claude|thomas|nicolas|daniel|r[ée]my|alain|j[ée]r[ôo]me|maurice|yves|fabrice|antoine|jean|gerard|\bmale|homme/i;
  let auto = false, tour = 0, liberer = null, bouton = null;
  const gardees = []; // Chrome coupe la lecture si rien ne retient les phrases en mémoire
  try { auto = localStorage.getItem(CLE) === "oui"; } catch { /* navigation privée */ }
  if (possible) synth.getVoices(); // lance le chargement des voix

  function choisir(femme) {
    const note = (v) => (/^fr[-_]FR/i.test(v.lang) ? 4 : 0) + ((femme ? FEMMES : HOMMES).test(v.name) ? 10 : (femme ? HOMMES : FEMMES).test(v.name) ? -5 : 0)
      + (/natural|premium|enhanced|am[ée]lior|online/i.test(v.name) ? 5 : 0);
    const v = synth.getVoices().filter((x) => /^fr/i.test(x.lang)).sort((a, b) => note(b) - note(a))[0] || null;
    return { voix: v, exacte: !!v && (femme ? FEMMES : HOMMES).test(v.name) };
  }
  // Les voix en ligne s'arrêtent après une quinzaine de secondes : on leur donne des phrases courtes.
  // Les voix installées sur l'appareil lisent tout d'un trait, sans blanc entre les phrases.
  const phrases = (t, max) => (t.replace(/[«»*_]/g, "").replace(/\s+/g, " ").match(/[^.!?…]+[.!?…]*\s*/g) || [t])
    .reduce((l, p) => { const d = l[l.length - 1]; if (d && (d + p).length < max) l[l.length - 1] = d + p; else l.push(p); return l; }, []);

  function marquer(b, on) {
    if (!b) return;
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", on ? "Arrêter la lecture" : "Écouter ce message");
  }
  function arreter() {
    tour++;
    if (possible) synth.cancel();
    marquer(bouton, false); bouton = null; gardees.length = 0;
    const l = liberer; liberer = null; l?.();
  }
  // Renvoie une promesse tenue à la fin de la lecture (ou à son arrêt)
  function lire(texte, { femme = false, humeur = 3, age = 40, b = null } = {}) {
    if (!possible || !texte) return Promise.resolve();
    arreter();
    const moi = tour, { voix, exacte } = choisir(femme);
    bouton = b; marquer(b, true);
    return new Promise((fin) => {
      liberer = fin;
      const liste = phrases(texte, voix?.localService ? 2000 : 180);
      const secours = setTimeout(() => { if (moi === tour) arreter(); }, 5000 + texte.length * 130);
      liste.forEach((p, i) => {
        const u = new SpeechSynthesisUtterance(p);
        u.lang = voix?.lang || "fr-FR"; if (voix) u.voice = voix;
        u.rate = DEBIT * ({ 1: 1.1, 2: 1.05 }[humeur] || 1) * (age > 65 ? 0.9 : 1);
        u.pitch = (femme ? 1.05 : exacte ? 0.95 : 0.7) + (humeur === 1 ? 0.08 : 0);
        const suite = () => { if (i === liste.length - 1) { clearTimeout(secours); if (moi === tour) arreter(); } };
        u.onend = suite;
        u.onerror = () => { clearTimeout(secours); if (moi === tour) arreter(); };
        gardees.push(u); synth.speak(u);
      });
    });
  }
  addEventListener("pagehide", () => possible && synth.cancel());
  return {
    possible, lire, arreter,
    get auto() { return possible && auto; },
    set auto(v) { auto = !!v; try { localStorage.setItem(CLE, auto ? "oui" : "non"); } catch { /* idem */ } },
    get enCours() { return !!liberer; },
  };
})();

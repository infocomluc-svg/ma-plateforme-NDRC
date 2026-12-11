// AFFICHAGE DES MÉDIAS CIBLÉS — Plateforme BTS NDRC
// Place automatiquement les médias de medias-data.js dans les blocs <div data-medias="...">.
// Fonctionne depuis la racine du site comme depuis un sous-dossier (simulations/).
(function () {
  var script = document.currentScript;
  var base = script ? script.src.replace(/medias\.js(\?.*)?$/, "") : "";
  var url = function (src) { return /^https?:\/\//.test(src) ? src : base + src; };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var LIBELLE = { infographie: "Infographie", video: "Vidéo", audio: "Capsule audio" };

  var css = [
    ".media-ndrc{margin:1.4rem 0;border:2px solid #e9ecef;border-radius:14px;overflow:hidden;background:#fff}",
    ".media-ndrc__tete{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .8rem;padding:.8rem 1rem;background:#f8f9fa;border-bottom:1px solid #e9ecef}",
    ".media-ndrc__type{font-size:.72rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#fff;background:#1a7a4a;border-radius:50px;padding:.2rem .7rem}",
    ".media-ndrc__type--video{background:#f47c20}.media-ndrc__type--audio{background:#0b1f4d}",
    ".media-ndrc__titre{font-weight:800;font-size:1rem;color:#1a1a2e;margin:0;flex:1 1 12rem}",
    ".media-ndrc__corps{padding:1rem;text-align:center}",
    ".media-ndrc__corps img{display:block;width:100%;max-width:560px;height:auto;margin:0 auto;border-radius:8px}",
    ".media-ndrc__corps video,.media-ndrc__corps audio{width:100%;max-width:640px}",
    ".media-ndrc__cadre{position:relative;width:100%;max-width:640px;margin:0 auto;aspect-ratio:16/9}",
    ".media-ndrc__cadre iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:8px}",
    ".media-ndrc__pied{display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center;justify-content:space-between;padding:.8rem 1rem;border-top:1px solid #e9ecef;font-size:.88rem}",
    ".media-ndrc__retenir{margin:0;flex:1 1 16rem;color:#2d3748}",
    ".media-ndrc__retenir b{color:#1a7a4a}",
    ".media-ndrc__lien{font-weight:800;color:#1a7a4a;text-decoration:none;white-space:nowrap;padding:.4rem 0}",
    ".media-ndrc__lien:hover{text-decoration:underline}",
    ".media-ndrc-pli{margin:.7rem 0}",
    ".media-ndrc-pli>summary{display:inline-flex;align-items:center;gap:.4rem;min-height:44px;padding:.5rem 1rem;border-radius:50px;background:#1a1a2e;color:#fff;font-weight:800;font-size:.85rem;cursor:pointer;list-style:none}",
    ".media-ndrc-pli>summary::-webkit-details-marker{display:none}",
    ".media-ndrc-pli>summary:focus-visible{outline:3px solid #f47c20;outline-offset:2px}",
    ".media-ndrc-pli[open]>summary{background:#f47c20}",
    ".media-ndrc-pli .media-ndrc{margin:.7rem 0 0}",
    // Sur téléphone : le média prend toute la largeur de l'écran pour rester lisible
    "@media (max-width:600px){[data-medias] .media-ndrc{margin-left:calc(50% - 50vw);margin-right:calc(50% - 50vw);border-radius:0;border-left:0;border-right:0}.media-ndrc-pli .media-ndrc{margin-left:-.9rem;margin-right:-.9rem}.media-ndrc-pli .media-ndrc__corps{padding:0}.media-ndrc__corps{padding:0}.media-ndrc__corps img{border-radius:0;max-width:none}}"
  ].join("");

  function corps(m) {
    if (m.type === "infographie") {
      return '<a href="' + esc(url(m.src)) + '" target="_blank" rel="noopener" title="Ouvrir en grand">' +
        '<img src="' + esc(url(m.src)) + '" alt="' + esc(m.alt) + '" loading="lazy"></a>';
    }
    if (m.type === "audio") {
      return '<audio controls preload="none" src="' + esc(url(m.src)) + '"></audio>';
    }
    if (m.type === "video") {
      // Vidéo Tubes (PeerTube) ou autre lecteur intégrable : src = adresse d'intégration (…/videos/embed/…)
      if (/\/embed\//.test(m.src)) {
        return '<div class="media-ndrc__cadre"><iframe src="' + esc(m.src) + '" title="' + esc(m.titre) +
          '" allowfullscreen loading="lazy"></iframe></div>';
      }
      return '<video controls preload="none" src="' + esc(url(m.src)) + '"></video>';
    }
    return "";
  }

  function carte(m) {
    var lien = m.type === "infographie" ? "Ouvrir en grand ↗" : (m.type === "video" ? "Ouvrir la vidéo ↗" : "Ouvrir ↗");
    var lienSrc = m.lien || m.src;
    return '<figure class="media-ndrc" id="media-' + esc(m.id) + '">' +
      '<div class="media-ndrc__tete"><span class="media-ndrc__type media-ndrc__type--' + esc(m.type) + '">' +
      esc(LIBELLE[m.type] || m.type) + (m.duree ? " · " + esc(m.duree) : "") + '</span>' +
      '<p class="media-ndrc__titre">' + esc(m.titre) + '</p></div>' +
      '<div class="media-ndrc__corps">' + corps(m) + '</div>' +
      '<figcaption class="media-ndrc__pied">' +
      (m.retenir ? '<p class="media-ndrc__retenir"><b>À retenir :</b> ' + esc(m.retenir) + '</p>' : "") +
      '<a class="media-ndrc__lien" href="' + esc(url(lienSrc)) + '" target="_blank" rel="noopener">' + lien + '</a>' +
      '</figcaption></figure>';
  }

  function styles() {
    if (!document.getElementById("medias-ndrc-css")) {
      var st = document.createElement("style"); st.id = "medias-ndrc-css"; st.textContent = css;
      document.head.appendChild(st);
    }
  }

  function placer() {
    var liste = window.MEDIAS_NDRC || [];
    var blocs = document.querySelectorAll("[data-medias]");
    if (!blocs.length) return;
    styles();
    var deja = {};
    Array.prototype.forEach.call(blocs, function (bloc) {
      var voulues = bloc.getAttribute("data-medias").split(/\s+/).filter(Boolean);
      var html = liste.filter(function (m) {
        if (deja[m.id] && !bloc.hasAttribute("data-medias-repeter")) return false;
        return m.notions.some(function (n) { return voulues.indexOf(n) >= 0; });
      }).map(function (m) { deja[m.id] = true; return carte(m); }).join("");
      bloc.innerHTML = html;
      bloc.hidden = !html;
    });
  }

  // Média proposé après une erreur : bloc dépliable « Revoir avec l'infographie »
  // cle : voir MEDIAS_NDRC_ERREURS dans medias-data.js ; ouvert : true pour l'afficher déplié
  function apresErreur(cle, ouvert) {
    var notion = (window.MEDIAS_NDRC_ERREURS || {})[cle];
    if (!notion) return "";
    var m = (window.MEDIAS_NDRC || []).filter(function (x) { return x.notions.indexOf(notion) >= 0; })[0];
    if (!m) return "";
    styles();
    var mot = m.type === "video" ? "la vidéo" : m.type === "audio" ? "la capsule audio" : "l'infographie";
    return '<details class="media-ndrc-pli"' + (ouvert ? " open" : "") + '><summary title="' + esc(m.titre) + '">📊 Revoir avec ' + mot + '</summary>' + carte(m) + '</details>';
  }
  window.MEDIAS_NDRC_APRES_ERREUR = apresErreur;

  // Accessible aux autres scripts (corrections IA, bilans) pour proposer un média après coup
  window.MEDIAS_NDRC_PLACER = placer;
  window.MEDIAS_NDRC_CARTE = function (id) {
    var m = (window.MEDIAS_NDRC || []).filter(function (x) { return x.id === id; })[0];
    return m ? carte(m) : "";
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", placer);
  else placer();
})();

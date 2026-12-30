// MODULE PROSPECTION PAR EMAIL : réglages
// Aucun email n'est prérédigé : l'étudiant écrit, le tuteur IA (tuteur.js) l'aide.
// 1. ENVOI_URL : adresse de l'application Web Google (voir LISEZ-MOI.md).
//    Vide = mode simulation : aucun email ne part.
window.PROSPECTION_ENVOI_URL = "https://script.google.com/macros/s/AKfycbw4kZIwxeVAhwmfIk3EORZ_V6-dbg7SQVoF6_CSiV3yG-WqBkOEq5JdaDVQLM2SuxZIjQ/exec";

// 2. Les situations de rédaction
window.PROSPECTION_SITUATIONS = [
  {
    "cle": "rev-1",
    "cible": "Revendeur",
    "etape": "1. Premier contact",
    "piece": "catalogue",
    "mission": "Vous écrivez à un revendeur pour la première fois. Objectif : obtenir un rendez-vous de démonstration."
  },
  {
    "cle": "rev-2",
    "cible": "Revendeur",
    "etape": "2. Relance",
    "piece": "catalogue",
    "mission": "Le revendeur n'a pas répondu à votre premier email. Objectif : obtenir un rendez-vous, avec un nouvel argument et sans reproche."
  },
  {
    "cle": "rev-3",
    "cible": "Revendeur",
    "etape": "3. Envoi de l'offre",
    "piece": "offre",
    "mission": "Le revendeur a montré de l'intérêt. Objectif : présenter l'offre et obtenir un accord de principe ou une date de décision."
  },
  {
    "cle": "pre-1",
    "cible": "Prescripteur",
    "etape": "1. Premier contact",
    "piece": "demo",
    "mission": "Vous écrivez à un prescripteur pour la première fois. Objectif : lui faire accepter une démonstration gratuite."
  },
  {
    "cle": "pre-2",
    "cible": "Prescripteur",
    "etape": "2. Relance",
    "piece": "demo",
    "mission": "Le prescripteur n'a pas répondu à votre premier email. Objectif : obtenir la démonstration, avec un nouvel argument et sans reproche."
  },
  {
    "cle": "pre-3",
    "cible": "Prescripteur",
    "etape": "3. Après la démonstration",
    "piece": "catalogue",
    "mission": "La démonstration a eu lieu. Objectif : remercier le prescripteur et obtenir qu'il présente la solution aux personnes concernées."
  }
];

// 3. Les 5 points essentiels : des questions, jamais de phrase à recopier
window.PROSPECTION_POINTS = [
  [
    "Objet",
    "Qu'est-ce qui donnerait envie à ce prospect d'ouvrir votre message ?"
  ],
  [
    "Accroche personnalisée",
    "Qu'avez-vous remarqué chez lui qui prouve que vous le connaissez ?"
  ],
  [
    "Besoin du prospect",
    "Quel problème rencontrent ses clients ou les personnes qu'il accompagne ?"
  ],
  [
    "Proposition",
    "Que gagne-t-il avec Grandilis, et quelle preuve le montre ?"
  ],
  [
    "Appel à l'action",
    "Quelle seule chose lui demandez-vous, et pour quand ?"
  ]
];

// 4. Ajouté automatiquement sous chaque email : signature et mentions obligatoires
window.PROSPECTION_PIED = "--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite";

window.PROSPECTION_PIECES = [
  {
    "cle": "catalogue",
    "nom": "Catalogue Grandilis",
    "fichier": "catalogue-grandilis.pdf",
    "url": "https://infocomluc-svg.github.io/ma-plateforme-NDRC/prospection-email/pieces-jointes/catalogue-grandilis.pdf"
  },
  {
    "cle": "offre",
    "nom": "Offre commerciale revendeur",
    "fichier": "offre-revendeur-grandilis.pdf",
    "url": "https://infocomluc-svg.github.io/ma-plateforme-NDRC/prospection-email/pieces-jointes/offre-revendeur-grandilis.pdf"
  },
  {
    "cle": "demo",
    "nom": "Déroulé de la démonstration",
    "fichier": "demonstration-grandilis.pdf",
    "url": "https://infocomluc-svg.github.io/ma-plateforme-NDRC/prospection-email/pieces-jointes/demonstration-grandilis.pdf"
  }
];

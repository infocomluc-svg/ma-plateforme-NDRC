// MODULE PROSPECTION PAR EMAIL : réglages
// Aucun email n'est prérédigé : l'étudiant écrit, le tuteur IA (tuteur.js) l'aide.
// 1. ENVOI_URL : adresse de l'application Web Google (voir LISEZ-MOI.md).
//    Vide = mode simulation : aucun email ne part.
window.PROSPECTION_ENVOI_URL = "https://script.google.com/macros/s/AKfycbw4kZIwxeVAhwmfIk3EORZ_V6-dbg7SQVoF6_CSiV3yG-WqBkOEq5JdaDVQLM2SuxZIjQ/exec";

// 2. Les situations de rédaction
window.PROSPECTION_SITUATIONS = [
  {
    "cle": "rev-1",
    "points": "premier",
    "cible": "Revendeur",
    "etape": "1. Premier contact",
    "piece": "catalogue",
    "mission": "Vous écrivez à un revendeur pour la première fois. Objectif : obtenir un rendez-vous de démonstration."
  },
  {
    "cle": "rev-2",
    "points": "relance",
    "cible": "Revendeur",
    "etape": "2. Relance",
    "piece": "catalogue",
    "mission": "Le revendeur n'a pas répondu à votre premier email. Objectif : obtenir un rendez-vous, avec un nouvel argument et sans reproche."
  },
  {
    "cle": "rev-3",
    "points": "offre",
    "cible": "Revendeur",
    "etape": "3. Envoi de l'offre",
    "piece": "offre",
    "mission": "Le revendeur a montré de l'intérêt. Objectif : présenter l'offre et obtenir un accord de principe ou une date de décision."
  },
  {
    "cle": "pre-1",
    "points": "premier",
    "cible": "Prescripteur",
    "etape": "1. Premier contact",
    "piece": "demo",
    "mission": "Vous écrivez à un prescripteur pour la première fois. Objectif : lui faire accepter une démonstration gratuite."
  },
  {
    "cle": "pre-2",
    "points": "relance",
    "cible": "Prescripteur",
    "etape": "2. Relance",
    "piece": "demo",
    "mission": "Le prescripteur n'a pas répondu à votre premier email. Objectif : obtenir la démonstration, avec un nouvel argument et sans reproche."
  },
  {
    "cle": "pre-3",
    "points": "apres",
    "cible": "Prescripteur",
    "etape": "3. Après la démonstration",
    "piece": "catalogue",
    "mission": "La démonstration a eu lieu. Objectif : remercier le prescripteur et obtenir qu'il présente la solution aux personnes concernées."
  }
];

// 3. Les 5 points essentiels, selon le moment de la prospection : des questions, jamais de phrase à recopier
//    [titre, question posée à l'étudiant, critère donné au tuteur IA]
window.PROSPECTION_POINTS = {
  "premier": [
    ["Objet", "Qu'est-ce qui donnerait envie à ce prospect d'ouvrir votre message ?", "court, précis, il donne envie d'ouvrir"],
    ["Accroche personnalisée", "Qu'avez-vous remarqué chez lui qui prouve que vous le connaissez ?", "elle prouve que l'étudiant connaît ce prospect"],
    ["Besoin du prospect", "Quel problème rencontrent ses clients ou les personnes qu'il accompagne ?", "son problème, ou celui de ses clients, avant de parler du produit"],
    ["Proposition", "Que gagne-t-il avec Grandilis, et quelle preuve le montre ?", "un bénéfice concret pour lui, appuyé par une preuve exacte"],
    ["Appel à l'action", "Quelle seule chose lui demandez-vous, et pour quand ?", "une seule demande, simple et datée"]
  ],
  "relance": [
    ["Objet renouvelé", "Le premier objet n'a pas suffi : qu'est-ce qui attirerait son attention cette fois ?", "différent du premier email, court, il donne une nouvelle raison d'ouvrir"],
    ["Rappel du premier message", "Comment situer votre premier email en une ligne, sans reproche ?", "bref, courtois, sans reproche ni culpabilisation, compréhensible par quelqu'un qui n'a pas lu le premier email"],
    ["Nouvel argument", "Qu'apportez-vous à ce prospect que votre premier email ne disait pas ?", "un élément réellement nouveau, utile à ce prospect et exact, pas une répétition du premier email"],
    ["Frein levé", "Qu'est-ce qui a pu le retenir de répondre, et comment le rassurer ?", "une hésitation probable (temps, risque, coût, utilité) est anticipée et traitée par un fait exact"],
    ["Réponse facile", "Quelle demande encore plus simple que la première lui faites-vous, et pour quand ?", "une seule demande, qui demande peu d'effort, datée, sans pression"]
  ],
  "offre": [
    ["Objet explicite", "Comment saura-t-il, dès l'objet, qu'il reçoit son offre ?", "il annonce clairement l'offre et à qui elle s'adresse"],
    ["Rappel de l'échange", "Quel besoin a-t-il exprimé, et comment montrer que vous l'avez écouté ?", "il relie l'offre à l'intérêt ou au besoin exprimé par ce prospect"],
    ["Conditions clés", "Quelles conditions doit-il connaître sans ouvrir la pièce jointe ?", "l'essentiel de l'offre est résumé, avec des chiffres exacts, et la pièce jointe est annoncée"],
    ["Valeur pour lui", "Que lui rapportent ces conditions, et quel risque lui évitent-elles ?", "les conditions sont traduites en bénéfices pour ce revendeur, pas seulement énumérées"],
    ["Demande de décision", "Quelle décision attendez-vous, avant quelle date, et que se passe-t-il ensuite ?", "une décision claire, une échéance cohérente avec la validité de l'offre (30 jours), une étape suivante"]
  ],
  "apres": [
    ["Objet rattaché à la démonstration", "Comment lui rappeler, dès l'objet, votre rencontre ?", "il fait le lien avec la démonstration, sans être vague"],
    ["Remerciement précis", "De quel moment ou de quelle remarque de la démonstration pouvez-vous parler ?", "un remerciement sincère, avec un détail propre à cette rencontre"],
    ["Utilité pour son public", "Qu'est-ce que la démonstration a montré d'utile pour les personnes qu'il accompagne ?", "un bénéfice pour les personnes accompagnées, exact, sans promesse médicale ni pression commerciale"],
    ["Aide pour en parler", "Que lui donnez-vous pour qu'il puisse conseiller les personnes concernées ?", "une ressource concrète et facile à utiliser, la pièce jointe est annoncée"],
    ["Suite à donner", "Quelle prochaine étape proposez-vous, et pour quand ?", "une seule suite, simple et datée, sans obligation"]
  ]
};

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

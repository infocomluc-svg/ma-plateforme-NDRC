// MODULE PROSPECTION PAR EMAIL — réglages et modèles intégrés
// 1. ENVOI_URL : adresse de l'application Web Google (voir prospection-email/LISEZ-MOI.md).
//    Vide = mode simulation : aucun email ne part.
window.PROSPECTION_ENVOI_URL = "https://script.google.com/macros/s/AKfycbw4kZIwxeVAhwmfIk3EORZ_V6-dbg7SQVoF6_CSiV3yG-WqBkOEq5JdaDVQLM2SuxZIjQ/exec";

// 2. Modèles utilisés en mode simulation, ou si le tableur Google ne répond pas.
//    Quand le script est branché, ce sont les modèles du TABLEUR qui s'affichent.
window.PROSPECTION_MODELES = [
  {
    "cle": "rev-1",
    "cible": "Revendeur",
    "etape": "1. Premier contact",
    "objet": "Vos clients malvoyants à {{ville}} : une solution à leur proposer",
    "corps": "Bonjour {{contact}},\n\n{{accroche}}\n\nDans {{activite}}, vous accueillez sans doute des personnes qui n'arrivent plus à lire leur courrier ou une notice, même avec des lunettes adaptées.\n\nGrandilis conçoit des agrandisseurs électroniques simples : on pose le document, il s'affiche en grand sur un écran. Nos revendeurs reçoivent un appareil de démonstration et une formation d'une heure.\n\nSeriez-vous disponible 15 minutes la semaine prochaine pour une démonstration chez {{entreprise}} ?\n\nVous trouverez notre catalogue en pièce jointe.\n\nBien cordialement,\n\n--\n{{etudiant}}\nConseiller commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "catalogue"
  },
  {
    "cle": "rev-2",
    "cible": "Revendeur",
    "etape": "2. Relance",
    "objet": "{{entreprise}} : avez-vous pu regarder notre catalogue ?",
    "corps": "Bonjour {{contact}},\n\nJe vous ai écrit récemment au sujet des agrandisseurs électroniques Grandilis.\n\n{{accroche}}\n\nDeux points peuvent intéresser {{activite}} : l'appareil de démonstration est prêté, et la première commande est sans minimum.\n\nPréférez-vous un échange par téléphone ou un passage à {{ville}} ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nConseiller commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "catalogue"
  },
  {
    "cle": "rev-3",
    "cible": "Revendeur",
    "etape": "3. Envoi de l'offre",
    "objet": "Votre offre revendeur Grandilis pour {{entreprise}}",
    "corps": "Bonjour {{contact}},\n\nMerci pour notre échange. {{accroche}}\n\nComme convenu, voici notre offre revendeur pour {{entreprise}}. Elle comprend :\n- un tarif revendeur sur les trois appareils de la gamme ;\n- le prêt d'un appareil de démonstration pendant 3 mois ;\n- une formation d'une heure pour votre équipe à {{ville}}.\n\nL'offre est valable 30 jours. Quelle question souhaitez-vous que nous abordions avant de la valider ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nConseiller commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "offre"
  },
  {
    "cle": "pre-1",
    "cible": "Prescripteur",
    "etape": "1. Premier contact",
    "objet": "Basse vision : une démonstration pour {{entreprise}}",
    "corps": "Bonjour {{contact}},\n\n{{accroche}}\n\nDans {{activite}}, vous accompagnez des personnes dont la vue baisse. Beaucoup ignorent qu'il existe des aides simples pour continuer à lire et à écrire.\n\nGrandilis conçoit des agrandisseurs électroniques faciles à prendre en main. Je vous propose une démonstration gratuite de 20 minutes à {{ville}}, sans engagement, pour que vous puissiez en parler en connaissance de cause.\n\nQuel jour vous conviendrait ?\n\nVous trouverez en pièce jointe le déroulé de la démonstration.\n\nBien cordialement,\n\n--\n{{etudiant}}\nConseiller commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "demo"
  },
  {
    "cle": "pre-2",
    "cible": "Prescripteur",
    "etape": "2. Relance",
    "objet": "Démonstration basse vision à {{ville}} : deux dates possibles ?",
    "corps": "Bonjour {{contact}},\n\nJe reviens vers vous au sujet de la démonstration gratuite que je vous ai proposée.\n\n{{accroche}}\n\nElle dure 20 minutes et se fait dans vos locaux, avec des documents du quotidien : courrier, notice, journal.\n\nAuriez-vous une disponibilité dans les deux prochaines semaines ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nConseiller commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "demo"
  },
  {
    "cle": "pre-3",
    "cible": "Prescripteur",
    "etape": "3. Après la démonstration",
    "objet": "Suite à notre démonstration chez {{entreprise}}",
    "corps": "Bonjour {{contact}},\n\nMerci pour votre accueil à {{ville}}. {{accroche}}\n\nVous trouverez en pièce jointe notre catalogue, à garder à disposition des personnes que vous accompagnez.\n\nPuis-je vous rappeler dans un mois pour recueillir vos retours ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nConseiller commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "catalogue"
  }
];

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

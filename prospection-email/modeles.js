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
    "corps": "Bonjour {{contact}},\n\nQue proposez-vous à vos clients qui ne parviennent plus à lire une notice ou une étiquette, même avec leurs lunettes ?\n\nJe suis {{etudiant}}, de la société Grandilis, spécialiste des agrandisseurs électroniques pour personnes malvoyantes.\n\n{{personnalisation}}\n\nEn proposant nos appareils, vous répondez à un besoin réel de votre clientèle, avec un taux de marque de 30 %. Nous vous prêtons un appareil de démonstration pendant 3 mois, nous formons votre équipe en une heure et votre première commande est sans minimum.\n\nPuis-je passer vous le montrer {{creneau}}, en 15 minutes ?\n\nVous trouverez notre catalogue en pièce jointe.\n\nBien cordialement,\n\n--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "catalogue"
  },
  {
    "cle": "rev-2",
    "cible": "Revendeur",
    "etape": "2. Relance",
    "objet": "{{entreprise}} : un agrandisseur à essayer pendant 3 mois",
    "corps": "Bonjour {{contact}},\n\nEt si vos clients malvoyants pouvaient essayer un agrandisseur directement chez vous ?\n\nJe suis {{etudiant}}, de la société Grandilis. Je vous ai écrit récemment à ce sujet.\n\n{{personnalisation}}\n\nVous pouvez juger sans risque : l'appareil de démonstration vous est prêté pendant 3 mois et votre première commande est sans minimum.\n\nÊtes-vous disponible {{creneau}}, par téléphone ou à {{ville}} ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "catalogue"
  },
  {
    "cle": "rev-3",
    "cible": "Revendeur",
    "etape": "3. Envoi de l'offre",
    "objet": "Votre offre revendeur Grandilis pour {{entreprise}}",
    "corps": "Bonjour {{contact}},\n\nMerci pour notre échange. {{personnalisation}}\n\nVoici l'offre que je vous propose pour {{entreprise}} :\n- un prix d'achat de 203 € HT pour le Mobile, 525 € pour la Table et 735 € pour la Voix, soit un taux de marque de 30 % ;\n- le prêt d'un appareil de démonstration pendant 3 mois ;\n- une formation d'une heure pour votre équipe ;\n- une première commande sans minimum, avec un paiement à 30 jours.\n\nCette offre, détaillée en pièce jointe, est valable 30 jours.\n\nPuis-je vous appeler {{creneau}} pour la valider ensemble ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "offre"
  },
  {
    "cle": "pre-1",
    "cible": "Prescripteur",
    "etape": "1. Premier contact",
    "objet": "Basse vision : une démonstration pour {{entreprise}}",
    "corps": "Bonjour {{contact}},\n\nQue répondez-vous à une personne qui ne parvient plus à lire son courrier, même avec ses lunettes ?\n\nJe suis {{etudiant}}, de la société Grandilis, spécialiste des agrandisseurs électroniques pour personnes malvoyantes.\n\n{{personnalisation}}\n\nJe vous propose une démonstration gratuite de 20 minutes, sans engagement. Votre équipe pourra ainsi conseiller les personnes concernées en connaissance de cause. Aucun appareil ne leur est vendu pendant la séance.\n\nSeriez-vous disponible {{creneau}}, dans vos locaux ?\n\nVous trouverez le déroulé de la démonstration en pièce jointe.\n\nBien cordialement,\n\n--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "demo"
  },
  {
    "cle": "pre-2",
    "cible": "Prescripteur",
    "etape": "2. Relance",
    "objet": "Basse vision à {{ville}} : 20 minutes pour essayer trois appareils",
    "corps": "Bonjour {{contact}},\n\nLire seul son courrier, c'est garder son autonomie.\n\nJe suis {{etudiant}}, de la société Grandilis. Je vous ai proposé récemment une démonstration gratuite de nos agrandisseurs électroniques.\n\n{{personnalisation}}\n\nEn 20 minutes, votre équipe essaie trois appareils avec des documents du quotidien : un courrier, une notice, un journal. C'est sans engagement.\n\nÊtes-vous disponible {{creneau}} ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
    "piece": "demo"
  },
  {
    "cle": "pre-3",
    "cible": "Prescripteur",
    "etape": "3. Après la démonstration",
    "objet": "Suite à notre démonstration chez {{entreprise}}",
    "corps": "Bonjour {{contact}},\n\nMerci pour votre accueil à {{ville}}. {{personnalisation}}\n\nVous trouverez en pièce jointe notre catalogue : il vous aidera à répondre aux personnes qui vous demandent conseil pour lire ou écrire plus facilement.\n\nJe reste à votre disposition si l'une d'elles souhaite essayer un appareil.\n\nPuis-je vous appeler {{creneau}} pour recueillir vos premiers retours ?\n\nBien cordialement,\n\n--\n{{etudiant}}\nService commercial, Grandilis\ncontact@grandilis.example\n\nVous recevez ce message professionnel car votre établissement figure au répertoire public des entreprises. Pour ne plus recevoir nos messages, répondez STOP : la désinscription est immédiate et gratuite.\nPolitique de confidentialité : https://grandilis.example/confidentialite",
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

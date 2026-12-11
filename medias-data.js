// CATALOGUE DES MÉDIAS DE LA PLATEFORME BTS NDRC
// Un média = une entrée. Il s'affiche automatiquement dans toute page qui contient
//   <div data-medias="NOTION"></div>   (plusieurs notions : séparées par un espace)
// et qui charge medias-data.js puis medias.js.
//
// Champs :
//   id       identifiant unique, sans espace
//   type     "infographie" | "video" | "audio"
//   titre    titre affiché
//   notions  notions couvertes ("module.notion"), utilisées par data-medias
//   module   module de la plateforme
//   bloc     repère dans le référentiel
//   src      chemin du fichier (depuis la racine du site) ou adresse complète (vidéo Tubes, par exemple)
//   alt      description complète du contenu, lue par les lecteurs d'écran
//   retenir  une phrase « À retenir » affichée sous le média
//   duree    (vidéo, audio) durée affichée, par exemple "2 min 30"

window.MEDIAS_NDRC = [
  {
    id: "prospection-rfm",
    type: "infographie",
    titre: "La méthode RFM en un coup d'œil",
    notions: ["prospection.rfm", "prospection.pareto", "prospection.portefeuille"],
    module: "Prospection",
    bloc: "Bloc 1 · Analyse du portefeuille clients",
    src: "infographies/prospection-rfm.svg",
    alt: "R comme Récence, la date du dernier achat. F comme Fréquence, le nombre d'achats sur une période. M comme Montant, le chiffre d'affaires généré. Cinq profils de clients et l'action associée : actifs à fort potentiel, fidéliser et vendre plus ; à développer, diversifier les achats ; dormants, campagne de réactivation ; à risque de départ, action corrective urgente ; non rentables, rationaliser ou orienter vers le self-service. Loi de Pareto : 20 % des clients génèrent souvent 80 % du chiffre d'affaires.",
    retenir: "On ne traite pas tous les clients de la même façon : le profil RFM dicte l'action commerciale."
  },
  {
    id: "prospection-entonnoir-kpi",
    type: "infographie",
    titre: "L'entonnoir de prospection et ses 4 indicateurs",
    notions: ["prospection.kpi", "prospection.pilotage", "prospection.crm"],
    module: "Prospection",
    bloc: "Bloc 1 · Planifier et piloter la prospection",
    src: "infographies/prospection-entonnoir-kpi.svg",
    alt: "Exemple chiffré, avec un seul appel par prospect : 200 prospects contactés, 30 rendez-vous obtenus, 8 clients signés. Taux de prise de rendez-vous : 30 divisé par 200 fois 100, soit 15 %. Taux de transformation : 8 divisé par 200 fois 100, soit 4 %. Coût d'acquisition client : 2 400 euros de budget divisés par 8 nouveaux clients, soit 300 euros. Délai moyen de conversion : temps entre le premier contact et la signature. Le CRM enregistre chaque étape et calcule ces indicateurs.",
    retenir: "Vérifiez toujours la base : les appels passés pour le taux de RDV, les prospects contactés pour le taux de transformation."
  }
];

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
  },
  {
    id: "marketing-demarche-7-etapes",
    type: "infographie",
    titre: "Le marketing stratégique en 7 étapes",
    notions: ["marketing.demarche", "marketing.strategique-operationnel"],
    module: "Marketing",
    bloc: "Bloc 1 · Marketing stratégique",
    src: "infographies/marketing-demarche-7-etapes.svg",
    alt: "Analyser : 1, diagnostic interne et externe ; 2, matrice SWOT. Choisir : 3, segmentation du marché ; 4, typologies de clients ; 5, choix des cibles ; 6, positionnement. Agir : 7, traduction en actions commerciales : produit, prix, distribution, communication. Le marketing stratégique répond à la question : quels clients servir, avec quelle proposition de valeur ? Il consiste à analyser, choisir, arbitrer. Le marketing opérationnel, c'est le plan de marchéage, ou mix marketing : il répond à la question : comment mettre cette proposition en œuvre ? Il consiste à organiser, agir, contrôler.",
    retenir: "On analyse avant de choisir, et on choisit avant d'agir : chaque étape s'appuie sur la précédente."
  },
  {
    id: "marketing-pestel",
    type: "infographie",
    titre: "L'analyse PESTEL : du thème à la conséquence",
    notions: ["marketing.pestel", "marketing.diagnostic-externe"],
    module: "Marketing",
    bloc: "Bloc 1 · Diagnostic stratégique",
    src: "infographies/marketing-pestel.svg",
    alt: "PESTEL : Politique, Économique, Socioculturel, Technologique, Écologique, Légal. Écrire seulement « Technologie : développement du numérique » est trop vague. Il faut dérouler une chaîne en quatre étapes. Un, évolution observée : les clients comparent les offres en ligne. Deux, effet sur le marché : ils arrivent mieux informés. Trois, conséquence pour l'entreprise : le vendeur doit apporter plus qu'une description. Quatre, réponse envisageable : il prépare des preuves, des comparaisons et un conseil personnalisé.",
    retenir: "Un thème PESTEL ne vaut rien seul : déroulez toujours la chaîne jusqu'à la réponse de l'entreprise."
  },
  {
    id: "marketing-swot",
    type: "infographie",
    titre: "La matrice SWOT : classer, puis croiser",
    notions: ["marketing.swot", "marketing.diagnostic"],
    module: "Marketing",
    bloc: "Bloc 1 · Diagnostic stratégique",
    src: "infographies/marketing-swot.svg",
    alt: "Pour classer une information, deux questions. Décrit-elle l'entreprise, donc l'interne, ou son environnement, donc l'externe ? Son effet sur l'objectif est-il favorable ou défavorable ? Interne et favorable : forces, par exemple des vendeurs qui maîtrisent une solution technique. Interne et défavorable : faiblesses, par exemple un fichier clients plein de coordonnées erronées. Externe et favorable : opportunités, par exemple un nouveau groupe de clients au besoin compatible avec l'offre. Externe et défavorable : menaces, par exemple un concurrent qui propose une solution plus simple. Croisements : forces et opportunités, comment utiliser nos atouts pour saisir la possibilité ; faiblesses et opportunités, que faut-il améliorer pour la saisir ; forces et menaces, quels atouts peuvent nous protéger ; faiblesses et menaces, quels risques traiter en priorité. Piège : une hausse des ventes est un résultat de l'entreprise, pas une opportunité externe.",
    retenir: "Interne ou externe d'abord, favorable ou défavorable ensuite : puis on croise pour en tirer des décisions."
  }
];

// DÉCLENCHEURS D'ERREUR : quel média proposer quand l'étudiant se trompe.
// Clé = endroit de l'erreur ; valeur = notion (voir "notions" ci-dessus).
//   quiz-<thème>      : question fausse du quiz marketing (thème de quiz-marketing-data.js)
//   swot-classement   : erreur dans l'exercice de classement SWOT
//   exercice-<id>     : exercice rédigé corrigé par l'IA avec une note inférieure à 12/20
//   cas-<module>-<n>  : question n fausse (QCM) ou sous la moyenne (ouverte) dans un cas pratique
window.MEDIAS_NDRC_ERREURS = {
  "quiz-demarche": "marketing.demarche",
  "quiz-diagnostic": "marketing.swot",
  "quiz-pestel": "marketing.pestel",
  "quiz-swot": "marketing.swot",
  "swot-classement": "marketing.swot",
  "exercice-o2": "marketing.pestel",
  "cas-p-1": "prospection.kpi",
  "cas-p-3": "prospection.rfm",
  "cas-p-5": "prospection.kpi"
};

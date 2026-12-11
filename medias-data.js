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
  },
  {
    id: "negociation-soncas",
    type: "infographie",
    titre: "La méthode SONCAS : 6 motivations d'achat",
    notions: ["negociation.soncas"],
    module: "Négociation",
    bloc: "Bloc 1 · Compétence 2 · Négocier",
    src: "infographies/negociation-soncas.svg",
    alt: "Six motivations d'achat. Sécurité : le client craint le risque et cherche des garanties ; arguments : SAV, certifications, retours clients. Orgueil : il valorise son statut et son image ; arguments : édition limitée, haut de gamme. Nouveauté : il aime les innovations et les tendances ; arguments : innovation, technologie, avant-garde. Confort : il cherche la praticité et évite l'effort ; arguments : simplicité d'utilisation, gain de temps. Argent : il est sensible au prix et compare les offres ; arguments : retour sur investissement, économies, rapport qualité-prix. Sympathie : il achète par affinité et confiance ; arguments : relation personnalisée, écoute. Un client combine souvent plusieurs motivations : repérez la dominante, puis argumentez avec la méthode CAP.",
    retenir: "Écoutez les mots du client : ils trahissent sa motivation dominante, qui guide votre argumentation."
  },
  {
    id: "negociation-cap",
    type: "infographie",
    titre: "La méthode CAP : Caractéristique, Avantage, Preuve",
    notions: ["negociation.cap"],
    module: "Négociation",
    bloc: "Bloc 1 · Compétence 2 · Négocier",
    src: "infographies/negociation-cap.svg",
    alt: "Trois niveaux de persuasion. Caractéristique : une donnée objective du produit ; exemple, un logiciel pour artisan qui s'installe en 30 minutes et synchronise devis, factures et planning sur smartphone. Avantage : le bénéfice concret pour ce client précis ; exemple, sur chantier, il envoie un devis en 5 minutes depuis sa voiture. Preuve : ce qui rend l'avantage crédible ; exemple, 94 % des clients artisans déclarent 40 % de temps administratif en moins après 3 mois, et le témoignage d'un client. Une caractéristique sans avantage, c'est de la technique ; un argument sans preuve est une promesse. L'avantage se choisit selon la motivation SONCAS du client.",
    retenir: "Un argument complet va jusqu'à la preuve, et son avantage parle à la motivation du client."
  },
  {
    id: "negociation-objections",
    type: "infographie",
    titre: "Traiter une objection en 5 étapes",
    notions: ["negociation.objections"],
    module: "Négociation",
    bloc: "Bloc 1 · Compétence 2 · Négocier",
    src: "infographies/negociation-objections.svg",
    alt: "Une objection est un signal d'intérêt déguisé : ne jamais la contester frontalement. Cinq étapes : écouter sans interrompre ; valider et reformuler ; creuser l'objection, par exemple « Qu'est-ce qui vous paraît trop cher ? Comparé à quoi ? » ; répondre avec un argument CAP adapté à la motivation SONCAS ; vérifier la levée de l'objection. Objections fréquentes. C'est trop cher : recadrer sur la valeur, le retour sur investissement et le coût total, ne concéder qu'avec une contrepartie. J'ai déjà un fournisseur : valoriser sans dénigrer, proposer un test. Je vais réfléchir : identifier le frein réel, créer une légère urgence réelle. Ce n'est pas le bon moment : sonder le calendrier, planifier un rendez-vous de suivi. Une objection révèle un doute, une crainte ou un manque d'information.",
    retenir: "On ne répond jamais tout de suite : on reformule et on creuse avant d'argumenter."
  },
  {
    id: "negociation-prix-closing",
    type: "infographie",
    titre: "Négocier le prix et conclure",
    notions: ["negociation.prix", "negociation.closing"],
    module: "Négociation",
    bloc: "Bloc 1 · Compétence 2 · Négocier",
    src: "infographies/negociation-prix-closing.svg",
    alt: "La marge de manœuvre est l'espace entre le prix initial proposé et le prix plancher, défini en amont avec la direction commerciale. Descendre sous le plancher sans autorisation est une faute professionnelle. Trois règles : jamais de concession sans contrepartie, par exemple un volume, une durée, un paiement comptant ou une référence ; défendre la valeur avant le prix ; raisonner en coût total sur la durée. Cinq techniques de closing : la reformulation positive ; l'alternative ; l'urgence réelle, qui doit être vraie ; la concession finale, un geste symbolique comme la livraison offerte ; la projection.",
    retenir: "Chaque remise s'échange contre un engagement du client, jamais sous le prix plancher."
  },
  {
    id: "marketing-segmentation",
    type: "infographie",
    titre: "Segmenter le marché",
    notions: ["marketing.segmentation", "marketing.typologie"],
    module: "Marketing",
    bloc: "Bloc 1 · Marketing stratégique",
    src: "infographies/marketing-segmentation.svg",
    alt: "Segmenter, c'est regrouper les clients en ensembles aux caractéristiques communes. Critères BtoC : géographiques ; démographiques ; socio-économiques ; psychographiques ; comportementaux, comme la fréquence, l'usage ou la fidélité. Critères BtoB : secteur d'activité ; taille ; localisation ; organisation des achats ; volume et fréquence ; usage recherché ; contraintes comme le délai, la compatibilité ou la maintenance. Il faut combiner les critères : « 18-25 ans » seul ne suffit pas. Un bon segment répond à six questions : identifiable, potentiel estimable, besoins proches à l'intérieur, différent des autres groupes, atteignable par des canaux adaptés, réponse réaliste de l'entreprise. La typologie décrit des profils récurrents ; le persona est un client type construit sur des informations réelles.",
    retenir: "Un segment n'a de valeur que s'il combine plusieurs critères et reste atteignable."
  },
  {
    id: "marketing-ciblage",
    type: "infographie",
    titre: "Le ciblage : choisir les segments à servir",
    notions: ["marketing.ciblage"],
    module: "Marketing",
    bloc: "Bloc 1 · Marketing stratégique",
    src: "infographies/marketing-ciblage.svg",
    alt: "Segmenter, c'est identifier les groupes ; cibler, c'est décider lesquels servir. Sept critères de choix : potentiel, dynamique, rentabilité, accessibilité, concurrence, adéquation avec les moyens, fidélisation. Quatre stratégies : indifférenciée, une réponse commune au marché ; différenciée, une offre adaptée à plusieurs segments, comme Decathlon et ses marques expertes ; concentrée, les ressources sur un segment précis ; individualisée, une réponse construite pour un client ou un compte. En prospection, le potentiel ne suffit pas : on tient compte des chances de réussite et des ressources nécessaires.",
    retenir: "Segmenter, c'est observer ; cibler, c'est choisir, en pesant le potentiel, l'accessibilité et vos moyens."
  },
  {
    id: "marketing-positionnement",
    type: "infographie",
    titre: "Le positionnement : formuler, vérifier, cartographier",
    notions: ["marketing.positionnement"],
    module: "Marketing",
    bloc: "Bloc 1 · Marketing stratégique",
    src: "infographies/marketing-positionnement.svg",
    alt: "Le positionnement est la place que l'entreprise veut donner à son offre dans l'esprit de la cible, par rapport aux concurrents. Formule : « Pour telle cible, notre offre permet tel bénéfice principal, grâce à telle preuve ». Cinq qualités : clair, pertinent, distinctif, crédible, cohérent. Le positionnement voulu, c'est ce que l'entreprise communique ; l'image perçue, c'est ce que les clients retiennent, à mesurer auprès d'eux. La carte perceptuelle place les offres sur deux axes importants pour la cible, comme le prix perçu et la technicité ; un espace vide n'est pas forcément une opportunité. Trois niveaux : enseigne, marque spécialisée, produit.",
    retenir: "Un positionnement se formule en une phrase : cible, bénéfice, preuve. Puis on vérifie ce que les clients en perçoivent."
  },
  {
    id: "negociation-litiges",
    type: "infographie",
    titre: "Traiter un litige client en 6 étapes",
    notions: ["negociation.litiges"],
    module: "Négociation",
    bloc: "Bloc 1 · Relation client durable",
    src: "infographies/negociation-litiges.svg",
    alt: "Bien géré, un litige peut renforcer la confiance du client. Six étapes : écouter avec empathie, sans interrompre ; reconnaître le problème, sans le minimiser ni rejeter la responsabilité ; reformuler pour vérifier la compréhension ; enquêter sur les causes réelles en interne ; proposer une solution avec un engagement de délai clair ; suivre et clôturer, en vérifiant la satisfaction et en traçant le litige dans le CRM. Bonnes pratiques : ne jamais promettre ce que l'on ne peut pas tenir ; tout documenter dans le CRM ; proposer un geste commercial proportionné sans en faire un précédent ; utiliser le litige comme donnée de veille.",
    retenir: "On reconnaît le problème avant de le résoudre, et on ne promet qu'un délai que l'on peut tenir."
  },
  {
    id: "vente-entretien-6-phases",
    type: "infographie",
    titre: "L'entretien de vente en 6 phases",
    notions: ["vente.entretien"],
    module: "Vente",
    bloc: "Bloc 1 · Compétence 2 · Vendre",
    src: "infographies/vente-entretien-6-phases.svg",
    alt: "Un entretien de vente suit six phases ; chacune prépare la suivante. Un, prise de contact et accueil : créer un climat de confiance, avec la règle des 4 fois 20 : les 20 premières secondes, les 20 premiers gestes, les 20 premiers mots, les 20 premiers centimètres. Deux, découverte des besoins : questionner, écouter, reformuler pour trouver le besoin réel et la motivation SONCAS. Trois, argumentation : présenter l'offre avec la méthode CAP. Quatre, traitement des objections : écouter, valider, creuser, répondre, vérifier. Cinq, négociation et closing : finaliser les conditions et conclure. Six, prise de congé et suivi : confirmer les engagements, remercier, planifier le suivi et mettre à jour le CRM. Court-circuiter une phase fragilise toute la vente. C'est la compétence centrale évaluée à l'épreuve E4.",
    retenir: "Pas d'argument avant d'avoir découvert le besoin : chaque phase prépare la suivante."
  },
  {
    id: "vente-decouverte",
    type: "infographie",
    titre: "La découverte des besoins",
    notions: ["vente.decouverte"],
    module: "Vente",
    bloc: "Bloc 1 · Compétence 2 · Vendre",
    src: "infographies/vente-decouverte.svg",
    alt: "La découverte est la phase la plus importante de la vente. Quatre types de questions. Ouverte, pour faire parler : « Quels sont vos usages principaux ? ». Fermée, pour valider une information : « Vous avez bien 3 salariés ? ». Reformulation, pour vérifier la compréhension : « Si je comprends bien, vous cherchez… ? ». Alternative, pour orienter et engager : « Vous préférez X ou Y ? ». L'écoute active : contact visuel et signes d'intérêt ; notes visibles ; ne pas interrompre et laisser les silences ; reformuler régulièrement. Besoin exprimé et besoin réel : le client dit « Je veux un logiciel pas cher » ; le besoin exprimé est d'économiser ; le besoin réel est de simplifier sa gestion et de gagner du temps. La bonne solution n'est pas forcément la moins chère, mais la plus efficace.",
    retenir: "Questionnez pour trouver le besoin réel, pas seulement le besoin exprimé."
  },
  {
    id: "vente-closing",
    type: "infographie",
    titre: "Signaux d'achat et techniques de closing",
    notions: ["vente.closing"],
    module: "Vente",
    bloc: "Bloc 1 · Compétence 2 · Vendre",
    src: "infographies/vente-closing.svg",
    alt: "Le closing intervient au bon moment : après la levée des objections majeures. Trop tôt, il échoue ; trop tard, le client se ravise. Quatre signaux d'achat : le client pose des questions sur la livraison, la garantie ou le paiement ; il imagine déjà l'utilisation ; son ton se détend, il sourit, il se penche en avant ; il répète les avantages qui l'ont convaincu. Cinq techniques : la reformulation positive, résumer les accords et conclure ; l'alternative, un choix entre deux options positives, jamais entre oui et non ; l'urgence réelle, une vraie contrainte de disponibilité ou de prix, jamais inventée ; la concession finale, un geste symbolique conditionné à la décision immédiate ; la projection, faire imaginer le client déjà propriétaire : « Quand vous l'utiliserez, vous verrez que… ».",
    retenir: "On conclut après la levée des objections majeures, quand les signaux d'achat apparaissent."
  },
  {
    id: "vente-suivi-post-vente",
    type: "infographie",
    titre: "Le suivi post-vente, de J+1 à J+90",
    notions: ["vente.suivi", "vente.fidelisation"],
    module: "Vente",
    bloc: "Bloc 1 · Relation client durable",
    src: "infographies/vente-suivi-post-vente.svg",
    alt: "La vente ne s'arrête pas à la signature. Plan de suivi type. J+1 : email de confirmation et coordonnées utiles, pour rassurer et conforter la décision. J+3 : appel de courtoisie, pour vérifier la satisfaction initiale. À la livraison ou l'installation : présentation complète, pour valider la bonne prise en main. J+15 : enquête de satisfaction CSAT, pour mesurer et détecter un problème. J+30 : appel de suivi et proposition complémentaire, pour fidéliser par la vente croisée ou la montée en gamme. J+90 : contact de réactivation et veille sur le compte, pour anticiper le renouvellement. Quatre leviers de fidélisation : programme de fidélité ; personnalisation ; parrainage ; événements clients.",
    retenir: "La fidélisation se prépare dès le lendemain de la vente, avec un suivi planifié."
  },
  {
    id: "vente-indicateurs",
    type: "infographie",
    titre: "Mesurer la relation client : NPS, CSAT, LTV, churn",
    notions: ["vente.indicateurs", "vente.ltv"],
    module: "Vente",
    bloc: "Bloc 1 · Pilotage de la relation client",
    src: "infographies/vente-indicateurs.svg",
    alt: "NPS, Net Promoter Score : on demande au client, sur une échelle de 0 à 10, s'il recommanderait l'entreprise. De 0 à 6, ce sont des détracteurs ; 7 ou 8, des passifs ; 9 ou 10, des promoteurs. NPS égale pourcentage de promoteurs moins pourcentage de détracteurs ; il va de moins 100 à plus 100. Exemple : 50 % de promoteurs et 20 % de détracteurs donnent un NPS de plus 30. CSAT, Customer Satisfaction Score : la satisfaction après une interaction, par exemple 4,2 sur 5 ; rapide et actionnable. LTV, valeur vie client : la valeur totale générée par un client sur toute la relation ; LTV égale panier moyen fois fréquence fois durée. Exemple : 500 euros fois 2 achats par an fois 5 ans égale 5 000 euros ; avec un coût d'acquisition de 150 euros, le ratio LTV sur CAC est d'environ 33. Churn, taux d'attrition : le pourcentage de clients perdus sur une période ; élevé, il signale une faible fidélité.",
    retenir: "Chaque indicateur mesure autre chose : une interaction, la relation, la valeur ou la perte de clients."
  },
  {
    id: "vente-evenement",
    type: "infographie",
    titre: "Organiser un événement commercial",
    notions: ["vente.evenement"],
    module: "Vente",
    bloc: "Bloc 1 · Compétence 3 · Animer",
    src: "infographies/vente-evenement.svg",
    alt: "Salon, journée portes ouvertes ou démonstration : trois temps. Avant, la préparation : fixer des objectifs SMART, comme le nombre de contacts qualifiés, de rendez-vous ou le chiffre d'affaires potentiel ; cibler et inviter les prospects et clients pertinents ; préparer les supports, les démonstrations et les offres exclusives ; briefer l'équipe sur les messages clés et les rôles. Pendant, l'animation : accueillir chaque visiteur avec une découverte rapide ; saisir systématiquement les coordonnées dans le CRM ; créer de l'expérience avec des démonstrations, des témoignages et des animations. Après, l'exploitation : un email de suivi personnalisé sous 48 heures ; des relances planifiées dans le CRM selon l'intérêt détecté ; un bilan quantitatif, avec le coût, les contacts, les rendez-vous, le chiffre d'affaires et le retour sur investissement, et un bilan qualitatif, avec l'image, la notoriété et les retours du terrain.",
    retenir: "Un événement se prépare avec des objectifs SMART et se gagne par les relances sous 48 h."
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
  "cas-p-5": "prospection.kpi",
  "cas-n-1": "negociation.soncas",
  "cas-n-2": "negociation.cap",
  "cas-n-3": "negociation.objections",
  "cas-n-4": "negociation.closing",
  "cas-n-5": "negociation.litiges",
  "cas-m-1": "marketing.segmentation",
  "quiz-segmentation": "marketing.segmentation",
  "quiz-typologie": "marketing.segmentation",
  "quiz-ciblage": "marketing.ciblage",
  "quiz-positionnement": "marketing.positionnement",
  "exercice-o1": "marketing.positionnement",
  "exercice-o3": "marketing.ciblage",
  "cas-v-1": "vente.decouverte",
  "cas-v-2": "negociation.objections",
  "cas-v-3": "vente.suivi",
  "cas-v-4": "vente.indicateurs",
  "cas-v-5": "vente.evenement",
  "cas-v-6": "vente.ltv"
};

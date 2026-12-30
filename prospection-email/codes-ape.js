/* ═══════════════════════════════════════════════════════════════
   CODES APE DE LA PROSPECTION (indépendants de l'outil de stage)
   Codes vérifiés le 30/12/2026 dans l'API Recherche d'entreprises.
   Les codes 2027 (NAF 2025) sont ceux que le répertoire attribue déjà
   aux établissements du Nord portant l'ancien code.
   Toutes ces activités ne sont pas de bonnes cibles : à l'étudiant de juger.
   [ancien code, codes 2027, activité, nom court, mots-clés de recherche]
   ═══════════════════════════════════════════════════════════════ */
window.PROSPECTION_CODES = [
  ["Commerces", "🛍️", [
    ["47.78A", ["47.74G"], "Optique", "magasin d'optique", "opticien lunettes vue basse vision"],
    ["47.73Z", ["47.73Y"], "Pharmacies", "pharmacie", "médicament parapharmacie officine"],
    ["47.74Z", ["47.74H", "77.22Y"], "Matériel médical et orthopédique", "magasin de matériel médical", "audioprothèse audition orthopédie fauteuil"],
    ["47.61Z", ["47.61Y"], "Librairies", "librairie", "livre lecture gros caractères"],
    ["47.62Z", ["47.62Y"], "Journaux et papeterie", "maison de la presse", "presse tabac papeterie magazine"],
    ["47.43Z", ["47.40Y"], "Matériel audio et vidéo", "magasin audio et vidéo", "télévision écran son image"],
    ["47.41Z", ["47.40Y"], "Ordinateurs et logiciels", "magasin d'informatique", "informatique écran numérique"],
    ["47.42Z", ["47.40Y"], "Téléphonie", "boutique de téléphonie", "téléphone mobile smartphone"],
    ["47.54Z", ["47.54Y"], "Électroménager", "magasin d'électroménager", "appareil cuisine"],
    ["46.46Z", ["46.46Y"], "Grossistes en produits médicaux", "entreprise de vente en gros", "gros distributeur pharmaceutique"],
    ["77.29Z", ["77.22Y", "77.39Y"], "Location de matériel aux particuliers", "entreprise de location", "louer location matériel"],
  ]],
  ["Santé", "🩺", [
    ["86.22C", ["86.22Y"], "Médecins spécialistes (dont ophtalmologues)", "cabinet", "ophtalmologue ophtalmologiste oeil yeux vue"],
    ["86.21Z", ["86.21Y"], "Médecins généralistes", "cabinet", "docteur médecine générale"],
    ["86.90E", ["86.95Y", "86.99Y"], "Rééducation et appareillage (dont orthoptistes)", "cabinet", "orthoptiste kinésithérapeute orthophoniste ergothérapeute pédicure"],
    ["86.90D", ["86.94G"], "Infirmiers", "cabinet infirmier", "infirmière soins à domicile"],
    ["86.10Z", ["86.10Y"], "Hôpitaux et cliniques", "établissement", "hôpital clinique hospitalier"],
  ]],
  ["Grand âge et handicap", "🤝", [
    ["87.10A", ["87.10G"], "EHPAD", "établissement", "maison de retraite personnes âgées dépendantes"],
    ["87.30A", ["87.30G"], "Résidences pour personnes âgées", "résidence", "foyer logement autonomie senior retraite"],
    ["88.10A", ["88.10G"], "Aide à domicile", "service", "auxiliaire de vie services personnes âgées"],
    ["88.10B", ["88.10H"], "Accueil d'adultes handicapés", "structure", "handicap accompagnement personnes âgées jour"],
    ["88.10C", ["88.10J"], "Aide par le travail", "structure", "esat handicap emploi adapté"],
    ["87.10B", ["87.10H"], "Hébergement d'enfants handicapés", "établissement", "handicap enfant"],
    ["88.99B", ["88.99H"], "Autre action sociale", "structure", "social association entraide solidarité"],
  ]],
  ["Culture et formation", "📚", [
    ["91.01Z", ["91.11Y", "91.12Y"], "Bibliothèques et archives", "bibliothèque", "médiathèque livre lecture archives"],
    ["91.02Z", ["91.21Y"], "Musées", "musée", "exposition visite culture accessibilité"],
    ["59.14Z", ["59.14Y"], "Cinémas", "cinéma", "film salle projection"],
    ["85.31Z", ["85.31Y"], "Collèges et lycées généraux", "établissement", "école lycée collège enseignement élève"],
    ["85.32Z", ["85.32Y"], "Lycées techniques et professionnels", "lycée", "école enseignement élève professionnel"],
    ["85.42Z", ["85.40Y"], "Enseignement supérieur", "établissement", "université école étudiant"],
    ["85.59A", ["85.59G"], "Formation d'adultes", "organisme de formation", "formation continue stagiaire"],
  ]],
  ["Services et organismes", "🏛️", [
    ["65.12Z", ["65.12Y"], "Assurances et mutuelles", "agence", "mutuelle assurance complémentaire santé"],
    ["64.19Z", ["64.19Y"], "Banques", "agence bancaire", "banque crédit client senior"],
    ["84.30A", ["84.30G"], "Sécurité sociale", "caisse", "assurance maladie caf cpam carsat"],
    ["84.30B", ["84.30H"], "Retraites complémentaires", "caisse de retraite", "retraite retraité senior"],
    ["84.11Z", ["84.11Y"], "Mairies et administrations", "collectivité", "mairie commune ccas administration"],
    ["94.99Z", ["94.99Y"], "Associations", "association", "club loisirs bénévole aînés"],
    ["55.10Z", ["55.10Y"], "Hôtels", "hôtel", "hébergement tourisme accessibilité"],
    ["96.04Z", ["96.23Y"], "Entretien corporel", "établissement", "bien-être spa minceur"],
  ]],
];

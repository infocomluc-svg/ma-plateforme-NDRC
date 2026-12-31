# ma-plateforme-NDRC
PLATEFORME DE FORMATION ET TRAVAUX PRATIQUES BLOC 1 NDRC

## Contenu

1. `index.html` : accueil de la plateforme et cas pratiques des 4 modules, corrigés par l'IA grâce à `cas-ia.js`.
2. `fiche-*.html` : fiches de cours.
3. `simulations/` : 5 simulations de relation client avec un client joué par l'IA, plus un scénario bonus de vente conseil sous pression managériale (avec un responsable joué par l'IA), et un bilan détaillé pour l'étudiant.
4. `relais-ia/` : relais Cloudflare qui protège la clé API (voir `relais-ia/LISEZ-MOI.md`).
5. `releve-resultats/` : relevé des bilans des étudiants dans Google Sheets, avec récapitulatif par e-mail (voir `releve-resultats/LISEZ-MOI.md`).
6. `theme-ndrc.css` : charte graphique commune « Courbe de croissance » (bleu marine, cyan, or, fond clair).
7. `cours-marketing-strategique.html` : cours détaillé du chapitre I bis (diagnostic, PESTEL, SWOT, segmentation, typologie, ciblage, positionnement, traduction commerciale).
8. `quiz-marketing-strategique.html` : questionnaires du chapitre I bis (QCM par thème, examen blanc, classement SWOT, exercices rédigés corrigés par l'IA). Les questions sont dans `quiz-marketing-data.js` (la première option de chaque question est la bonne réponse) ; le moteur est `quiz-marketing.js`.
9. `fiche-base.css` : mise en page commune des nouvelles pages de cours.
10. `recherche-stage.html` : outil autonome de recherche de stage par code APE (API Recherche d'entreprises de l'État), avec liste de prospection, statuts, téléphone et export Excel ou CSV.
11. `medias-data.js` et `medias.js` : catalogue et affichage des médias ciblés (infographies, vidéos Tubes, capsules audio). Un média s'affiche dans toute page qui contient `<div data-medias="notion"></div>` et charge ces deux scripts.
12. `infographies/` : infographies SVG (fiche Prospection : méthode RFM, entonnoir de prospection et indicateurs ; fiche Marketing et cours de marketing stratégique : démarche en 7 étapes, PESTEL, SWOT, segmentation, ciblage, positionnement ; fiche Négociation : SONCAS, CAP, traitement des objections, prix et closing, litiges ; fiche Vente : entretien en 6 phases, découverte, closing, suivi post-vente, indicateurs, événement commercial).
13. Infographies après une erreur : `MEDIAS_NDRC_ERREURS` (dans `medias-data.js`) indique quelle infographie proposer quand l'étudiant se trompe dans le quiz marketing, le classement SWOT, les exercices rédigés ou les quatre cas pratiques (Prospection, Négociation, Vente, Marketing).
14. `prospection-email.html` : module de prospection par email (entreprise fictive Grandilis) : recherche de prospects réels, sélection, rédaction libre à partir de 5 points essentiels, propres à chaque moment (premier contact, relance, offre), avec un tuteur IA (3 avis par email, aucune phrase fournie), publipostage, envoi de test avec pièce jointe, puis échange écrit avec le prospect joué par l'IA et bilan sur 20. L'envoi de test passe par le script Google ; si celui-ci ne répond pas, la page bascule en simulation. Les entreprises qui s'opposent à la prospection commerciale (champ `opposition_diffusion_commerciale` de l'API, ou diffusion partielle) sont signalées et ne peuvent pas être sélectionnées.
15. `prospection-email/` : situations et réglages (`situations.js`), tuteur de rédaction (`tuteur.js`), tableur d'envoi (`tableur-envoi.xlsx`), échange avec le prospect (`echange.js`, même relais IA que les simulations), pièces jointes PDF, script Google `Code.gs` et guide `LISEZ-MOI.md`.
16. `outils-ndrc.css` : habillage commun des outils de recherche de stage (or) et de prospection par email (cyan), chargé après `theme-ndrc.css`.
17. `acces-ia.js` : demande le code d'accès dès l'ouverture des simulations et de la prospection (attribut `data-porte`), et ailleurs quand le relais le réclame. Le code est vérifié par le relais (secret Cloudflare `CODE_ACCES`), jamais écrit ici.
18. `simulations/voix.js` : lecture à voix haute des messages des personnages, avec la synthèse vocale du navigateur (gratuite, sans token).
19. `prospection-email/codes-ape.js` : codes APE propres à la prospection (anciens et 2027), avec recherche par mot ou par famille. Indépendant de l'outil de stage.
20. Codes APE de `recherche-stage.html` : anciens et NAF 2025. La page interroge le répertoire à l'ouverture et bascule seule quand il accepte les nouveaux codes.
21. `prospection-email/grandilis.js` : prix, marges, seuils et hypothèses de vente de l'entreprise fictive (seul fichier à modifier ; refaire ensuite les PDF). `prospection-email/performance.js` : classement des 7 cibles, tableau de performance, réunion des résultats de la classe.

# Prospection par email : guide d'installation

## 1. Principe

1.1. La page `prospection-email.html` permet de trouver des prospects réels, de rédiger un email et de l'envoyer **en test**.
1.2. Sans installation, la page fonctionne en **simulation** : aucun email ne part.
1.3. Pour un vrai envoi avec pièce jointe, il faut un petit script Google. Il envoie **toujours à la même adresse** : la boîte de la classe. La page ne peut pas choisir un autre destinataire.
1.4. L'entreprise Grandilis, ses produits, ses prix et ses coordonnées sont fictifs.

## 2. Installation (une seule fois, environ 15 minutes)

**Conseil :** utiliser le compte Google de la boîte de classe, pas un compte personnel. C'est ce compte qui enverra les emails.

### 2.1. Créer le tableur
1. Télécharger `tableur-envoi.xlsx`, puis le déposer dans Google Drive.
2. L'ouvrir avec Google Sheets, puis menu **Fichier** → **Enregistrer au format Google Sheets**. Continuer avec cette copie.
3. Onglet **Reglages** : écrire l'**adresse de test** et le **code de la classe** (8 caractères au moins).

### 2.2. Coller le programme
1. Menu **Extensions** → **Apps Script**.
2. Tout effacer, coller le contenu de `Code.gs`, puis **Enregistrer**.

### 2.3. Autoriser et tester
1. En haut de l'éditeur, choisir la fonction **testerEnvoi**, puis **Exécuter**.
2. Accepter les autorisations. Si Google affiche « Google n'a pas validé cette application » : **Paramètres avancés**, puis **Accéder à … (non sécurisé)**. C'est normal pour un programme personnel.
3. Vérifier que la boîte de classe a reçu un email avec une pièce jointe.

### 2.4. Publier le programme
1. **Déployer** → **Nouveau déploiement** → type **Application Web**.
2. **Exécuter en tant que** : *Moi*. **Qui a accès** : *Tout le monde*.
3. **Déployer**, puis copier l'**URL de l'application Web**.

### 2.5. Brancher la plateforme
Dans `situations.js`, coller l'URL entre les guillemets de `window.PROSPECTION_ENVOI_URL = "";`.
Cette URL n'est pas un secret. Le code de la classe, lui, ne doit jamais être écrit dans le dépôt.

## 3. Utilisation courante

3.1. **Aucun email n'est prérédigé.** Les situations, les 5 points essentiels, la signature et les mentions légales se règlent dans `situations.js`. Le tuteur IA et le nombre d'avis (`AVIS_MAX`) se règlent dans `tuteur.js`.
3.2. **Changer une pièce jointe** : onglet **Pieces jointes**, mettre l'adresse web d'un autre PDF. Ce PDF doit être accessible publiquement : ne pas y mettre de document confidentiel.
3.3. **Suivre les envois** : onglet **Journal**.
3.4. **Bloquer les envois** : effacer le code de la classe dans l'onglet **Reglages**.

## 4. Limites

4.1. Google limite un compte Gmail gratuit à 100 destinataires par jour. Le plafond est réglé à 80, et chaque clic envoie 2 emails au maximum. Les suivants sont simulés.
4.2. Si le code de la classe circule en dehors de la classe, le changer dans l'onglet **Reglages**.

## 5. Données personnelles

5.1. Les prospects sélectionnés restent dans le navigateur de l'étudiant. Le journal garde le prénom et l'initiale de l'étudiant, et le nom de l'établissement visé.
5.2. Le contenu des emails de test, avec le nom du contact, arrive dans la boîte de classe : la vider en fin d'année, ainsi que le journal.

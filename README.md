# YaYa 2.3

Assistante IA open source (licence MIT), pensée pour le téléphone et le PC.
YaYa se branche sur plusieurs fournisseurs d'IA gratuits et **bascule automatiquement** de l'un à l'autre
quand un quota est épuisé ou qu'un service est saturé.

## Fonctions

- **Conversations multiples** : liste, recherche, titres automatiques, renommer, supprimer.
- **Import ChatGPT et Claude** : depuis le .zip d'export (ou son `conversations.json`), dans Réglages.
- **Mémoire** : écris « Retiens que… » ou remplis la section Mémoire ; YaYa s'en sert dans chaque conversation.
- **Images et fichiers** : photos (envoyées aux modèles qui voient les images, Gemini en priorité), PDF, textes, code.
- **Voix** : dictée 🎤 (selon le navigateur) et lecture des réponses 🔊.
- **Deux modes** : ⚡ Rapide ou 🧠 Puissant, ou un fournisseur précis ; boutons Stop, Régénérer, Copier.
- **Synchro PC ↔ téléphone** par conversation via ton relais Cloudflare, et **sauvegarde** dans un fichier.
- **Installable** comme une appli (icône et manifeste).
- **Recherche web 🌐** (Tavily, via ton relais) avec sources citées.
- **Fichiers** : PDF, Word (.docx), Excel (.xlsx/.xlsm) avec lecture du **code des macros VBA**, texte et code.
- **📚 Base de connaissances** : tes documents sont gardés et découpés (les macros procédure par procédure) ; à chaque question, YaYa retrouve localement les passages utiles et n'envoie que ceux-là.
- **📖 Lecture complète** : pour les très gros fichiers (plus de 20 000 lignes), YaYa lit tout, morceau par morceau, puis fait la synthèse. Les fichiers sont aussi raccourcis automatiquement selon la capacité de chaque IA.

## Sécurité et confidentialité

- **Deux zones séparées** : ta mémoire n'est envoyée qu'aux fournisseurs « de confiance » (par défaut Cloudflare Workers AI et Groq). Les autres reçoivent ta question sans ta mémoire. La recherche web ne reçoit que la question, filtrée.
- **Filtre anti-fuite** : clés API, mots de passe, cartes et IBAN sont masqués pour tous les fournisseurs et jamais enregistrés en mémoire ; e-mails et téléphones sont masqués pour les fournisseurs qui ne sont pas de confiance.
- **Mode 🔒 Privé** : n'utilise que les fournisseurs de confiance.
- **Synchro chiffrée** (AES-256-GCM, clé dérivée sur l'appareil, données compressées) : Cloudflare ne stocke que des données illisibles. Avec une phrase secrète, même le détenteur du code ne peut pas les lire.
- **Relais blindé** : code obligatoire partout, limite de 60 requêtes par minute, freinage des essais de code, tailles maximales, liste blanche des fournisseurs. La clé Tavily reste dans le relais (secret `TAVILY_KEY`).
- **Aucun code tiers** pour l'affichage et l'import : mise en forme et lecture des .zip faites maison (seul pdf.js est chargé à la demande pour les PDF).
- **Politique de sécurité du contenu** : la page ne peut envoyer des données qu'aux fournisseurs listés et à ton relais. Si l'adresse de ton relais change, modifie la balise `Content-Security-Policy` en haut de `index.html`.
- **Anti-injection** : le contenu des fichiers et des pages web est traité comme une donnée, jamais comme un ordre ; les liens autres que http(s) sont écartés.

Aucune appli ne peut garantir une sécurité totale : ne confie jamais de mots de passe, de codes bancaires ou de pièces d'identité à une IA.

👉 **Utiliser YaYa :** https://sabil5.github.io/yaya/

## Fournisseurs

| Fournisseur | État | Où obtenir la clé |
|---|---|---|
| Google Gemini | ✅ Gratuit, sans carte | https://aistudio.google.com/apikey |
| Groq | ✅ Gratuit, sans carte | https://console.groq.com/keys |
| OpenRouter (modèles `:free`) | ✅ Gratuit (~50 requêtes/jour) | https://openrouter.ai/keys |
| Cohere | ✅ Clé d'essai gratuite (usage non commercial) | https://dashboard.cohere.com/api-keys |
| Cloudflare Workers AI | ✅ Sans clé, via ton relais (10 000 neurones/jour) | liaison `AI` dans Cloudflare |
| NVIDIA NIM | ✅ Gratuit, via ton relais | https://build.nvidia.com |
| Z.ai (GLM Flash) | ✅ Gratuit, souvent saturé, via ton relais | https://z.ai |
| GitHub Models | 🚫 Ne répond pas correctement, même via le relais | — |
| SambaNova | 💳 Moyen de paiement requis | — |
| Pollinations | 💳 Fonctionne avec des crédits | — |
| Mistral | 💳 Paiement à l'usage requis pour l'API | — |
| Cerebras | 💳 Carte bancaire requise (5 $ offerts) | — |
| Hugging Face | 💳 Crédits prépayés ou abonnement PRO | — |

*État constaté le 4 décembre 2026 : les offres gratuites changent souvent.*

## Installer YaYa

- **iPhone :** ouvre le lien dans Safari → Partager → Sur l'écran d'accueil.
- **Android :** ouvre le lien dans Chrome → menu ⋮ → Ajouter à l'écran d'accueil.
- **PC :** ouvre le lien dans Chrome ou Edge → menu → Installer / Créer un raccourci.

Ensuite : bouton **Clés**, colle tes clés, puis **Tester**.

## Relais Cloudflare (facultatif)

Le fichier `worker.js` est un petit relais gratuit à déployer sur ton propre compte Cloudflare (Workers). Il sert à deux choses :

- **Débloquer GitHub Models, SambaNova et NVIDIA**, qui refusent les appels venant directement d'un navigateur. Tes clés passent par le relais sans y être stockées.
- **Synchroniser PC et téléphone** : conversations, instruction système, modèles et, si tu le choisis, tes clés. Les données sont stockées dans ton propre espace Workers KV, protégé par ton code de synchro.

Réglages Cloudflare : une liaison KV nommée `SYNC`, une liaison Workers AI nommée `AI`, un secret `SYNC_TOKEN` (ton code de synchro) et un secret `TAVILY_KEY` (recherche web). Dans `worker.js`, `ALLOWED_ORIGINS` doit contenir l'adresse de ta page YaYa.

## Bon à savoir

- **Tes clés restent chez toi.** Elles sont stockées dans le navigateur et envoyées directement au fournisseur, ou via ton propre relais Cloudflare pour les fournisseurs bloqués. Ne publie jamais une clé dans ce dépôt.
- **Les conversations** restent sur chaque appareil, sauf si tu actives la synchro avec ton relais Cloudflare.
- **Noms de modèles :** ils changent souvent. Le bouton **Modèles** liste ceux qui sont disponibles avec ta clé.

## 🎓 Entraîner YaYa (gratuit)

L'entraînement apprend à YaYa **ton style et ta façon de travailler**. Il ne remplace pas la 📚 Base de connaissances : pour que YaYa connaisse le contenu de tes fichiers, c'est la Base qu'il faut utiliser.

1. **Exporter tes exemples** : dans YaYa, ⚙ → *Importer et sauvegarder* → **🎓 Exporter pour l'entraînement**. Tu obtiens `yaya-entrainement.jsonl`. Les mots de passe, clés, IBAN, e-mails et téléphones y sont masqués, mais relis-le avant de l'envoyer. Il faut au moins 200 échanges pour un bon résultat.
2. **Kaggle** : crée un compte gratuit sur kaggle.com et vérifie ton numéro de téléphone (c'est obligatoire pour avoir le GPU). Tu as 30 heures de GPU par semaine.
3. *Create* → *New Notebook* → *File* → *Import Notebook* : choisis `yaya-entrainement.ipynb`.
4. À droite : *Accelerator* **GPU T4 x2**, *Internet* **On**. Puis *+ Add Input* → *Upload*, ajoute ton `.jsonl` et nomme le jeu de données `yaya`. Garde ce jeu de données **privé**.
5. **Run All** (20 à 60 minutes). À la fin, télécharge `yaya-v1.zip` depuis *Output* et décompresse-le sur ton PC.
6. **Envoyer sur Cloudflare** : installe Node.js (nodejs.org, version LTS). Ensuite, dans PowerShell :
   ```
   npx wrangler login
   npx wrangler ai finetune create @cf/mistral/mistral-7b-instruct-v0.2-lora yaya-v1 C:\Users\TON_NOM\Downloads\yaya-v1
   npx wrangler ai finetune list
   ```
7. **Relais** : recolle le nouveau `worker.js` (version 2.1) dans ton Worker Cloudflare et clique sur *Deploy*.
8. **Dans YaYa** : ⚙ → carte **YaYa entraînée (ton modèle)** → coche *Utiliser*, écris `yaya-v1`, puis *Tester*. Choisis-la ensuite dans le menu en haut.

Si Cloudflare refuse le nom de modèle, essaie `@cf/mistralai/mistral-7b-instruct-v0.2-lora` (la documentation de Cloudflare utilise les deux noms). Le LoRA sur Workers AI est encore en version bêta.

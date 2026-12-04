# YaYa 2.0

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

Réglages Cloudflare : une liaison KV nommée `SYNC` et un secret nommé `SYNC_TOKEN` (ton code de synchro). Dans `worker.js`, `ALLOWED_ORIGINS` doit contenir l'adresse de ta page YaYa.

## Bon à savoir

- **Tes clés restent chez toi.** Elles sont stockées dans le navigateur et envoyées directement au fournisseur, ou via ton propre relais Cloudflare pour les fournisseurs bloqués. Ne publie jamais une clé dans ce dépôt.
- **Les conversations** restent sur chaque appareil, sauf si tu actives la synchro avec ton relais Cloudflare.
- **Noms de modèles :** ils changent souvent. Le bouton **Modèles** liste ceux qui sont disponibles avec ta clé.

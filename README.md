# YaYa

Assistant IA open source (licence MIT) dans un seul fichier `index.html`, pensé pour le téléphone et le PC.
YaYa se branche sur plusieurs fournisseurs d'IA et **bascule automatiquement** de l'un à l'autre
quand un quota gratuit est épuisé ou qu'un service est saturé.

👉 **Utiliser YaYa :** https://sabil5.github.io/yaya/

## Fournisseurs

| Fournisseur | État | Où obtenir la clé |
|---|---|---|
| Google Gemini | ✅ Gratuit, sans carte | https://aistudio.google.com/apikey |
| Groq | ✅ Gratuit, sans carte | https://console.groq.com/keys |
| OpenRouter (modèles `:free`) | ✅ Gratuit (~50 requêtes/jour) | https://openrouter.ai/keys |
| Cohere | ✅ Clé d'essai gratuite (usage non commercial) | https://dashboard.cohere.com/api-keys |
| GitHub Models | 🚫 Bloque les appels depuis un navigateur | https://github.com/settings/personal-access-tokens |
| SambaNova | 🚫 Bloque les appels depuis un navigateur | https://cloud.sambanova.ai/apis |
| NVIDIA NIM | 🚫 Bloque les appels depuis un navigateur | https://build.nvidia.com |
| Mistral | 💳 Paiement à l'usage requis pour l'API | https://console.mistral.ai/api-keys |
| Cerebras | 💳 Carte bancaire requise (5 $ offerts) | https://cloud.cerebras.ai |
| Hugging Face | 💳 Crédits prépayés ou abonnement PRO | https://huggingface.co/settings/tokens |

*État constaté en décembre 2026 : les offres gratuites changent souvent.*

## Installer YaYa

- **iPhone :** ouvre le lien dans Safari → Partager → Sur l'écran d'accueil.
- **Android :** ouvre le lien dans Chrome → menu ⋮ → Ajouter à l'écran d'accueil.
- **PC :** ouvre le lien dans Chrome ou Edge → menu → Installer / Créer un raccourci.

Ensuite : bouton **Clés**, colle tes clés, puis **Tester**.

## Bon à savoir

- **Tes clés ne quittent jamais ton appareil.** Elles sont stockées dans le navigateur et envoyées directement au fournisseur, sans serveur intermédiaire. Elles sont à coller une fois sur chaque appareil. Ne publie jamais une clé dans ce dépôt.
- **Les conversations** restent aussi sur chaque appareil : elles ne sont pas synchronisées entre le PC et le téléphone.
- **Noms de modèles :** ils changent souvent. Le bouton **Modèles** liste ceux qui sont disponibles avec ta clé.

# YaYa

Assistant IA open source (licence MIT) dans un seul fichier `index.html`, pensé pour le téléphone.
Il se branche sur **10 fournisseurs qui offrent une clé API gratuite** et peut basculer automatiquement
de l'un à l'autre quand un quota gratuit est épuisé.

| # | Fournisseur | Où obtenir la clé gratuite |
|---|---|---|
| 1 | Google Gemini | https://aistudio.google.com/apikey |
| 2 | Groq | https://console.groq.com/keys |
| 3 | OpenRouter (modèles `:free`) | https://openrouter.ai/keys |
| 4 | Mistral (France) | https://console.mistral.ai/api-keys |
| 5 | Cerebras | https://cloud.cerebras.ai |
| 6 | GitHub Models | https://github.com/settings/tokens (droit `models:read`) |
| 7 | Hugging Face | https://huggingface.co/settings/tokens |
| 8 | Cohere | https://dashboard.cohere.com/api-keys |
| 9 | SambaNova | https://cloud.sambanova.ai/apis |
| 10 | NVIDIA NIM | https://build.nvidia.com |

## Mettre l'appli sur ton téléphone (gratuit, 5 minutes)

1. Crée un compte sur https://github.com (depuis le navigateur du téléphone, ça marche).
2. Nouveau dépôt public nommé `yaya` → **Add file → Upload files** → envoie `index.html` (et ce README).
3. **Settings → Pages** → Source : *Deploy from a branch*, branche `main`, dossier `/ (root)` → **Save**.
4. Après une minute, ton IA est en ligne sur `https://TON-PSEUDO.github.io/yaya/`.
5. Ouvre ce lien sur le téléphone → menu du navigateur → **Ajouter à l'écran d'accueil**. Elle s'ouvre alors comme une appli.

Ensuite : bouton **Clés**, colle tes clés, appuie sur **Tester** pour chacune.

## Bon à savoir

- **Tes clés ne quittent jamais ton téléphone** : elles sont stockées dans le navigateur et envoyées directement au fournisseur. Pas de serveur intermédiaire. Ne publie jamais une clé dans le dépôt.
- **Bascule auto** : si un fournisseur répond par une erreur (quota, panne), le suivant prend le relais.
- **Noms de modèles** : ils changent souvent. Le bouton **Modèles** liste ceux disponibles avec ta clé ; il suffit de modifier le champ.
- **CORS** : certains fournisseurs (souvent NVIDIA) refusent les appels directs depuis un navigateur. L'appli l'indique et passe au suivant.
- Les offres gratuites ont des limites (requêtes par minute/jour) et peuvent évoluer.

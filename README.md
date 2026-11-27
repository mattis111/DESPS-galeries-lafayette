# DESPS Galeries Lafayette — partie GitHub (l'application)

Ce dossier contient **uniquement l'application**. Les données (comptes, tickets, photos) sont dans Supabase : voir le dossier `2-supabase`.

| Fichier | Rôle |
|---|---|
| `index.html` | L'application (écrans, tickets, photos, historique, filtres) |
| `config.js` | L'adresse et la clé de votre projet Supabase |
| `README.md` | Ce guide |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon-32.png` | Logo DESPS Galeries Lafayette (icône du téléphone et de l'onglet) |
| `manifest.json` | Nom et icône de l'application installée sur téléphone |

## 1. Renseigner config.js (avant l'envoi)

Ouvrez `config.js` avec le Bloc-notes et collez les deux valeurs trouvées dans
Supabase → **Project Settings → API** :

```js
window.APP_CONFIG = {
  SUPABASE_URL: 'https://abcdefghijkl.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOi...'
};
```

Utilisez la clé **anon public**, jamais la clé `service_role`.
Laissé vide, `config.js` fait tourner l'application en **mode démonstration**.

## 2. Créer le dépôt

1. Sur **github.com** : bouton **New** (nouveau dépôt).
2. Nom : `tickets-proprete` — visibilité **Public** (obligatoire pour GitHub Pages gratuit ; sans compte, personne ne voit vos données).
3. Cliquez **Create repository**.

## 3. Envoyer les fichiers (Upload files)

1. Dans le dépôt, cliquez **uploading an existing file** (ou **Add file → Upload files**).
2. Glissez-déposez tous les fichiers du dossier (index.html, config.js, README.md, manifest.json et les 4 images .png).
3. En bas, cliquez **Commit changes**.

## 4. Mettre le site en ligne

1. **Settings → Pages**.
2. **Source : Deploy from a branch** — Branch : **main**, dossier **/ (root)** → **Save**.
3. Après 1 à 2 minutes, l'adresse s'affiche en haut de la page :
   `https://VOTRE-COMPTE.github.io/tickets-proprete/`
4. Reportez cette adresse dans Supabase → **Authentication → URL Configuration → Site URL**.

## Mettre à jour l'application plus tard

**Add file → Upload files**, déposez le nouveau `index.html` (il remplace l'ancien) → **Commit changes**. Le site se met à jour en 1 à 2 minutes.

## Sur téléphone

Ouvrez l'adresse dans Safari ou Chrome → **Partager → Sur l'écran d'accueil** : l'application s'ouvre comme une appli.

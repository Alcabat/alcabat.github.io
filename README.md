# alcabat.github.io

Page de liens d’Alcabat, servie par GitHub Pages sur [https://alcabat.github.io](https://alcabat.github.io).

Le site est statique : les pages HTML, `styles.css`, et les boutons dans `links.js`. Pas de build.

## Modifier un lien

Ouvre **`links.js`**. C’est le seul fichier à toucher.

Une ligne = un bouton :

```javascript
{ title: "Mes lives", hint: "Twitch", url: "https://www.twitch.tv/alcabat", icon: "twitch" },
```

- `title` : le texte du bouton
- `hint` : la petite ligne en dessous. Tu peux l’enlever.
- `url` : l’adresse
- `icon` : `twitch`, `youtube`, `tiktok`, `x`, `bluesky`, `redbubble`, `amazon` ou `matos`

Pour en ajouter un, copie une ligne entière, avec la virgule à la fin, et colle-la dans le bon bloc.

La page d’accueil a trois blocs :

- `Vidéo` — lives, chaîne, rediffs, extraits
- `Réseaux` — X, Bluesky
- `Boutique` — Redbubble et le bouton vers le matos

Exemple, un lien en plus dans Réseaux :

```javascript
{
  title: "Réseaux",
  links: [
    { title: "X", url: "https://x.com/AlcabatCC", icon: "x" },
    { title: "Bluesky", url: "https://bsky.app/profile/alcabat.bsky.social", icon: "bluesky" },
    { title: "Mon nouveau lien", url: "https://exemple.com", icon: "twitch" },
  ],
},
```

La page [Le matos](https://alcabat.github.io/matos/) est la liste `matos`, en bas du même fichier. Même format, icône `amazon`.

Garde les guillemets. Une virgule en trop sur la dernière ligne ne casse rien. S’il manque une virgule entre deux lignes, la page n’affiche plus les boutons.

Le bouton « Me soutenir » est le widget Ko-fi, en bas de `index.html` et de `matos/index.html`. Le texte se change dans `kofiWidgetOverlay.draw`.

## Avatar

Remplace `assets/avatar.png`. La page d’accueil l’appelle `assets/avatar.png`, la page matos `../assets/avatar.png`.

## Publier

GitHub Pages publie la branche `main`, à la racine du dépôt. Un merge sur `main` met la page à jour.

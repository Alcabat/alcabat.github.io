# alcabat.github.io

Page de liens d’Alcabat, servie par GitHub Pages sur [https://alcabat.github.io](https://alcabat.github.io).

Le site est statique : `index.html`, `styles.css` et l’avatar dans `assets/`. Pas de build.

## Modifier un lien

Ouvre `index.html`. Chaque bouton est un `<a class="btn">` dans la balise `<nav>`.

- `href` : l’adresse du lien
- `.btn-title` : le texte principal
- `.btn-hint` : la petite ligne en dessous (optionnelle, tu peux l’enlever)

Exemple :

```html
<a class="btn" href="https://www.twitch.tv/alcabat">
  <span class="btn-icon twitch" aria-hidden="true">
    <!-- SVG de l’icône -->
  </span>
  <span class="btn-copy">
    <span class="btn-title">Twitch</span>
    <span class="btn-hint">Live</span>
  </span>
  <span class="btn-arrow" aria-hidden="true"></span>
</a>
```

Pour ajouter un bouton, copie un bloc existant, puis change l’adresse, le texte et la classe de couleur de l’icône (`twitch`, `youtube`, `tiktok`, `x`, `bluesky`, `gumroad`, `kick`). Les couleurs sont dans `styles.css`.

L’ordre actuel : Twitch, YouTube, puis le reste. Kick est en dernier.

## Avatar

Remplace `assets/avatar.png`. Garde le même nom de fichier, ou mets à jour le `src` de l’image et les balises `og:image` / `twitter:image` dans `index.html`.

## Publier

GitHub Pages publie la branche `main`, à la racine du dépôt. Un merge sur `main` met la page à jour.

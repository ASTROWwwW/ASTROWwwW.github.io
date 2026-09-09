# astrowwww.github.io

Portfolio d'Astrow — développeur FiveM. Site statique, sans dépendance, publié
sur GitHub Pages à chaque push sur `main`.

## Comment ça marche

Tout le contenu vit dans un seul fichier, `content/site.js`. Le script
`build.js` en tire les pages HTML à la racine du dépôt.

```bash
node build.js
```

Onze pages sont produites : l'accueil, l'index des travaux, à propos, contact,
et une page par projet (`projet-<slug>.html`).

Les fichiers `.html` de la racine sont **générés**. Les modifier à la main
fonctionne, mais la prochaine génération les écrase : le contenu se modifie
dans `content/site.js`, la mise en forme dans `style.css`, la structure dans
`build.js`.

## Prévisualiser

```bash
node serve.js
```

Puis http://localhost:4321. Ouvrir les fichiers en `file://` ne fonctionne pas :
la politique de sécurité déclarée dans les pages bloque le CSS dans ce mode.

## Ajouter un projet

Dans `content/site.js`, ajouter une entrée au tableau `projects` :

| champ | rôle |
| --- | --- |
| `slug` | nom du fichier produit (`projet-<slug>.html`) |
| `name`, `kind`, `tag`, `status`, `role`, `stack` | l'encadré d'informations |
| `summary` | la phrase affichée sur les cartes et dans l'index |
| `lead` | le paragraphe d'introduction de la page |
| `sections` | `{ title, body: [...], list: [...] }` — le corps de l'étude de cas |
| `featured` | `true` pour une grande carte avec visuel, sinon une ligne d'index |
| `cover`, `coverAlt` | l'image d'en-tête (facultative) |
| `gallery` | `{ src, caption }` — la couverture n'est jamais répétée |

Puis `node build.js`.

## Images

Les captures vivent dans `public/work/`. Elles sont prises en 1600 × 900,
recadrées sur l'interface et exportées en JPEG à 1440 px de large. `build.js`
lit les dimensions réelles de chaque fichier pour réserver la place et éviter
les sauts de mise en page au chargement.

## Publication

`.github/workflows/deploy.yml` copie les pages, `style.css`, `noscript.css`,
`main.js`, `fonts/` et `public/`, puis publie. La génération n'est pas relancée
côté CI : c'est le HTML commité qui est mis en ligne.

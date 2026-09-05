# Portfolio Astrow

Site statique : developpeur FiveM, createur d'Agent Store, contributeur du framework ESX.

## Structure

| Fichier | Role |
| --- | --- |
| `index.html` | Accueil |
| `projets.html` | Les six projets |
| `a-propos.html` | Parcours et competences |
| `contact.html` | Canaux de contact |
| `style.css` | Direction artistique complete |
| `noscript.css` | Repli sans JavaScript |
| `main.js` | Animations, panneau projet |
| `fonts/` | Figtree auto-heberge |

## Developpement

Aucune dependance, aucune etape de build. Ouvrir `index.html`, ou servir le dossier :

```
npx serve .
```

## Deploiement

Automatique sur GitHub Pages a chaque push sur `main`.

## Reglage

Le flou d'interface est desactive par defaut car il coute cher a l'affichage.
Pour le retablir, dans `:root` de `style.css` :

```css
--ui-blur: blur(14px);
```

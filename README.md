# mjks.me — portail des apps

Page d'accueil du domaine **mjks.me** : la liste des apps de m-jks, avec un accès direct à chacune. Elle suit la charte commune de l'écosystème (dépôt privé `m-jks/ecosystem`, `charte/CHARTE-COMMUNE.md`).

Site statique (HTML, CSS, un peu de JavaScript), sans outil de construction : ce qui est dans le dépôt est ce qui est en ligne. Hébergement : **GitHub Pages**, adresse `mjks.me` (fichier `CNAME`).

## Ajouter ou modifier une app

Tout se passe dans **`apps.js`** : copier un bloc, le remplir, enregistrer, pousser. La page se met à jour en une minute environ.

- `statut: "en-ligne"` avec une `adresse` → carte cliquable dans « Mes apps ».
- `statut: "en-preparation"` → carte non cliquable dans « En préparation ».
- Logo : déposer le `icon.svg` de l'app dans `assets/logos/` (tuile ambre de la charte). Sans logo, une tuile provisoire avec l'initiale s'affiche.

## Version affichée sur les cartes

Pour chaque app en ligne, la page lit `GET <adresse>/api/health` (`{ ok, version, commit }`, socle commun) et affiche `vX.Y.Z` à côté du nom. L'app doit répondre sur cette route avec l'en-tête `Access-Control-Allow-Origin: https://mjks.me` ; sans lui, le navigateur bloque la lecture et la carte s'affiche simplement sans version.

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Structure de la page |
| `apps.js` | Liste des apps (le seul fichier à modifier au quotidien) |
| `main.js` | Affichage des cartes, bouton de thème |
| `styles.css` | Couleurs, formes et mise en page de la charte |
| `assets/fonts/` | Plus Jakarta Sans et JetBrains Mono, hébergées avec le site (latin, latin-ext) |
| `assets/logos/` | Logo du portail (`portail.svg`, proposition) et logos des apps |
| `assets/icons/` | PNG pour l'écran d'accueil du téléphone |
| `CNAME` | Adresse personnalisée pour GitHub Pages |

## Voir la page sur son PC

Ouvrir `index.html` dans le navigateur suffit. Ou, dans le dossier : `python3 -m http.server` puis http://localhost:8000.

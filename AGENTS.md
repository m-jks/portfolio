# AGENTS.md — mjks.me (portail)

Règles propres à ce dépôt. Les règles communes (charte, méthode) sont dans le dépôt privé `m-jks/ecosystem` (`charte/CHARTE-COMMUNE.md`). Exception à la règle commune : la charte n'est **pas** copiée ici, car ce dépôt est public et tout son contenu est publié sur mjks.me.

## Ce qu'est ce projet

- La page d'accueil de mjks.me : liste des apps de l'écosystème, accès direct. Pas de comptes, pas de serveur, pas de données.
- Site statique servi tel quel par GitHub Pages. **Aucune étape de construction** (pas de npm, pas de framework, pas de Tailwind) : rester en HTML, CSS et JavaScript simples.

## Règles

- Identité publique : **m-jks** (ou mjks), jamais de prénom ni de nom, ni dans la page ni dans les fichiers du dépôt.
- La liste des apps vit uniquement dans `apps.js`. Ajouter une app ne doit jamais demander de toucher à `index.html`, `main.js` ou `styles.css`.
- Couleurs uniquement par les variables CSS de la charte (`styles.css`, `:root`), thème sombre par défaut, clair disponible, choix mémorisé (`localStorage`, clé `mjks-theme`).
- Polices hébergées dans `assets/fonts/` ; aucune ressource chargée depuis un autre site (pas de Google Fonts, pas de CDN).
- Le contenu d'abord : pas de bandeau de présentation ni de grand titre décoratif.
- Rien sous 12 px, zones tactiles de 48 px, focus visible, animations seulement sans `prefers-reduced-motion`.
- La version d'une app vient de son `GET /api/health`, jamais écrite à la main ; un échec (CORS, délai de 5 s, app en veille qui ne répond pas) n'affiche rien et ne casse jamais la carte.
- Chaque app est présentée par son adresse officielle `<app>.mjks.me`, jamais par son adresse `fly.dev`.
- À chaque modification visible : numéro de version dans le pied de page (`index.html`) et entrée dans `CHANGELOG.md`.
- Vérifier le rendu sur téléphone (portrait et paysage) et PC, en sombre et en clair, avant de pousser.

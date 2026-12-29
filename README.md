# Test technique Fulll

Réponses aux exercices de [fulll/hiring](https://github.com/fulll/hiring) :

- [`algo/`](./algo) : [FizzBuzz](https://github.com/fulll/hiring/blob/master/Algo/fizzbuzz.md)
- [`frontend/`](./frontend) : [Github user search, intermédiaire / senior](https://github.com/fulll/hiring/blob/master/Frontend/github-user-search-intermediaire-senior.md)

Prérequis : Node 22 ou plus.

## Algo

```bash
cd algo
npm test
node index.js 100
```

## Frontend

React, TypeScript et Vite. Aucune dépendance d'exécution hors React ; les autres sont des outils de développement et de test.

```bash
cd frontend
npm install
npm run dev
```

Vérifications : `npm test`, `npm run lint`, `npm run build`.

```
src/
├── api/              appels à l'API Github (sans React)
├── types/            types partagés
├── hooks/            useDebounce, useUserSearch, useCards
├── utils/            getMessage (texte affiché selon l'état de la recherche)
├── components/
│   ├── atoms/        Avatar, ButtonLink, Checkbox, Icon, IconButton, SearchInput, ToggleButton
│   ├── molecules/    StatusMessage, Toolbar, UserCard
│   ├── organisms/    Header, UserGrid
│   └── templates/    PageLayout
└── pages/            SearchPage
tests/
```

## Choix techniques

### Algo

- **Règles** : `fizzbuzz` traite un seul nombre, avec une condition par règle de l'énoncé. Le cas 15 est testé en premier, car un multiple de 15 est aussi un multiple de 3 et de 5.
- **Passage à l'échelle** : `index.js` affiche chaque valeur dès qu'elle est calculée, sans construire de tableau. Le temps de calcul est proportionnel à N.

### Frontend

- **Atomic design** : les atomes ne connaissent pas le métier, les molécules les assemblent, les organismes forment les zones de l'écran et le template les place. Seule la page appelle l'API.
- **Requêtes** : `getUsers` appelle l'API avec `fetch` natif, sans React. `useUserSearch(q)` la branche sur l'affichage.
- **Frappe rapide** : la recherche part 400 ms après la dernière frappe (`useDebounce`) et `AbortController` annule la précédente. Le résultat est gardé avec sa recherche, donc une réponse tardive ne peut pas s'afficher pour une autre.
- **Retour en arrière** : `useUserSearch` garde en mémoire les recherches réussies, donc revenir à l'une d'elles n'envoie pas de requête. Les erreurs ne sont pas gardées. Le cache est vidé au rechargement de la page.
- **Limite de l'API** : une réponse 403 ou 429 affiche un message dédié, qui invite à réessayer dans une minute.
- **Maquette** : elle annonce des cartes de 100px, mais les dessine à environ 191px à l'échelle du header de 64px. Ce sont les proportions du dessin qui sont suivies.
- **Résultats** : seule la première page de l'API (30 utilisateurs) est affichée, l'énoncé ne demandant pas de pagination.
- **Sélection** : le hook `useCards` gère les cartes et leur sélection avec `useState`. Chaque carte a son propre identifiant, car un doublon garde l'`id` Github de l'original.
- **Duplication** : la copie est placée juste après l'original. L'original reste sélectionné, pas la copie.
- **Remise à zéro** : la liste a pour `key` la recherche en cours, donc React repart d'un état neuf quand elle change.
- **Mode édition** : actif au départ pour correspondre à la maquette. Le désactiver masque les contrôles sans perdre la sélection.

### Améliorations possibles

- Pagination : l'API renvoie 30 résultats par page.
- Quand la limite de l'API est atteinte, lire l'heure de reprise dans les en-têtes et suspendre les requêtes jusque-là.
- Ajouter un routeur si l'application gagne d'autres pages.

## Utilisation de l'IA

- **Outil** : Claude Code.
- **Usage** : mise en place des projets, écriture du code, des tests et de cette documentation, à partir de l'énoncé et de la maquette.
- **Vérification par l'outil** : tests, lint, compilation TypeScript, et captures dans Chromium en trois largeurs comparées à la maquette.
- **Relecture** : j'ai relu les fichiers principaux et choisi l'organisation du projet. J'ai surtout tenu à découper la logique en hooks, avec un seul rôle chacun : `useDebounce` pour la frappe, `useUserSearch` pour la recherche, `useCards` pour les cartes et leur sélection. Les composants, rangés en atomic design, se concentrent ainsi sur l'affichage. J'ai aussi fait remplacer le reducer des cartes par `useState` : pour quatre actions simples, utilisées par un seul composant, les types d'actions et le `dispatch` ajoutaient du code sans rendre la logique plus claire. `useCards` expose à la place des fonctions directes, comme `duplicateSelected`.
- **Tests manuels** : dans le navigateur, j'ai vérifié la recherche, la limite de l'API, la barre d'outils, la duplication et la suppression.

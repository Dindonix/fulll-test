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

### Avancement

- [x] Recherche à la frappe, sans bouton ni touche Entrée
- [x] Aucun résultat
- [x] Limite de requêtes de l'API Github
- [x] Frappe rapide et allers-retours dans la recherche
- [ ] Case à cocher sur chaque carte
- [ ] Tout sélectionner, avec le nombre d'éléments sélectionnés
- [ ] Dupliquer et supprimer la sélection, remis à zéro quand la recherche change
- [ ] Bonus : mode édition
- [ ] Responsive et fidélité à la maquette

## Choix techniques

- **Requêtes** : `fetch` natif, déclenché 300 ms après la dernière frappe et annulé par `AbortController` si la recherche change.
- **Allers-retours** : les résultats sont gardés en mémoire par recherche. Revenir à une recherche précédente ne consomme pas de requête.
- **État dérivé** : chaque résultat est rangé avec la recherche à laquelle il répond, donc une réponse tardive ne peut pas s'afficher pour une autre recherche.
- **Limite de l'API** : l'heure de reprise vient des en-têtes `retry-after` ou `x-ratelimit-reset`.
- **Maquette** : elle annonce des cartes de 100px, mais les dessine à environ 191px à l'échelle du header de 64px. Ce sont les proportions du dessin qui sont suivies.
- **Résultats** : seule la première page de l'API (30 utilisateurs) est affichée, l'énoncé ne demandant pas de pagination.

## Utilisation de l'IA

À compléter avant le rendu : outils utilisés, usage, relecture et vérification.

# Mes tâches

Application React et Redux Toolkit pour le checkpoint GoMyCode.

Avec Node.js 22.12+ et npm, exécuter `npm ci` puis `npm run dev`.
Ouvrir l’adresse indiquée par Vite.

- **Addtask** ajoute une tâche.
- **ListTask** filtre les tâches et indique la progression.
- **Task** permet de cocher, modifier ou supprimer une tâche. Entrée valide la modification et Échap l’annule.

Redux gère le filtre et les tâches `{ id, description, isDone }`.
Les tâches sont enregistrées dans le stockage local du navigateur.

`npm test` lance les tests du réducteur et des filtres. `npm run build` génère la version de production dans `dist/`.

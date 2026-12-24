# Release Plan — Taskflow

## Versioning
- **SemVer** : `MAJEUR.MINOR.PATCH` (ex.: `v0.1.0`)
- Branche par défaut : `work-taskflow-improvements`
- Pas de tag automatiquement créé avant validation finale.

## Conventional Commits
Tous les commits suivent le format :
```
<type>(portée): description du changement

[corps du message]

[ Pied de page optionnel ]
```
Types autorisés :
- `feat` : nouvelle fonctionnalité (non régression)
- `fix` : correction de bug
- `doc` : modification de documentation
- `test` : ajout ou correction de tests
- `chore` : tâches de maintenance

## Milestones (versions)

### v0.1.0 — "Setup initial"
**Statut** : Terminé (30/30 tests validés)  
**Anomalies validées** : C01, C03, C09, C12, C13  
**Tests** : 30/30 (2 suites + 24 individuel, 4 fuseaux horaires)  
**Fichiers de dépôt modifiés** : `README.md`, `app.js`, `index.html`, `styles.css`  
**Dépendances** : Aucune (tout frontend, pas de backend)  
**Critères de validation** :
- `git diff --check` ⇒ aucune erreur
- `node --check app.js` ⇒ syntaxe valide
- `node --test tests/*.test.cjs` ⇒ 30 tests passent
- Config MCP conservée (`tools.resources: false`, `tools.include: [list_tables]`)

**Commits proposés (v0.1.0) :**
```
feat: C01 - Import explicite avec confirmation compte destinataire
feat: C03 - Conservation données invitées après suppression compte
feat: C09 - Filtres semaine/mois civils avec bornes locales
feat: C12 - Grille formulaire responsive, pas débordement horizontal
feat: C13 - Clés traduites dans 7 langues, C13 terminology
```

### v0.2.0 — "Corrections consolidées"
**Statut** : En préparation  
**Anomalies** : C04, C05, C07, C08, C11 (partiel), C14  
**Dépendances** : Aucune ne nécessite de modifications Supabase  
**Critères de validation** :
- Même commande que v0.1.0
- En plus : aucun régressions introduites sur les 5 anomalies déjà validées

**Commits proposés (v0.2.0) :**
```
fix: C04 - Authentification : session vide refus, déconnexion conservatrice
fix: C05 - Mutations cloud : confirmation par identifiants retournés
fix: C07 - Erreurs chargement : indicateur état, réessai, erreur/ligne vide
fix: C08 - Stockage local : sonde 100 cat × 1000 tâches, Chromium 6×2×7
fix: C11 partiel - Noms/états commandes, focus initial, tabulation, Échap
fix: C14 - getBarWidth(0,total) renvoie 0 pour effectif nul, minimum visuel
```

### v0.3.0 — "R01 & SDK pinning"
**Statut** : En attente de métadonnées SQL R01  
**Anomalies** : R01 (métadonnées SQL), R03 (SDK pinning)  
**Dépendances** : nécessite exécution manuelle de `docs/R01-metadata-audit.sql` sur le projet Supabase  
**Critères de validation** :
- Mêmes que v0.2.0 + vérification des métadonnées SQL
- SDK navigateur : version exacte 2.121.0, empreinte SRI, CORS anonyme

### v1.0.0 — "Version stable"
**Statut** : En attente (toutes les anomalies traitées)  
**Toutes les anomalies** : C01‑C15 + R01‑R06 résolues  
**Conditions** : Validation manuelle du jeu de tests complet + examen des métadonnées R01

## GitHub Issues & Milestones
- Chaque anomalie C01‑C15, R01‑R06 est une GitHub Issue
- Milestones par version : `v0.1.0`, `v0.2.0`, `v0.3.0`, `v1.0.0`
- Labels : `validée`, `en-cours`, `à-traiter`, `besoin-schema-SQL`, `frontend-only`

## CHANGELOG.md (à créer)
Format Conventional Changelog :
```
## v0.1.0 (YYYY-MM-DD)
- feat: C01 - Import explicite avec confirmation compte destinataire
- feat: C03 - Conservation données invitées après suppression compte
- feat: C09 - Filtres semaine/mois civils avec bornes locales
- feat: C12 - Grille formulaire responsive, pas débordement horizontal
- feat: C13 - Clés traduites dans 7 langues, C13 terminology

## v0.2.0 (YYYY-MM-DD)
- fix: C04 - Authentification : session vide refus, déconnexion conservatrice
- fix: C05 - Mutations cloud : confirmation par identifiants retournés
- fix: C07 - Erreurs chargement : indicateur état, réessai, erreur/ligne vide
- fix: C08 - Stockage local : sonde 100 cat × 1000 tâches, Chromium 6×2×7
- fix: C11 partiel - Noms/états commandes, focus initial, tabulation, Échap
- fix: C14 - getBarWidth(0,total) renvoie 0 pour effectif nul, minimum visuel

## v0.3.0 (YYYY-MM-DD)
- fix: R01 - Métadonnées SQL : politiques RLS, privilèges, FK, triggers, delete_my_account
- fix: R03 - SDK navigateur : version exacte 2.121.0, empreinte SRI, CORS anonyme
```

## Premiers lotspublishables

### Lot 1 — v0.1.0 (prêt à publier)
- **Modifications** : 4 fichiers de dépôt (`README.md`, `app.js`, `index.html`, `styles.css`)
- **Tests** : 30/30 validés
- **Dépendances** : Aucune (frontend uniquement)
- **Commande de validation** :
  ```bash
  git diff --check && node --check app.js && node --test tests/*.test.cjs
  ```
- **Statut** : Prêt à être engagé via `git add/commit/push` après autorisation

### Lot 2 — v0.2.0 (après validation)
- **Modifications** : corrections C04‑C05‑C07‑C08‑C11‑C14 dans `app.js`/`index.html`/`styles.css`
- **Tests** : re‑exécution de la suite complète + vérification des 5 anomalies déjà validées
- **Dépendances** : v0.1.0 doit être en état

### Lot 3 — v0.3.0 (après SQL R01)
- **Modifications** : exécutions SQL manuelles dans `docs/R01-metadata-audit.sql`
- **Dépendances** : v0.2.0 + accès au SQL Editor Supabase du projet `yrhqrbnjbnxwxoggkdac`

## Procédure de publication

1. **Pré‑condition** : `git status` propre, `git diff --check` OK, tests OK
2. **Commit** : `git add <fichiers>` + `git commit -m "feat: v0.1.0 - Initial release"`
3. **Push** : `git push origin work-taskflow-improvements`
4. **Pull Request** : création manuelle depuis la branche vers `main` (si enabled) ou publication directe selon les règles du repo
5. **Notes de version** : le CHANGELOG.md est créé/maintenu à la main

**Aucun déploiement en production, aucun accès Supabase, aucune donnée sensible n'est partagé.**

## Compétences nécessaires
- Git (status, diff, add, commit, push)
- Node.js (`node --check`, `node --test`)
- Conventional Commits
- Confort avec les fichiers de test `tests/*.test.cjs`

## Arrêt
Ne pas exécuter de `git add/commit/push` sans autorisation explicite. Le présent document est un plan de travail ; l'activation des commits et du push dépend de votre validation.
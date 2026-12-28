# C02 - Import idempotent avec identité stable des tâches

## Constat audit

- **categories** : UNIQUE(user_id, name) — bonne structure pour deduplication
- **tasks** : UUID PK,aucun identifiant d'import unique — besoin d'ajout
- **tasks.category_id** : nullable, FK vers categories(id) avec ON DELETE SET NULL — déjà implémenté
- **R01** : RLS activée, 10 politiques auth.uid() control

## Problème

L'import n'est ni idempotent ni fiable après une erreur partielle. Les points clés :

1. **Idempotence** : Re-exécuter le même import doit produire le même résultat état
2. **Identité stable** : Les tâches doivent avoir un identifiant stable qui survive aux imports
3. **Reprise après échec** : Pouvoir reprendre un import partiel
4. **Isolation des comptes** : Aucune fuite de données entre comptes
5. **Doublons légitimes** : Même nom de tâche mais sources différentes doivent être conservées

## Solution proposée

### 1. Nouvelle colonne `tasks.external_id`

- Type : UUID (ou string formaté)
- Contrainte : `UNIQUE(user_id, external_id)` — similaire à categories
- Signification : Identifiant fourni par le système externe/source d'import
- RLS : Tout comme les autres colonnes, filtré par politique user_id

### 2. Processus d'import idempotent

```
Étape 1 : Pour chaque tâche dans le fichier d'import :
  a. Vérifier si une tâche existe avec same user_id + external_id
  b. Si existe :
     - Mettre à jour les champs modifiés (texte, priorité, date, etc.)
     - Ne pas créer de doublon
  c. Si n'existe pas :
     - Insérer nouvelle tâche avec external_id fourni
     - Définir category_id (SET NULL si non fourni ou invalide)

Étape 2 : Validation finale
  - Vérifier l'intégrité des FK (category_id doit exister ou être NULL)
  - Confirmer que toutes les tâches ont un external_id unique
```

### 3. Reprise après échec (resume/backup)

- Ajouter `import_batch_id` et `import_step` aux tâches en cours
- En cas d'échec : les tâches complètes sont sauvegardées, les tâches partielles peuvent être réimposées
- Les tâches avec `import_batch_id` marqués comme `completed` ne sont pas réimposées

### 4. Isolation des comptes (RLS existante)

- Toutes les opérations INSERT/UPDATE/DELETE sont déjà filtrées par les politiques RLS existantes
- Vérifier que les politiques couvrent tous les chemins d'import
- Ajouter des politiques si nécessaire pour les nouvelles colonnes

### 5. Doublons légitimes

- Si `external_id` est différent mais `name` identique : conserver les deux tâches
- Utiliser `external_id` comme source de vérité pour la déduplication
- L'interface utilisateur doit afficher l'origine (`external_id`) lorsque pertinent

## Migrations SQL à préparer (NON APPLIQUÉE sans accord)

### Migration 1 : Ajouter external_id à tasks

```sql
-- À exécuter UNE SEULE FOIS, après accord explicite
ALTER TABLE tasks ADD COLUMN external_id UUID;
CREATE UNIQUE INDEX idx_tasks_user_external ON tasks(user_id, external_id);
-- Note : existing tasks auront external_id = NULL, ce qui est acceptable
-- les nouveaux imports auront une valeur UUID générée
```

### Migration 2 : Mettre à jour le processus d'import (code app.js)

Non applicable sans accord - nécessite modification de :
- `app.js` : logique d'import avec vérification external_id
- `tests/guest-import.test.cjs` : ajouter tests d'idempotence
- `tests/task-validation.test.cjs` : ajouter tests de reprise après échec

### Migration 3 : Réduire permissions Supabase (C01/R01 suite)

```sql
-- Exemples de réductions de permissions à examiner (NON EXÉCUTÉES)
-- Ces scripts nécessitent accord explicite avant application

-- 1. Rendre les politiques plus restrictives sur tasks
CREATE POLICY "tasks_select_own" ON tasks
    FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

-- 2. Restreindre delete sur categories aux seuls propriétaires
CREATE POLICY "categories_delete_own" ON categories
    FOR DELETE TO authenticated
    USING (auth.uid() = user_id);

-- 3. Sécuriser delete_my_account - vérifier que SECURITY DEFINER est nécessaire
-- et que les rôles ne peuvent pas l'appeler dans un contexte d'escalade

-- Voir docs/R01-audit-supabase.md pour l'audit complet avant toute modification
```

## Tests à ajouter

1. `tests/idempotent-import.test.cjs` : Importer deux fois le même fichier, vérifier état identique
2. `tests/task-import-recovery.test.cjs` : Import partiel, échec, reprise, vérification état
3. `tests/task-isolation.test.cjs` : Créer des tâches avec différents user_id, vérifier isolation
4. Mettre à jour `tests/guest-import.test.cjs` avec des tests d'idempotence

## Statut C02

- **Avant** : **En attente schéma SQL**
- **Après conception** : Attente accord utilisateur pour migrations SQL
- **Tests locaux** : Non encore ajoutés (préparation en cours)
- **Dépendances** : R01 métadonnées auditée, C06 déjà SQL-covered
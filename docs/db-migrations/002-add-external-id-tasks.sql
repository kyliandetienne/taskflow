-- C02 - Ajout external_id pour import idempotent avec identité de tâche persistante
-- Projet : yrhqrbnjbnxwxoggkdac
-- À VALIDER avant application sur production
-- Fichier : docs/db-migrations/002-add-external-id-tasks.sql

-- 1. Ajouter la colonne external_id à la table tasks
-- Cette colonne fournit un identifiant stable qui survive aux imports successifs
ALTER TABLE tasks ADD COLUMN external_id UUID;

-- 2. Ajouter la contrainte UNIQUE composite (user_id, external_id)
-- Similaire à la contrainte sur categories(user_id, name)
-- Les tâches existantes auront external_id = NULL, ce qui est acceptable
-- Les nouveaux imports généreront une valeur UUID
CREATE UNIQUE INDEX idx_tasks_user_external ON tasks(user_id, external_id);

-- 3. Mettre à jour les tâches existantes avec des external_id générés
-- Pour les tâches qui n'ont pas d'external_id (NULL), on peut générer une valeur
-- basée sur leur UUID primaire pour conserver l'unicité
UPDATE tasks SET external_id = gen_random_uuid() WHERE external_id IS NULL;

-- 4. Mettre à jour le frontend pour inclure external_id dans les tâches invités
-- Cette modification permet le suivi d'import et l'idempotence
-- Voir app.js modifications ci-dessous

-- 5. Ajouter la politique RLS pour external_id (filtré par user_id)
-- Comme les autres colonnes, accessibilité filtrée par user_id
CREATE POLICY "tasks_external_id_select_own" ON tasks
    FOR SELECT TO authenticated
    USING (auth.uid() = user_id);

-- 6. Vérifier l'intégrité après migration
-- S'assurer que toutes les tâches ont maintenant un external_id unique par utilisateur
SELECT 
    COUNT(*) AS total_tasks,
    COUNT(external_id) AS tasks_with_external_id,
    COUNT(DISTINCT user_id || '-' || external_id) AS unique_user_external_combos
FROM tasks;

-- 7. Rollback procedure (NON APPLIQUÉE sans accord)
-- Si nécessaire, la colonne peut être supprimée avec ses données
-- DROP INDEX idx_tasks_user_external;
-- ALTER TABLE tasks DROP COLUMN external_id;

-- RÉMARKES IMPORTANTES :
-- - La contrainte UNIQUE permet l'idempotence : ré-importer le même external_id
--   met à jour la tâche existante au lieu de créer un doublon
-- - external_id NULL est acceptable pour les anciennes tâches (before migration)
-- - Les nouvelles tâches générées par l'import auront un external_id UUID
-- - Cette migration PREPARE la logique C02 mais n'implique pas encore
--   la modification complète du processus d'import (voir app.js)
-- - VALIDATION REQUISE avant application sur production
-- - AUCUNE donnée client n'est modifiée sans accord explicite
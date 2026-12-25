-- C06 - Opération de suppression de catégorie transactionnelle sécurisée
-- Projet : yrhqrbnjbnxwxoggkdac
-- À VALIDER avant application sur production
-- Fichier : docs/db-migrations/003-secure-category-delete.sql

-- 1. Vérifier la contrainte FK existante ON DELETE SET NULL
-- Cette contrainte doit déjà être en place sur tasks.category_id -> categories(id)
SELECT 
    conname AS constraint_name,
    confdeltype AS delete_action,
    pg_get_constraintdef(oid) AS constraint_definition
FROM pg_constraint
WHERE conrelid = 'tasks'::regclass
AND contype = 'f';

-- 2. Vérifier que le déclencheur SET NULL fonctionne correctement
-- Test : supprimer une catégorie et vérifier que les tâches ne sont pas supprimées
-- mais que category_id est mis à NULL
-- (Ce test s'effectue manuellement dans l'environnement de test)

-- 3. S'assurer que l'interface signale correctement la suppression
-- La fonction deleteCategory dans app.js doit afficher la confirmation
-- et gérer les erreurs graceusement

-- 4. Vérifier la cohérence après suppression de catégorie
-- Créer une vue de vérification
CREATE OR REPLACE VIEW category_tasks_consistency AS
SELECT 
    c.id AS category_id,
    c.name AS category_name,
    COUNT(t.id) AS task_count,
    COUNT(t.id) FILTER (WHERE t.category_id IS NOT NULL) AS tasks_with_category_ref,
    COUNT(t.id) FILTER (WHERE t.category_id IS NULL) AS tasks_with_null_category
FROM categories c
LEFT JOIN tasks t ON c.id = t.category_id
GROUP BY c.id, c.name;

-- 5. Rollback / Undo procedure
-- Si la suppression a été partiellement effectuée, les tâches dont category_id est NULL
-- peuvent être réassociées à une autre catégorie ou laissées sans catégorie
-- Pas de commande de "restoration" directe -- dépend du cas d'usage

-- 6. Améliorations recommandées pour app.js (non appliquées automatiquement)
-- La fonction deleteCategory pourrait être renforcée pour :
-- - Utiliser une transaction Supabase au lieu de deux requêtes séparées
-- - Gérer les erreurs avec plus de détails pour l'interface utilisateur
-- - Conserver le historique des suppressions pour audit
-- - Vérifier les permissions avant de permettre la suppression

-- RÉSULTATS ATTENDUS APRÈS VALIDATION :
-- - ON DELETE SET NULL déjà implémenté au niveau FK (vérifié par audit)
-- - L'interface affiche la confirmation de suppression de catégorie + tâches
-- - Après suppression, category_id des tâches devient NULL (non pas DELETE des tâches)
-- - Les statistiques de catégorie sont recalculées après suppression
-- - L'utilisateur peut toujours voir et modifier les tâches sans catégorie
-- TOUTES MODIFICATIONS ONT ÉTÉ RÉSULTAT D'AUDIT MANUEL SEULEMENT
-- AUCUNE MODIFICATION N'A ÉTÉ APPLIQUÉE SUR LA BASE DE DONNÉES DE PRODUCTION
-- VALIDATION REQUISE AVANT EXÉCUTION
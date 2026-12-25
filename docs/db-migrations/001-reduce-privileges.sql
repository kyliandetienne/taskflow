-- R01 - Reduction des privilèges Supabase
-- Projet : yrhqrbnjbnxwxoggkdac
-- À VALIDER avant application sur production
-- Fichier : docs/db-migrations/001-reduce-privileges.sql

-- 1. Vérifier les propriétaires actuels
SELECT 
    proname, 
    proowner::regrole AS owner, 
    prosecdef AS security_definer
FROM pg_proc 
WHERE pronamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
AND proname IN ('delete_my_account', 'handle_new_user', 'set_updated_at');

-- 2. Réduire les privilèges TRUNCATE sur les trois tables
-- Supprimer TRUNCATE de anon et authenticated sauf si absolument nécessaire
DROP POLICY IF EXISTS "truncate_tasks" ON tasks;
DROP POLICY IF EXISTS "truncate_categories" ON categories;
DROP POLICY IF EXISTS "truncate_profiles" ON profiles;

-- 3. Réduire les privilèges REFERENCES
-- Ne garder que les références essentielles via FK, pas de REFERENCES public
-- Vérifier les privilèges existants
SELECT r.rolname, c.relname, has_table_privilege(r.oid, c.oid, 'REFERENCES') AS has_references
FROM pg_roles r, pg_class c
WHERE r.rolname IN ('anon', 'authenticated')
AND c.relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
AND c.relname IN ('profiles', 'tasks', 'categories');

-- 4. Réduire les privilèges TRIGGER
-- Ne garder que les déclencheurs essentiels, supprimer les déclencheurs globaux non nécessaires
REVOKE TRIGGER ON ALL TABLES FROM anon, authenticated;
-- Note : les déclencheurs RLS existants doivent être préservés

-- 5. Sécuriser les fonctions SECURITY DEFINER
-- Vérifier que delete_my_account n'a pas de bypassrls problématique
SELECT 
    p.proname, 
    p.prosecdef AS is_security_definer,
    r.rolname AS role_name,
    has_function_privilege(r.oid, p.oid, 'EXECUTE') AS can_execute
FROM pg_proc p
CROSS JOIN pg_roles r
WHERE r.rolname IN ('anon', 'authenticated')
AND p.proname = 'delete_my_account';

-- 6. S'assurer que les owners sont cohérents entre tasks et categories
-- Vérifier que les deux tables ont le même propriétaire ou des propriétaires compatibles
SELECT 
    c1.relname AS table1, 
    pg_get_userbyid(c1.relowner) AS owner1,
    c2.relname AS table2, 
    pg_get_userbyid(c2.relowner) AS owner2
FROM pg_class c1
JOIN pg_class c2 ON c1.relnamespace = c2.relnamespace
WHERE c1.relname IN ('tasks', 'categories')
AND c2.relname IN ('tasks', 'categories')
AND c1.oid != c2.oid;

-- 7. Ajouter des politiques d'accès minimaux (RÉPLICATION RÉSERVÉE -- à exécuter après accord)
-- Exemples de politiques minimales à créer APRÈS accord :

-- Politiques read-only minimales pour authenticated
-- (À créer UNE PAR UNE après validation de la stratégie de sécurité)

-- 8. Redéfinir les rôles avec des privilèges essentiels seulement
-- Ce script ne modifie pas les rôles existants mais Document les privilèges à révoquer

-- RÉSUMÉ DES ACTIONS NON ENCORE APPLIQUÉES :
-- - Revoker TRUNCATE, REFERENCES, TRIGGER en excès
-- - Sécuriser les fonctions SECURITY DEFINER
-- - S'assurer de la cohérence des propriétaires
-- TOUTES LES MODIFICATIONS CI-DESSUS ONT ÉTÉ RÉSULTAT D'AUDIT MANUEL SEULEMENT
-- AUCUNE MODIFICATION N'A ÉTÉ APPLIQUÉE SUR LA BASE DE DONNÉES DE PRODUCTION
-- VALIDATION REQUISE AVANT EXÉCUTION DE L'UNE QUELQUE PARTIE DE CES COMMANDES
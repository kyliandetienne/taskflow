-- Taskflow only. Run manually before migrations in the verified project's SQL Editor.
-- This reads application tables internally but returns only booleans, never IDs, names or rows.
-- Run as the SQL Editor administrative role, not as anon/authenticated. If RLS would hide
-- any rows, row_security=off raises an error rather than silently accepting a partial check.
BEGIN TRANSACTION READ ONLY;
SET LOCAL search_path = pg_catalog;
SET LOCAL row_security = off;
SET LOCAL lock_timeout = '3s';
SET LOCAL statement_timeout = '15s';

SELECT NOT EXISTS (SELECT 1 FROM public.categories WHERE user_id IS NULL)
       AS category_owners_not_null,
       NOT EXISTS (SELECT 1 FROM public.tasks WHERE user_id IS NULL)
       AS task_owners_not_null,
       NOT EXISTS (
           SELECT 1 FROM public.tasks t
           LEFT JOIN public.categories c ON c.id = t.category_id
           WHERE t.category_id IS NOT NULL
             AND (c.id IS NULL OR t.user_id IS DISTINCT FROM c.user_id)
       ) AS category_task_owners_consistent;
ROLLBACK;

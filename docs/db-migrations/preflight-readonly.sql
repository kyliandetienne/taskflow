-- Manual preflight. Catalogs only: no application/Auth rows, user identifiers or function bodies.
-- Run in the intended project after verifying the environment in its dashboard.
BEGIN TRANSACTION READ ONLY;
SET LOCAL search_path = pg_catalog;
SET LOCAL statement_timeout = '15s';

SELECT current_setting('server_version_num')::int AS server_version_num,
       to_regclass('auth.users') IS NOT NULL AS auth_table_present,
       to_regprocedure('auth.uid()') IS NOT NULL AS auth_uid_present,
       to_regprocedure('public.handle_new_user()') IS NOT NULL AS profile_trigger_function_present,
       to_regprocedure('public.set_updated_at()') IS NOT NULL AS timestamp_trigger_function_present,
       to_regprocedure('public.delete_my_account()') IS NOT NULL AS delete_my_account_present,
       to_regprocedure('public.import_guest_tasks(uuid,jsonb)') IS NOT NULL AS previously_proposed_import_present,
       to_regprocedure('public.import_guest_tasks(uuid,jsonb,jsonb)') IS NOT NULL AS final_import_present,
       to_regprocedure('public.delete_owned_category(uuid,uuid)') IS NOT NULL AS category_rpc_present;

WITH targets AS (
    SELECT c.* FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
    WHERE n.nspname='public' AND c.relname IN ('profiles','categories','tasks')
)
SELECT c.relname,c.relkind,c.relrowsecurity,c.relforcerowsecurity,
       a.attname,format_type(a.atttypid,a.atttypmod) AS column_type,a.attnotnull
FROM targets c JOIN pg_attribute a ON a.attrelid=c.oid
WHERE a.attnum>0 AND NOT a.attisdropped ORDER BY c.relname,a.attnum;

-- FK definitions contain schema/column identifiers only. For unique constraints, output only column names.
SELECT k.conrelid::regclass AS relation,k.conname,k.contype,k.convalidated,k.condeferrable,k.condeferred,
       CASE WHEN k.contype='f' THEN pg_get_constraintdef(k.oid) END AS foreign_key_definition,
       ARRAY(SELECT a.attname FROM unnest(k.conkey) WITH ORDINALITY cols(attnum,pos)
             JOIN pg_attribute a ON a.attrelid=k.conrelid AND a.attnum=cols.attnum ORDER BY cols.pos) AS columns
FROM pg_constraint k
WHERE (k.contype IN ('p','u','f') AND k.conrelid IN (to_regclass('public.profiles'),to_regclass('public.tasks'),to_regclass('public.categories')))
   OR (k.contype='f' AND k.confrelid IN (to_regclass('auth.users'),to_regclass('public.categories'),to_regclass('public.tasks')))
ORDER BY 1,2;

SELECT t.tgrelid::regclass AS relation,t.tgname,t.tgenabled,t.tgfoid::regprocedure AS trigger_function
FROM pg_trigger t WHERE NOT t.tgisinternal AND t.tgrelid IN
    (to_regclass('auth.users'),to_regclass('public.profiles'),to_regclass('public.tasks'),to_regclass('public.categories'))
ORDER BY 1,2;

SELECT tablename, policyname, permissive, roles, cmd, qual IS NOT NULL AS has_using, with_check IS NOT NULL AS has_with_check
FROM pg_policies WHERE schemaname='public' AND tablename IN ('profiles','tasks','categories') ORDER BY 1,2;

-- Include roles accessible through membership. Effective privilege checks also include PUBLIC.
WITH api_roles AS (SELECT oid,rolname FROM pg_roles WHERE rolname IN ('anon','authenticated')),
 principals AS (
    SELECT a.rolname AS api_role,r.oid,r.rolname,r.rolsuper,r.rolbypassrls
    FROM api_roles a CROSS JOIN pg_roles r WHERE a.oid=r.oid OR pg_has_role(a.oid,r.oid,'MEMBER')
 )
SELECT p.api_role,p.rolname AS database_role,p.rolsuper,p.rolbypassrls,
       t.relation,has_table_privilege(p.oid,t.relation,'TRUNCATE') AS can_truncate,
       has_table_privilege(p.oid,t.relation,'TRIGGER') AS can_trigger,
       has_any_column_privilege(p.oid,t.relation,'REFERENCES') AS can_reference
FROM principals p CROSS JOIN (VALUES (to_regclass('public.profiles')),(to_regclass('public.categories')),(to_regclass('public.tasks'))) t(relation)
WHERE t.relation IS NOT NULL ORDER BY 1,2,5;

SELECT p.oid::regprocedure AS routine,p.prosecdef AS security_definer,
       has_function_privilege('anon',p.oid,'EXECUTE') AS anon_can_execute,
       has_function_privilege('authenticated',p.oid,'EXECUTE') AS authenticated_can_execute,
       EXISTS(SELECT 1 FROM aclexplode(coalesce(p.proacl,acldefault('f',p.proowner))) x
              WHERE x.grantee=0 AND x.privilege_type='EXECUTE') AS public_can_execute
FROM pg_proc p WHERE p.pronamespace=to_regnamespace('public') AND p.proname IN
    ('handle_new_user','set_updated_at','delete_my_account','import_guest_tasks','delete_owned_category') ORDER BY 1;
ROLLBACK;

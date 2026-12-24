-- R01 / Taskflow seulement (yrhqrbnjbnxwxoggkdac). Revue manuelle : NON exécuté.
-- Vérifier le projet dans le tableau de bord AVANT d'ouvrir l'éditeur SQL.
-- Aucun accès aux lignes des tables applicatives, aux journaux ou aux comptes.
-- Les définitions, prédicats et expressions peuvent contenir des littéraux sensibles :
-- inspecter et expurger localement avant de partager. Une absence de résultat n'est pas une preuve d'absence de droits.
BEGIN TRANSACTION READ ONLY;
SET LOCAL search_path = pg_catalog;

-- 1. Trois relations visées : type, propriétaire, activation et forçage RLS.
SELECT n.nspname, c.relname, c.relkind, pg_get_userbyid(c.relowner) AS owner,
       c.relrowsecurity AS rls_enabled, c.relforcerowsecurity AS rls_forced
FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
WHERE n.nspname='public' AND c.relname IN ('profiles','tasks','categories') ORDER BY 2;

-- 2. Structure (sans données) et expressions par défaut, à relire localement.
SELECT c.relname, a.attnum, a.attname, format_type(a.atttypid,a.atttypmod) AS type,
       a.attnotnull, a.attidentity, a.attgenerated, pg_get_expr(d.adbin,d.adrelid) AS default_expr
FROM pg_class c JOIN pg_attribute a ON a.attrelid=c.oid
LEFT JOIN pg_attrdef d ON d.adrelid=c.oid AND d.adnum=a.attnum
WHERE c.relnamespace='public'::regnamespace AND c.relname IN ('profiles','tasks','categories')
  AND a.attnum>0 AND NOT a.attisdropped ORDER BY 1,2;

-- 3. Contraintes propres et FK entrantes, y compris références interschémas.
WITH targets AS (SELECT oid FROM pg_class WHERE relnamespace='public'::regnamespace AND relname IN ('profiles','tasks','categories'))
SELECT conrelid::regclass AS source, conname, contype, NULLIF(confrelid,0)::regclass AS referenced,
       pg_get_constraintdef(oid,true) AS definition, convalidated, condeferrable
FROM pg_constraint WHERE conrelid IN (SELECT oid FROM targets) OR confrelid IN (SELECT oid FROM targets)
ORDER BY 1,2;
SELECT tablename,indexname,indexdef FROM pg_indexes
WHERE schemaname='public' AND tablename IN ('profiles','tasks','categories') ORDER BY 1,2;

-- 4. Politiques : relever ENABLE/FORCE séparément (requête 1).
SELECT schemaname,tablename,policyname,permissive,roles,cmd,qual AS using_expr,with_check
FROM pg_policies WHERE schemaname='public' AND tablename IN ('profiles','tasks','categories') ORDER BY 2,3;

-- 5. Rôles applicatifs, droits effectifs, incluant droits hérités et PUBLIC.
SELECT rolname,rolinherit,rolsuper,rolbypassrls,has_schema_privilege(oid,'public','USAGE') AS schema_usage,
       has_schema_privilege(oid,'public','CREATE') AS schema_create
FROM pg_roles WHERE rolname IN ('anon','authenticated');
SELECT r.rolname,c.relname,p.priv,has_table_privilege(r.oid,c.oid,p.priv) AS granted
FROM pg_roles r CROSS JOIN pg_class c CROSS JOIN (VALUES ('SELECT'),('INSERT'),('UPDATE'),('DELETE'),('TRUNCATE'),('REFERENCES'),('TRIGGER')) p(priv)
WHERE r.rolname IN ('anon','authenticated') AND c.relnamespace='public'::regnamespace
  AND c.relname IN ('profiles','tasks','categories') ORDER BY 1,2,3;
SELECT r.rolname,c.relname,a.attname,p.priv,has_column_privilege(r.oid,c.oid,a.attnum,p.priv) AS granted
FROM pg_roles r CROSS JOIN pg_class c JOIN pg_attribute a ON a.attrelid=c.oid
CROSS JOIN (VALUES ('SELECT'),('INSERT'),('UPDATE'),('REFERENCES')) p(priv)
WHERE r.rolname IN ('anon','authenticated') AND c.relnamespace='public'::regnamespace
  AND c.relname IN ('profiles','tasks','categories') AND a.attnum>0 AND NOT a.attisdropped ORDER BY 1,2,3,4;
-- Séquences dépendantes des colonnes des trois tables (serial/identity).
SELECT DISTINCT r.rolname,s.oid::regclass AS sequence,p.priv,has_sequence_privilege(r.oid,s.oid,p.priv) AS granted
FROM pg_class s JOIN pg_depend d ON d.classid='pg_class'::regclass AND d.objid=s.oid AND d.deptype IN ('a','i')
JOIN pg_class t ON d.refclassid='pg_class'::regclass AND t.oid=d.refobjid
CROSS JOIN pg_roles r CROSS JOIN (VALUES ('SELECT'),('USAGE'),('UPDATE')) p(priv)
WHERE s.relkind='S' AND t.relnamespace='public'::regnamespace AND t.relname IN ('profiles','tasks','categories')
  AND r.rolname IN ('anon','authenticated') ORDER BY 1,2,3;
-- ACL de la RPC : distinguer un EXECUTE accordé à PUBLIC d'un octroi explicite.
SELECT p.oid::regprocedure AS signature,
       CASE WHEN a.grantee=0 THEN 'PUBLIC' ELSE pg_get_userbyid(a.grantee) END AS grantee,
       a.privilege_type, a.is_grantable
FROM pg_proc p CROSS JOIN LATERAL aclexplode(COALESCE(p.proacl,acldefault('f',p.proowner))) a
WHERE p.pronamespace='public'::regnamespace AND p.proname='delete_my_account' AND p.prokind='f'
ORDER BY 1,2;
-- Privilèges par défaut explicites globaux ou propres au schéma public, pour créations futures.
SELECT pg_get_userbyid(d.defaclrole) AS creator,NULLIF(d.defaclnamespace,0)::regnamespace AS schema_or_global,
       d.defaclobjtype,CASE WHEN a.grantee=0 THEN 'PUBLIC' ELSE pg_get_userbyid(a.grantee) END AS grantee,
       a.privilege_type,a.is_grantable
FROM pg_default_acl d CROSS JOIN LATERAL aclexplode(d.defaclacl) a
WHERE d.defaclnamespace IN (0,'public'::regnamespace) ORDER BY 1,2,3,4,5;

-- 6. Vues directes/indirectes dépendantes. UNION déduplique les chemins et arrête les cycles.
WITH RECURSIVE rels(oid) AS (
 SELECT oid FROM pg_class WHERE relnamespace='public'::regnamespace AND relname IN ('profiles','tasks','categories')
 UNION
 SELECT rw.ev_class FROM rels JOIN pg_depend d ON d.refclassid='pg_class'::regclass AND d.refobjid=rels.oid
 JOIN pg_rewrite rw ON d.classid='pg_rewrite'::regclass AND rw.oid=d.objid
 JOIN pg_class v ON v.oid=rw.ev_class WHERE v.relkind IN ('v','m')
)
SELECT v.oid::regclass AS dependent_view,pg_get_userbyid(v.relowner) AS owner,v.reloptions,
 r.rolname,has_schema_privilege(r.oid,v.relnamespace,'USAGE') AS schema_usage,has_table_privilege(r.oid,v.oid,'SELECT') AS can_select
FROM rels JOIN pg_class v USING(oid) CROSS JOIN pg_roles r WHERE v.relkind IN ('v','m') AND r.rolname IN ('anon','authenticated') ORDER BY 1,4;

-- 7. RPC par signature (toutes les surcharges utilisateur) : lire la définition ne l'appelle PAS.
-- N'exporter le corps qu'après revue locale : du SQL dynamique et des littéraux peuvent être sensibles.
SELECT n.nspname,p.proname,pg_get_function_identity_arguments(p.oid) AS identity_args,
       pg_get_userbyid(p.proowner) AS owner,p.prosecdef AS security_definer,
       ARRAY(SELECT x FROM unnest(p.proconfig) x WHERE x LIKE 'search_path=%') AS explicit_search_path,
       r.rolname,has_schema_privilege(r.oid,n.oid,'USAGE') AS schema_usage,has_function_privilege(r.oid,p.oid,'EXECUTE') AS can_execute,
       pg_get_functiondef(p.oid) AS definition_review_locally
FROM pg_proc p JOIN pg_namespace n ON n.oid=p.pronamespace CROSS JOIN pg_roles r
WHERE p.proname='delete_my_account' AND p.prokind='f' AND n.nspname='public'
  AND r.rolname IN ('anon','authenticated') ORDER BY 1,2,3,7;
-- Déclencheurs utilisateur liés aux trois tables et à auth.users : métadonnées uniquement.
SELECT c.oid::regclass AS relation,t.tgname,t.tgenabled,pg_get_triggerdef(t.oid,true) AS definition,
       t.tgfoid::regprocedure AS function_signature,p.prosecdef,pg_get_userbyid(p.proowner) AS function_owner,
       pg_get_functiondef(t.tgfoid) AS trigger_function_review_locally
FROM pg_trigger t JOIN pg_class c ON c.oid=t.tgrelid JOIN pg_namespace n ON n.oid=c.relnamespace JOIN pg_proc p ON p.oid=t.tgfoid
WHERE NOT t.tgisinternal AND ((n.nspname='public' AND c.relname IN ('profiles','categories','tasks')) OR (n.nspname='auth' AND c.relname='users')) ORDER BY 1,2;
ROLLBACK;
-- Hors couverture : configuration Data API/Auth, routines appelées indirectement, SQL dynamique,
-- politiques des vues/tables supplémentaires. Les relever par inspection ciblée avant tout verdict.

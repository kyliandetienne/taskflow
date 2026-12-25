-- R01 — proposition, ne pas appliquer sans validation. PostgreSQL.
BEGIN;
SET LOCAL search_path = pg_catalog;

-- Frontend : profils en lecture seule ; création par le déclencheur Auth.
REVOKE ALL PRIVILEGES ON TABLE public.profiles, public.categories, public.tasks
    FROM PUBLIC, anon, authenticated;
DO $migration$
DECLARE rel regclass; cols text;
BEGIN
    FOREACH rel IN ARRAY ARRAY['public.profiles'::regclass,'public.categories'::regclass,'public.tasks'::regclass] LOOP
        SELECT string_agg(quote_ident(attname), ', ' ORDER BY attnum) INTO cols
        FROM pg_attribute WHERE attrelid=rel AND attnum>0 AND NOT attisdropped;
        EXECUTE format('REVOKE ALL PRIVILEGES (%s) ON TABLE %s FROM PUBLIC, anon, authenticated', cols, rel);
    END LOOP;
END
$migration$;
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT SELECT ON TABLE public.profiles, public.categories, public.tasks TO authenticated;
GRANT INSERT, DELETE ON TABLE public.categories, public.tasks TO authenticated;
GRANT UPDATE (text, priority, completed, tags, due_date, due_time) ON TABLE public.tasks TO authenticated;

REVOKE EXECUTE ON FUNCTION public.handle_new_user(), public.set_updated_at(), public.delete_my_account()
    FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_my_account() TO authenticated;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY taskflow_profile_owner_guard ON public.profiles AS RESTRICTIVE FOR ALL TO authenticated
    USING (id = (SELECT auth.uid())) WITH CHECK (id = (SELECT auth.uid()));
CREATE POLICY taskflow_category_owner_guard ON public.categories AS RESTRICTIVE FOR ALL TO authenticated
    USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));
CREATE POLICY taskflow_task_owner_guard ON public.tasks AS RESTRICTIVE FOR ALL TO authenticated
    USING (user_id = (SELECT auth.uid())) WITH CHECK (user_id = (SELECT auth.uid()));

-- Remplacer seulement l’ancienne FK mono-colonne auditée. Ne pas réattribuer de lignes.
-- MATCH SIMPLE accepte category_id NULL ; NO ACTION différé laisse les cascades Auth se terminer.
ALTER TABLE public.tasks ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE public.categories ALTER COLUMN user_id SET NOT NULL;
ALTER TABLE public.categories ADD CONSTRAINT taskflow_categories_id_owner_key UNIQUE (id, user_id);
DO $migration$
DECLARE fk record; old_name name; total int := 0;
BEGIN
    FOR fk IN SELECT c.conname, c.confdeltype FROM pg_constraint c
        JOIN pg_attribute a ON a.attrelid=c.conrelid AND a.attname='category_id' AND c.conkey=ARRAY[a.attnum]
        JOIN pg_attribute b ON b.attrelid=c.confrelid AND b.attname='id' AND c.confkey=ARRAY[b.attnum]
        WHERE c.contype='f' AND c.conrelid='public.tasks'::regclass AND c.confrelid='public.categories'::regclass
    LOOP
        IF fk.confdeltype <> 'n' THEN RAISE EXCEPTION 'Review unexpected category FK action'; END IF;
        total := total+1; old_name := fk.conname;
    END LOOP;
    IF total <> 1 THEN RAISE EXCEPTION 'Review category FK: expected one legacy FK'; END IF;
    EXECUTE format('ALTER TABLE public.tasks DROP CONSTRAINT %I',old_name);
END
$migration$;
ALTER TABLE public.tasks ADD CONSTRAINT taskflow_tasks_category_owner_fkey
    FOREIGN KEY (category_id,user_id) REFERENCES public.categories(id,user_id)
    ON DELETE NO ACTION DEFERRABLE INITIALLY DEFERRED;
CREATE INDEX taskflow_tasks_category_owner_idx ON public.tasks(category_id,user_id);

-- Vérifier les ACL effectives, y compris PUBLIC et les rôles accessibles par appartenance.
-- En cas de rôle partagé excessivement privilégié, annuler et examiner les GRANT, pas de REVOKE global aveugle.
DO $migration$
DECLARE api name; principal record; rel regclass; col record; perm text; allowed boolean;
BEGIN
    FOREACH api IN ARRAY ARRAY['anon'::name,'authenticated'::name] LOOP
        FOR principal IN SELECT oid,rolname,rolsuper,rolbypassrls FROM pg_roles
            WHERE rolname=api OR pg_has_role(api,oid,'MEMBER')
        LOOP
            IF principal.rolsuper OR principal.rolbypassrls THEN RAISE EXCEPTION 'Review elevated role %',principal.rolname; END IF;
            FOREACH rel IN ARRAY ARRAY['public.profiles'::regclass,'public.categories'::regclass,'public.tasks'::regclass] LOOP
                FOREACH perm IN ARRAY ARRAY['SELECT','INSERT','UPDATE','DELETE','TRUNCATE','REFERENCES','TRIGGER'] LOOP
                    allowed := api='authenticated' AND (perm='SELECT' OR (rel<>'public.profiles'::regclass AND perm IN ('INSERT','DELETE')));
                    IF (NOT allowed AND has_table_privilege(principal.oid,rel,perm))
                       OR has_table_privilege(principal.oid,rel,perm||' WITH GRANT OPTION') THEN
                        RAISE EXCEPTION 'Review effective table privilege: % % %',principal.rolname,rel,perm;
                    END IF;
                END LOOP;
                FOR col IN SELECT attnum,attname FROM pg_attribute WHERE attrelid=rel AND attnum>0 AND NOT attisdropped LOOP
                    FOREACH perm IN ARRAY ARRAY['SELECT','INSERT','UPDATE','REFERENCES'] LOOP
                        allowed := api='authenticated' AND (perm='SELECT' OR (perm='INSERT' AND rel<>'public.profiles'::regclass)
                            OR (perm='UPDATE' AND rel='public.tasks'::regclass AND col.attname IN ('text','priority','completed','tags','due_date','due_time')));
                        IF (NOT allowed AND has_column_privilege(principal.oid,rel,col.attnum,perm))
                           OR has_column_privilege(principal.oid,rel,col.attnum,perm||' WITH GRANT OPTION') THEN
                            RAISE EXCEPTION 'Review effective column privilege: % %.% %',principal.rolname,rel,col.attname,perm;
                        END IF;
                    END LOOP;
                END LOOP;
            END LOOP;
            IF has_function_privilege(principal.oid,'public.handle_new_user()','EXECUTE') OR
               has_function_privilege(principal.oid,'public.set_updated_at()','EXECUTE') OR
               (api='anon' AND has_function_privilege(principal.oid,'public.delete_my_account()','EXECUTE')) OR
               has_function_privilege(principal.oid,'public.delete_my_account()','EXECUTE WITH GRANT OPTION') THEN
                RAISE EXCEPTION 'Review inherited function EXECUTE for %',principal.rolname;
            END IF;
        END LOOP;
    END LOOP;
END
$migration$;
COMMIT;

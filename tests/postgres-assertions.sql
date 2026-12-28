DO $$ BEGIN
    IF EXISTS(SELECT 1 FROM public.tasks WHERE external_id IS NOT NULL) THEN RAISE EXCEPTION 'Legacy IDs changed'; END IF;
    IF has_table_privilege('authenticated','public.tasks','TRUNCATE,TRIGGER,REFERENCES') OR
        has_column_privilege('anon','public.tasks','category_id','REFERENCES') OR
        has_function_privilege('anon','public.delete_my_account()','EXECUTE') OR
        has_function_privilege('authenticated','public.handle_new_user()','EXECUTE') OR
        has_function_privilege('anon','public.import_guest_tasks(uuid,jsonb,jsonb)','EXECUTE') OR
        has_function_privilege('anon','public.delete_owned_category(uuid,uuid)','EXECUTE') THEN
        RAISE EXCEPTION 'Unexpected effective ACL';
    END IF;
END; $$;
-- Check the audited signup trigger and profile constraints without leaving extra users.
BEGIN;
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id='10000000-0000-0000-0000-000000000001'
                   AND username='alice_qa' AND display_name='Fixture A') OR
       NOT EXISTS (SELECT 1 FROM public.profiles WHERE id='20000000-0000-0000-0000-000000000002'
                   AND username='bobtest' AND display_name='bobtest') THEN
        RAISE EXCEPTION 'Wrong profile fields from Auth metadata or email';
    END IF;
    INSERT INTO auth.users (id,email) VALUES ('30000000-0000-0000-0000-000000000003','x@example.invalid');
    IF NOT EXISTS (SELECT 1 FROM public.profiles WHERE id='30000000-0000-0000-0000-000000000003'
                   AND username='user_30000000' AND display_name='user_30000000') THEN
        RAISE EXCEPTION 'Missing fallback profile name';
    END IF;
    BEGIN
        INSERT INTO auth.users (id,email) VALUES ('40000000-0000-0000-0000-000000000004','Alice_QA@example.invalid');
        RAISE EXCEPTION 'Duplicate profile username accepted';
    EXCEPTION WHEN unique_violation THEN NULL; END;
    BEGIN
        INSERT INTO auth.users (id,email) VALUES ('50000000-0000-0000-0000-000000000005',repeat('x',25)||'@example.invalid');
        RAISE EXCEPTION 'Overlong profile username accepted';
    EXCEPTION WHEN check_violation THEN NULL; END;
END; $$;
ROLLBACK;
SET ROLE authenticated;
SELECT set_config('taskflow.fixture_uid','10000000-0000-0000-0000-000000000001',false);
DO $$
DECLARE a uuid := auth.uid(); b uuid := '20000000-0000-0000-0000-000000000002';
        updated_before timestamptz;
        b_cat uuid := 'bbbbbbbb-0000-0000-0000-000000000001';
        payload jsonb := '[{"external_id":"11111111-0000-0000-0000-000000000000","text":"Guest","priority":"B","completed":false,"tags":["fixture"],"category":"Import"}]';
BEGIN
    IF (SELECT count(*) FROM public.tasks) <> 1 OR (SELECT count(*) FROM public.categories) <> 1 THEN RAISE EXCEPTION 'RLS leak'; END IF;
    IF public.delete_owned_category(b_cat,a) IS DISTINCT FROM false THEN RAISE EXCEPTION 'Foreign category accepted'; END IF;
    BEGIN
        PERFORM public.import_guest_tasks(b,payload);
        RAISE EXCEPTION 'Wrong recipient accepted';
    EXCEPTION WHEN insufficient_privilege THEN NULL; END;
    BEGIN
        INSERT INTO public.tasks(user_id,category_id,text,priority,completed,tags) VALUES(a,b_cat,'Invalid','A',false,'{}');
        SET CONSTRAINTS public.taskflow_tasks_category_owner_fkey IMMEDIATE;
        RAISE EXCEPTION 'Owner FK did not reject mismatch';
    EXCEPTION WHEN foreign_key_violation THEN NULL; END;
    PERFORM public.import_guest_tasks(a,'[]','["Empty", "Empty"]');
    PERFORM public.import_guest_tasks(a,'[]','["Empty"]');
    IF (SELECT count(*) FROM public.categories WHERE name='Empty') <> 1 OR
        EXISTS(SELECT 1 FROM public.tasks t JOIN public.categories c ON t.category_id=c.id WHERE c.name='Empty') THEN
        RAISE EXCEPTION 'Empty category import was not idempotent';
    END IF;
    PERFORM public.import_guest_tasks(a,payload);
    -- now() is fixed for this transaction. Compare a seeded old row with transaction_timestamp(),
    -- not the timestamp of a task inserted moments earlier in the very same transaction.
    SELECT updated_at INTO STRICT updated_before FROM public.tasks WHERE text='Legacy A';
    UPDATE public.tasks SET priority='C' WHERE text='Legacy A';
    IF NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Legacy A' AND priority='C'
                  AND updated_at=transaction_timestamp() AND updated_at>updated_before) THEN
        RAISE EXCEPTION 'Update trigger did not replace the seeded timestamp with the transaction time';
    END IF;
    UPDATE public.tasks SET priority='A' WHERE text='Legacy A';
    IF NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Legacy A' AND priority='A' AND updated_at=transaction_timestamp()) THEN
        RAISE EXCEPTION 'Second update changed the transaction timestamp';
    END IF;
    SELECT updated_at INTO STRICT updated_before FROM public.tasks WHERE external_id='11111111-0000-0000-0000-000000000000';
    UPDATE public.tasks SET text='Cloud edit' WHERE external_id='11111111-0000-0000-0000-000000000000';
    IF NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Cloud edit' AND updated_at=updated_before) THEN
        RAISE EXCEPTION 'Import and edit in the same transaction should share the timestamp';
    END IF;
    PERFORM public.import_guest_tasks(a,payload);
    IF (SELECT count(*) FROM public.tasks WHERE external_id IS NOT NULL) <> 1 OR
       NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Cloud edit') THEN RAISE EXCEPTION 'Retry changed cloud data'; END IF;
    BEGIN
        PERFORM public.import_guest_tasks(a, '[
            {"external_id":"22222222-0000-0000-0000-000000000000","text":"first","priority":"A","completed":false,"tags":[],"category":"New"},
            {"external_id":"33333333-0000-0000-0000-000000000000","text":"second","priority":"Z","completed":false,"tags":[],"category":"New"}]', '["Empty rollback"]');
        RAISE EXCEPTION 'Invalid batch accepted';
    EXCEPTION WHEN check_violation THEN NULL; END;
    IF EXISTS(SELECT 1 FROM public.categories WHERE name IN ('New','Empty rollback')) OR EXISTS(SELECT 1 FROM public.tasks WHERE text='first') THEN RAISE EXCEPTION 'Partial import'; END IF;
END; $$;
RESET ROLE;
CREATE FUNCTION public.fixture_reject_delete() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION USING ERRCODE='23514', MESSAGE='fixture rollback'; END; $$;
CREATE TRIGGER fixture_reject_category BEFORE DELETE ON public.categories FOR EACH ROW EXECUTE FUNCTION public.fixture_reject_delete();
SET ROLE authenticated;
DO $$ BEGIN
    BEGIN
        PERFORM public.delete_owned_category('aaaaaaaa-0000-0000-0000-000000000001',auth.uid());
        RAISE EXCEPTION 'Fixture deletion unexpectedly completed';
    EXCEPTION WHEN check_violation THEN NULL; END;
    IF NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Legacy A') OR NOT EXISTS(SELECT 1 FROM public.categories WHERE name='A') THEN RAISE EXCEPTION 'Partial category deletion'; END IF;
END; $$;
RESET ROLE;
DROP TRIGGER fixture_reject_category ON public.categories;
SET ROLE authenticated;
DO $$ BEGIN
    IF public.delete_owned_category('aaaaaaaa-0000-0000-0000-000000000001',auth.uid()) IS DISTINCT FROM true THEN RAISE EXCEPTION 'Owned deletion failed'; END IF;
END; $$;
RESET ROLE;
DO $$ BEGIN
    IF EXISTS(SELECT 1 FROM public.tasks WHERE text='Legacy A') OR EXISTS(SELECT 1 FROM public.categories WHERE name='A') OR
       NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Legacy B') OR NOT EXISTS(SELECT 1 FROM public.categories WHERE name='B') THEN
        RAISE EXCEPTION 'Wrong final deletion scope';
    END IF;
END; $$;

-- Execute the synthetic Auth cascade with populated categories still attached.
DO $$ BEGIN
    IF (SELECT count(*) FROM public.profiles) <> 2 THEN RAISE EXCEPTION 'Signup trigger did not seed both profiles'; END IF;
END; $$;
SET ROLE anon;
DO $$ BEGIN
    BEGIN PERFORM public.delete_my_account(); RAISE EXCEPTION 'Anonymous account deletion unexpectedly executed';
    EXCEPTION WHEN insufficient_privilege THEN NULL; END;
END; $$;
RESET ROLE;
SET ROLE authenticated;
DO $$ BEGIN
    IF NOT EXISTS(SELECT 1 FROM public.tasks WHERE text='Cloud edit') OR
       NOT EXISTS(SELECT 1 FROM public.categories WHERE name='Import') THEN RAISE EXCEPTION 'Missing populated category before account deletion'; END IF;
END; $$;
SELECT public.delete_my_account();
RESET ROLE;
DO $$
DECLARE a uuid := '10000000-0000-0000-0000-000000000001'; b uuid := '20000000-0000-0000-0000-000000000002';
BEGIN
    IF EXISTS(SELECT 1 FROM auth.users WHERE id=a) OR EXISTS(SELECT 1 FROM public.profiles WHERE id=a) OR
       EXISTS(SELECT 1 FROM public.categories WHERE user_id=a) OR EXISTS(SELECT 1 FROM public.tasks WHERE user_id=a) THEN
        RAISE EXCEPTION 'Account cascade left owned rows';
    END IF;
    IF NOT EXISTS(SELECT 1 FROM auth.users WHERE id=b) OR NOT EXISTS(SELECT 1 FROM public.profiles WHERE id=b) OR
       NOT EXISTS(SELECT 1 FROM public.categories WHERE user_id=b) OR NOT EXISTS(SELECT 1 FROM public.tasks WHERE user_id=b) THEN
        RAISE EXCEPTION 'Account cascade affected another owner';
    END IF;
END; $$;

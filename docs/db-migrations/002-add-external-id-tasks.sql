-- C02 — additive. Aucun identifiant n’est attribué aux tâches cloud préexistantes.
BEGIN;
SET LOCAL search_path = pg_catalog;
ALTER TABLE public.tasks ADD COLUMN external_id uuid;
ALTER TABLE public.tasks ADD CONSTRAINT taskflow_tasks_owner_external_key UNIQUE (user_id, external_id);

CREATE FUNCTION public.import_guest_tasks(p_recipient_id uuid, p_tasks jsonb, p_empty_categories jsonb DEFAULT '[]'::jsonb)
RETURNS boolean LANGUAGE plpgsql SECURITY INVOKER SET search_path = ''
AS $function$
DECLARE owner_id uuid := auth.uid(); item jsonb; source public.tasks%ROWTYPE;
        category_name text; target_id uuid;
BEGIN
    IF owner_id IS NULL OR owner_id IS DISTINCT FROM p_recipient_id THEN
        RAISE EXCEPTION 'Invalid import destination' USING ERRCODE='42501';
    END IF;
    IF jsonb_typeof(p_tasks) IS DISTINCT FROM 'array' THEN
        RAISE EXCEPTION 'Expected a task array' USING ERRCODE='22023';
    END IF;
    IF jsonb_typeof(p_empty_categories) IS DISTINCT FROM 'array' THEN
        RAISE EXCEPTION 'Expected a category array' USING ERRCODE='22023';
    END IF;
    FOR item IN SELECT DISTINCT value FROM pg_catalog.jsonb_array_elements(p_empty_categories) ORDER BY value LOOP
        category_name := pg_catalog.btrim(item #>> '{}');
        IF jsonb_typeof(item) IS DISTINCT FROM 'string' OR category_name IS NULL OR
            category_name='' OR pg_catalog.char_length(category_name)>40 THEN
            RAISE EXCEPTION 'Invalid guest category' USING ERRCODE='22023';
        END IF;
        INSERT INTO public.categories (user_id,name) VALUES (owner_id,category_name)
            ON CONFLICT (user_id,name) DO NOTHING;
    END LOOP;
    FOR item IN SELECT value FROM pg_catalog.jsonb_array_elements(p_tasks) ORDER BY value->>'category', value->>'external_id' LOOP
        SELECT * INTO source FROM pg_catalog.jsonb_populate_record(NULL::public.tasks, item);
        category_name := pg_catalog.btrim(item->>'category');
        IF source.external_id IS NULL OR category_name IS NULL OR category_name='' OR
            pg_catalog.char_length(category_name)>40 OR source.text IS NULL OR pg_catalog.btrim(source.text)='' THEN
            RAISE EXCEPTION 'Invalid guest task' USING ERRCODE='22023';
        END IF;
        -- Un nouvel essai n’altère ni une tâche cloud modifiée ni sa catégorie.
        IF EXISTS (SELECT 1 FROM public.tasks t WHERE t.user_id=owner_id AND t.external_id=source.external_id) THEN
            CONTINUE;
        END IF;
        INSERT INTO public.categories (user_id,name) VALUES (owner_id,category_name)
            ON CONFLICT (user_id,name) DO NOTHING;
        SELECT c.id INTO STRICT target_id FROM public.categories c WHERE c.user_id=owner_id AND c.name=category_name;
        INSERT INTO public.tasks (user_id,category_id,external_id,text,priority,completed,tags,due_date,due_time)
        VALUES (owner_id,target_id,source.external_id,source.text,source.priority,source.completed,source.tags,source.due_date,source.due_time)
        ON CONFLICT (user_id,external_id) DO NOTHING;
    END LOOP;
    RETURN true;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.import_guest_tasks(uuid,jsonb,jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.import_guest_tasks(uuid,jsonb,jsonb) TO authenticated;
DO $migration$
BEGIN
    IF has_function_privilege('anon','public.import_guest_tasks(uuid,jsonb,jsonb)','EXECUTE') THEN
        RAISE EXCEPTION 'Unexpected anonymous RPC access';
    END IF;
END;
$migration$;
COMMIT;

-- C06 — supprimer une catégorie et ses tâches dans la transaction de la RPC.
BEGIN;
SET LOCAL search_path = pg_catalog;
CREATE FUNCTION public.delete_owned_category(p_category_id uuid, p_recipient_id uuid)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = ''
AS $function$
DECLARE owner_id uuid := auth.uid();
BEGIN
    IF owner_id IS NULL OR owner_id IS DISTINCT FROM p_recipient_id THEN
        RAISE EXCEPTION 'Invalid category owner' USING ERRCODE='42501';
    END IF;
    -- Bloque les nouvelles références à cette catégorie pendant la suppression.
    PERFORM 1 FROM public.categories c WHERE c.id=p_category_id AND c.user_id=owner_id FOR UPDATE;
    IF NOT FOUND THEN RETURN false; END IF;

    DELETE FROM public.tasks t WHERE t.category_id=p_category_id AND t.user_id=owner_id;
    DELETE FROM public.categories c WHERE c.id=p_category_id AND c.user_id=owner_id;
    -- Une suppression neutralisée (par exemple par un trigger BEFORE) ne vaut pas succès.
    IF NOT FOUND THEN RAISE EXCEPTION 'Category not deleted'; END IF;
    IF EXISTS (SELECT 1 FROM public.tasks t WHERE t.category_id=p_category_id AND t.user_id=owner_id) THEN
        RAISE EXCEPTION 'Category still has tasks';
    END IF;
    RETURN true;
END;
$function$;
REVOKE EXECUTE ON FUNCTION public.delete_owned_category(uuid,uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.delete_owned_category(uuid,uuid) TO authenticated;
DO $migration$
BEGIN
    IF has_function_privilege('anon','public.delete_owned_category(uuid,uuid)','EXECUTE') THEN
        RAISE EXCEPTION 'Unexpected anonymous RPC access';
    END IF;
END;
$migration$;
COMMIT;

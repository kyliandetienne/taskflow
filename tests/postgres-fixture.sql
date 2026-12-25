-- Disposable fixture only. Never load into a database containing application data.
CREATE ROLE anon;
CREATE ROLE authenticated;
CREATE ROLE taskflow_fixture_parent;
GRANT taskflow_fixture_parent TO authenticated;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE SET search_path = ''
AS $$ SELECT NULLIF(pg_catalog.current_setting('taskflow.fixture_uid', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
CREATE TABLE public.profiles (id uuid PRIMARY KEY);
CREATE TABLE public.categories (id uuid DEFAULT gen_random_uuid() PRIMARY KEY,user_id uuid NOT NULL,name text NOT NULL,UNIQUE(user_id,name));
CREATE TABLE public.tasks (id uuid DEFAULT gen_random_uuid() PRIMARY KEY,user_id uuid NOT NULL,category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
    text text NOT NULL,priority text NOT NULL CHECK (priority IN ('A','B','C')),completed boolean NOT NULL,tags text[] NOT NULL,due_date date,due_time time);
CREATE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER AS $$ BEGIN RETURN NEW; END; $$;
CREATE FUNCTION public.set_updated_at() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER AS $$ BEGIN RETURN NEW; END; $$;
CREATE FUNCTION public.delete_my_account() RETURNS void LANGUAGE plpgsql SECURITY DEFINER AS $$ BEGIN NULL; END; $$;
GRANT ALL ON TABLE public.profiles,public.categories,public.tasks TO PUBLIC, anon, authenticated;
GRANT REFERENCES (category_id), UPDATE (user_id) ON TABLE public.tasks TO PUBLIC,anon,authenticated;
-- The revised restrictive owner policies must constrain even permissive legacy policies.
CREATE POLICY fixture_legacy_profiles ON public.profiles TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY fixture_legacy_categories ON public.categories TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY fixture_legacy_tasks ON public.tasks TO authenticated USING (true) WITH CHECK (true);
INSERT INTO public.categories (id,user_id,name) VALUES
 ('aaaaaaaa-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','A'),
 ('bbbbbbbb-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','B');
INSERT INTO public.tasks (user_id,category_id,text,priority,completed,tags) VALUES
 ('10000000-0000-0000-0000-000000000001','aaaaaaaa-0000-0000-0000-000000000001','Legacy A','A',false,'{}'),
 ('20000000-0000-0000-0000-000000000002','bbbbbbbb-0000-0000-0000-000000000001','Legacy B','B',false,'{}');

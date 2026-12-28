-- Disposable fixture only. Never load into a database containing application data.
CREATE ROLE anon;
CREATE ROLE authenticated;
CREATE ROLE taskflow_fixture_parent;
GRANT taskflow_fixture_parent TO authenticated;
CREATE SCHEMA auth;
CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql STABLE SET search_path = ''
AS $$ SELECT NULLIF(pg_catalog.current_setting('taskflow.fixture_uid', true), '')::uuid $$;
GRANT USAGE ON SCHEMA auth TO anon, authenticated;
-- Minimal Auth stand-in: only columns used by the audited routines, plus fixture auth.uid().
-- The function bodies, search paths and listed application FK/unique/check constraints come from R01.
CREATE TABLE auth.users (id uuid PRIMARY KEY, email text, raw_user_meta_data jsonb);
CREATE TABLE public.profiles (
    id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    username text UNIQUE CHECK (char_length(username) BETWEEN 3 AND 24),
    display_name text
);
CREATE TABLE public.categories (id uuid DEFAULT gen_random_uuid() PRIMARY KEY,user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,name text NOT NULL,UNIQUE(user_id,name));
CREATE TABLE public.tasks (id uuid DEFAULT gen_random_uuid() PRIMARY KEY,user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
    text text NOT NULL,priority text NOT NULL CHECK (priority IN ('A','B','C')),completed boolean NOT NULL,tags text[] NOT NULL,due_date date,due_time time,updated_at timestamptz NOT NULL DEFAULT now());
CREATE FUNCTION public.handle_new_user() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'public' AS $$
DECLARE
  raw_username text;
  clean_username text;
BEGIN
  raw_username := coalesce(
    NEW.raw_user_meta_data ->> 'username',
    split_part(NEW.email, '@', 1)
  );

  clean_username := regexp_replace(
    lower(raw_username), '[^a-z0-9_]', '', 'g'
  );

  IF char_length(clean_username) < 3 THEN
    clean_username := 'user_' || substr(NEW.id::text, 1, 8);
  END IF;

  INSERT INTO public.profiles (id, username, display_name)
  VALUES (
    NEW.id,
    clean_username,
    coalesce(NEW.raw_user_meta_data ->> 'display_name',
             clean_username)
  )
  ON CONFLICT (id) DO NOTHING;

  RETURN NEW;
END;
$$;
CREATE FUNCTION public.set_updated_at() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'public' AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
CREATE FUNCTION public.delete_my_account() RETURNS void LANGUAGE plpgsql SECURITY DEFINER
SET search_path TO 'public', 'auth' AS $$
BEGIN
  DELETE FROM auth.users WHERE id = auth.uid();
END;
$$;
CREATE TRIGGER fixture_new_user AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
CREATE TRIGGER fixture_updated_at BEFORE UPDATE ON public.tasks FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
GRANT ALL ON TABLE public.profiles,public.categories,public.tasks TO PUBLIC, anon, authenticated;
GRANT REFERENCES (category_id), UPDATE (user_id) ON TABLE public.tasks TO PUBLIC,anon,authenticated;
-- The revised restrictive owner policies must constrain even permissive legacy policies.
CREATE POLICY fixture_legacy_profiles ON public.profiles TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY fixture_legacy_categories ON public.categories TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY fixture_legacy_tasks ON public.tasks TO authenticated USING (true) WITH CHECK (true);
INSERT INTO auth.users(id,email,raw_user_meta_data) VALUES
 ('10000000-0000-0000-0000-000000000001','unused@example.invalid','{"username":"AlicE_QA!", "display_name":"Fixture A"}'),
 ('20000000-0000-0000-0000-000000000002','Bob.Test@example.invalid','{}');
INSERT INTO public.categories (id,user_id,name) VALUES
 ('aaaaaaaa-0000-0000-0000-000000000001','10000000-0000-0000-0000-000000000001','A'),
 ('bbbbbbbb-0000-0000-0000-000000000001','20000000-0000-0000-0000-000000000002','B');
INSERT INTO public.tasks (user_id,category_id,text,priority,completed,tags,updated_at) VALUES
 ('10000000-0000-0000-0000-000000000001','aaaaaaaa-0000-0000-0000-000000000001','Legacy A','A',false,'{}',TIMESTAMPTZ '2000-01-01 00:00:00+00'),
 ('20000000-0000-0000-0000-000000000002','bbbbbbbb-0000-0000-0000-000000000001','Legacy B','B',false,'{}',TIMESTAMPTZ '2000-01-01 00:00:00+00');

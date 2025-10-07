INSERT INTO public.config(key,value) VALUES
('metro.defaults', '{"line":"M1","tz":"Europe/Paris","NonStation":"HH:MM"}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value;

INSERT INTO public.config(key,value) VALUES
('metro.last', '{"Chatelet":"00:12","Auber":"00:08"}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value;
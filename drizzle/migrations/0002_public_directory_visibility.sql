CREATE TABLE public.directory_publication (file text PRIMARY KEY, published boolean NOT NULL DEFAULT true);
GRANT SELECT ON public.directory_publication TO anon, authenticated;
GRANT ALL ON public.directory_publication TO service_role;
ALTER TABLE public.directory_publication ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Published directory files" ON public.directory_publication FOR SELECT TO anon, authenticated USING (published = true);
INSERT INTO public.directory_publication (file) VALUES ('001'), ('002'), ('003'), ('005'), ('006'), ('007'), ('008'), ('009'), ('010'), ('011'), ('012'), ('013'), ('014'), ('021'), ('022'), ('023'), ('024'), ('025'), ('026'), ('027'), ('028'), ('029'), ('030'), ('031'), ('033'), ('034'), ('035'), ('036'), ('016'), ('017'), ('018'), ('019'), ('037'), ('038'), ('039');
INSERT INTO public.directory_publication (file,published) SELECT file, published AND NOT deleted FROM public.guests ON CONFLICT (file) DO UPDATE SET published = EXCLUDED.published;
INSERT INTO public.guest_presence (file,inside) SELECT file,true FROM public.directory_publication ON CONFLICT (file) DO NOTHING;
DROP POLICY IF EXISTS "Banner is public" ON public.site_banner;
CREATE POLICY "Enabled banner is public" ON public.site_banner FOR SELECT TO anon, authenticated USING (id = 1 AND enabled = true);
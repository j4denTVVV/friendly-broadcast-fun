DROP POLICY IF EXISTS "Anyone can submit an application" ON public.applications;
CREATE POLICY "Anyone can submit a valid pending application" ON public.applications
FOR INSERT TO anon, authenticated
WITH CHECK (
  status = 'PENDING'
  AND notes IS NULL AND reviewed_at IS NULL
  AND decision_email_sent = false AND decision_email_sent_at IS NULL
  AND decision_email_type IS NULL AND decision_email_status IS NULL
  AND decision_email_to IS NULL AND decision_email_error IS NULL
  AND email_log = '[]'::jsonb
  AND char_length(btrim(name)) BETWEEN 1 AND 100
  AND char_length(btrim(handle)) BETWEEN 1 AND 100
  AND char_length(btrim(pitch)) BETWEEN 1 AND 3000
  AND (platform IS NULL OR char_length(platform) <= 60)
  AND (links IS NULL OR char_length(links) <= 1000)
  AND (contact IS NULL OR char_length(contact) <= 255)
);

DROP POLICY IF EXISTS "Anyone can read notifications" ON public.site_notifications;
CREATE POLICY "Anyone can read recent notifications" ON public.site_notifications
FOR SELECT TO anon, authenticated
USING (created_at > now() - interval '1 day');
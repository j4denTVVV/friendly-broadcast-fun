ALTER TABLE public.guests
  ADD COLUMN IF NOT EXISTS username text,
  ADD COLUMN IF NOT EXISTS location text,
  ADD COLUMN IF NOT EXISTS background text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS categories text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS streaming_history text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS highlights text NOT NULL DEFAULT '';

CREATE TABLE public.guest_presence (
  file text PRIMARY KEY,
  inside boolean NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.guest_presence TO service_role;
ALTER TABLE public.guest_presence ENABLE ROW LEVEL SECURITY;
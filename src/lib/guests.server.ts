import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { roster } from '@/config/roster-data.server';
import type { SocialLink } from '@/config/prison';
import { guestSlug, type PublicGuest } from './guests';

export function publicClient() {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('Public guest service is unavailable');
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key);
      return fetch(input, { ...init, headers });
    } },
  });
}
export async function readAllPages<T>(read: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: { message: string } | null }>) {
  const rows: T[] = [];
  for (let offset = 0;;) {
    const { data, error } = await read(offset, offset + 999);
    if (error) throw new Error(error.message);
    if (!data?.length) break;
    rows.push(...data);
    offset += data.length;
  }
  return rows;
}
function safeSocials(value: unknown): SocialLink[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap(s => {
    if (!s || typeof s !== 'object' || typeof s.url !== 'string' || typeof s.platform !== 'string') return [];
    try { const url = new URL(s.url); return ['https:', 'http:'].includes(url.protocol) ? [{ platform: s.platform, url: url.href }] : []; } catch { return []; }
  });
}
/** Public projection only: no inside status, clearance, aliases, draft or admin fields. */
export async function readPublicGuests(): Promise<PublicGuest[]> {
  const db = publicClient();
  const [publication, edits] = await Promise.all([
    readAllPages((from,to) => db.from('directory_publication').select('file').eq('published',true).order('file').range(from,to)),
    readAllPages((from,to) => db.from('guests').select('file,name,username,bio,image_url,socials,location,background,categories,streaming_history,highlights').eq('published',true).eq('deleted',false).order('file').order('id').range(from,to)),
  ]);
  const allowed = new Set(publication.map(p => p.file));
  const base = new Map(roster.map(r => [r.file,r]));
  const overrides = new Map(edits.map(r => [r.file,r]));
  return [...allowed].sort().flatMap(file => {
    const r = base.get(file); const e = overrides.get(file); const name = e?.name ?? r?.name;
    if (!name) return [];
    const socials = safeSocials(e?.socials ?? r?.socials);
    const rawBio = e?.bio ?? r?.bio ?? '';
    // Legacy Jayz placeholder describes private participation, not a biography.
    const bio = rawBio.includes('confirmed inside the facility') ? '' : rawBio;
    return [{ file, slug: guestSlug(file,name), name, username: e?.username || twitchUsername(socials) || name,
      bio, image: e?.image_url || r?.image || null, socials,
      location: e?.location || null, background: e?.background || '',
      categories: (e?.categories || '').split(',').map(s => s.trim()).filter(Boolean),
      streamingHistory: e?.streaming_history || '', highlights: e?.highlights || '',
    }];
  });
}
function twitchUsername(socials: SocialLink[]) {
  const link = socials.find(s => s.platform.toLowerCase() === 'twitch');
  if (!link) return null;
  try { return new URL(link.url).pathname.split('/').filter(Boolean)[0] || null; } catch { return null; }
}

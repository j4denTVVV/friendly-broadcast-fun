import type { SocialLink } from '@/config/prison';
export const PUBLIC_ORIGIN = 'https://prisonstream.com';
export type PublicGuest = {
  file: string; slug: string; name: string; username: string; bio: string;
  image: string | null; socials: SocialLink[]; location: string | null;
  background: string; categories: string[]; streamingHistory: string; highlights: string;
};
export function guestSlug(file: string, name: string) {
  return `${file}-${name.toLowerCase().replace(/£/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'creator'}`;
}
export function twitchLogin(socials: SocialLink[]): string | null {
  for (const social of socials) {
    try {
      const url = new URL(social.url);
      if (url.protocol !== 'https:' || !['twitch.tv', 'www.twitch.tv'].includes(url.hostname)) continue;
      const match = /^\/([a-z0-9_]{1,25})\/?$/i.exec(url.pathname);
      if (match?.[1] && !['videos','directory','downloads','settings','subscriptions'].includes(match[1].toLowerCase())) return match[1].toLowerCase();
    } catch { /* invalid links are not channels */ }
  }
  return null;
}
export function liveGuestFiles(guests: PublicGuest[], streams: { user_login: string; type: string }[]) {
  const live = new Set(streams.filter(s => s.type === 'live').map(s => s.user_login.toLowerCase()));
  return guests.filter(g => { const login = twitchLogin(g.socials); return login !== null && live.has(login); }).map(g => g.file);
}
export function normalizeGuess(value: string) { return value.toLowerCase().replace(/[^a-z0-9]/g, ''); }
export const SPIN_LIMIT = 3;
export const SPIN_WINDOW = 2 * 60 * 60 * 1000;
export function eligibleSpinFiles(files: string[], unsealed: string[]) { return files.filter(file => !unsealed.includes(file)); }
export function remainingSpins(times: number[], now: number) { return Math.max(0, SPIN_LIMIT - times.filter(t => t > now - SPIN_WINDOW && t <= now).length); }
export const WELCOME_COUNT = 3;
/** Picks up to `count` distinct files from the pool, never ones the visitor already holds. */
export function pickWelcomeFiles(pool: string[], held: string[], count = WELCOME_COUNT, rand: () => number = Math.random) {
  const open = pool.filter(f => !held.includes(f)); const out: string[] = [];
  while (out.length < count && open.length) out.push(open.splice(Math.floor(rand() * open.length), 1)[0]!);
  return out;
}

import { useSession } from '@tanstack/react-start/server';
import { getAdminSession } from './admin-session.server';
import { roster } from '@/config/roster-data.server';
import { readPublicGuests } from './guests.server';
import { pickWelcomeFiles, eligibleSpinFiles, normalizeGuess, remainingSpins, SPIN_WINDOW } from './guests';
import type { RosterEntry } from '@/config/prison';
type Discovery = { files?: string[]; spins?: number[]; welcomed?: boolean };
async function discoverySession() {
  const password = process.env['SESSION_SECRET'];
  if (!password) throw new Error('Discovery service unavailable');
  return useSession<Discovery>({ password, name: 'ps-discovery', maxAge: 60*60*24*365, cookie: { httpOnly: true, secure: true, sameSite: 'lax', path: '/' } });
}
async function source() {
  const guests = await readPublicGuests();
  // Privileged access is required only here to evaluate private participation.
  const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
  const { data: presence, error } = await supabaseAdmin.from('guest_presence').select('file,inside');
  if (error) throw new Error(error.message);
  const { data: edits, error: editError } = await supabaseAdmin.from('guests').select('file,aliases,clearance').eq('published',true).eq('deleted',false);
  if (editError) throw new Error(editError.message);
  return { guests, inside: new Set((presence ?? []).filter(p => p.inside).map(p => p.file)), edits: edits ?? [] };
}
export async function mysteryState() {
  const [{ guests, inside, edits }, session, admin] = await Promise.all([source(),discoverySession(),getAdminSession()]);
  const isPublic = (file: string) => (edits.find(e => e.file === file)?.clearance ?? roster.find(r => r.file === file)?.clearance) === 'REVEALED';
  const files = session.data.files ?? []; const isAdmin = admin.data.unlocked === true;
  const entries: RosterEntry[] = guests.map(g => isAdmin || isPublic(g.file) || (files.includes(g.file) && inside.has(g.file))
    ? { file: g.file, name: g.name, bio: g.bio, ...(g.image ? { image: g.image } : {}), socials: g.socials, revealed: true, status: 'FILE UNSEALED' }
    : { file: g.file, revealed: false });
  return { entries, admin: isAdmin, spinsLeft: remainingSpins(session.data.spins ?? [],Date.now()) };
}
export async function guessCreator(query: string) {
  const { guests, inside, edits } = await source();
  const q = normalizeGuess(query);
  const guest = guests.find(g => {
    const aliases = edits.find(e => e.file === g.file)?.aliases.split(',') ?? roster.find(r => r.file === g.file)?.aliases ?? [];
    return [g.name,g.username,...aliases].some(name => normalizeGuess(name) === q);
  });
  const clearance = edits.find(e => e.file === guest?.file)?.clearance ?? roster.find(r => r.file === guest?.file)?.clearance;
  if (!guest || !inside.has(guest.file) || clearance === 'CLASSIFIED') return { matched: false as const };
  const session = await discoverySession();
  await session.update({ files: [...new Set([...(session.data.files ?? []),guest.file])] });
  return { matched: true as const, entry: (await mysteryState()).entries.find(e => e.file === guest.file) };
}
export async function spinCreator() {
  const session = await discoverySession(); const now = Date.now();
  if (remainingSpins(session.data.spins ?? [],now) === 0) return { error: 'All 3 spins used. Try again when your two-hour window renews.' };
  const { guests, inside, edits } = await source();
  const available = guests.filter(g => inside.has(g.file) && (edits.find(e => e.file === g.file)?.clearance ?? roster.find(r => r.file === g.file)?.clearance) !== 'CLASSIFIED' && (edits.find(e => e.file === g.file)?.clearance ?? roster.find(r => r.file === g.file)?.clearance) !== 'REVEALED');
  const pool = eligibleSpinFiles(available.map(g => g.file),session.data.files ?? []);
  const file = pool[Math.floor(Math.random()*pool.length)];
  if (!file) return { error: 'No hidden files left to unseal.' };
  await session.update({ files: [...(session.data.files ?? []),file], spins: [...(session.data.spins ?? []).filter(t => t > now-SPIN_WINDOW),now] });
  const state = await mysteryState();
  return { entry: state.entries.find(e => e.file === file), spinsLeft: state.spinsLeft };
}
/** First visit only: unseals 3 random inside files the visitor keeps. */
export async function claimWelcome() {
  const session = await discoverySession();
  if (session.data.welcomed) return { entries: [] as RosterEntry[] };
  const { guests, inside, edits } = await source();
  const pool = guests.filter(g => inside.has(g.file) && (edits.find(e => e.file === g.file)?.clearance ?? roster.find(r => r.file === g.file)?.clearance) !== 'CLASSIFIED' && (edits.find(e => e.file === g.file)?.clearance ?? roster.find(r => r.file === g.file)?.clearance) !== 'REVEALED').map(g => g.file);
  const held = session.data.files ?? [];
  const picked = pickWelcomeFiles(pool, held);
  await session.update({ ...session.data, files: [...held, ...picked], welcomed: true });
  const state = await mysteryState();
  return { entries: state.entries.filter(e => picked.includes(e.file)) };
}

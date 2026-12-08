import { createServerFn } from '@tanstack/react-start';
import { queryOptions } from '@tanstack/react-query';
import { liveGuestFiles, twitchLogin } from './guests';
export const listPublicGuests = createServerFn({ method: 'GET' }).handler(async () => {
  const { readPublicGuests } = await import('./guests.server');
  return readPublicGuests();
});
export const guestsQueryOptions = queryOptions({ queryKey: ['public-guests'], queryFn: () => listPublicGuests(), staleTime: 30_000 });
export const getTwitchLive = createServerFn({ method: 'GET' }).handler(async () => {
  const { readPublicGuests } = await import('./guests.server');
  const guests = await readPublicGuests();
  const apiKey = process.env['TWITCH_API_KEY']; const lovableKey = process.env['LOVABLE_API_KEY'];
  if (!apiKey || !lovableKey) return { files: [] as string[], available: false };
  const channels = [...new Set(guests.map(g => twitchLogin(g.socials)).filter((s): s is string => s !== null))];
  const streams: { user_login: string; type: string }[] = [];
  for (let i=0; i<channels.length; i+=100) {
    const query = new URLSearchParams({ first: '100' });
    channels.slice(i,i+100).forEach(c => query.append('user_login',c));
    const response = await fetch(`https://connector-gateway.lovable.dev/twitch/streams?${query}`, {
      headers: { Authorization: `Bearer ${lovableKey}`, 'X-Connection-Api-Key': apiKey },
    });
    if (!response.ok) {
      const body = await response.text();
      console.error(`Twitch live check failed [${response.status}]: ${body}`);
      return { files: [] as string[], available: false, status: response.status, error: body };
    }
    const data = await response.json() as { data: { user_login: string; type: string }[] };
    streams.push(...data.data);
  }
  return { files: liveGuestFiles(guests,streams), available: true };
});
export const twitchQueryOptions = queryOptions({ queryKey: ['twitch-live-guests'], queryFn: () => getTwitchLive(), staleTime: 60_000, refetchInterval: 60_000 });

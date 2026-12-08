import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { Search } from 'lucide-react';
import { guestsQueryOptions, twitchQueryOptions } from '@/lib/guests.functions';
import { PUBLIC_ORIGIN } from '@/lib/guests';
import { PageShell } from '@/components/prison/PageShell';
import { GuestCard, GuestError, GuestNotFound } from '@/components/prison/GuestDirectory';
export const Route = createFileRoute('/guests/')({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>) => ({ q: typeof s['q'] === 'string' ? s['q'] : '', platform: typeof s['platform'] === 'string' ? s['platform'] : '', category: typeof s['category'] === 'string' ? s['category'] : '' }),
  loader: ({ context }) => context.queryClient.ensureQueryData(guestsQueryOptions),
  head: () => ({ meta: [
    { title: 'The Guests — Prison Stream Creator Directory' },
    { name: 'description', content: 'Meet the creators featured on Prison Stream. Explore their biographies, content and social channels in The Guests directory.' },
    { property: 'og:title', content: 'The Guests — Prison Stream' },
    { property: 'og:description', content: 'Discover the creators, stories and channels behind Prison Stream.' },
    { property: 'og:type', content: 'website' }, { property: 'og:url', content: `${PUBLIC_ORIGIN}/guests` }, { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: `${PUBLIC_ORIGIN}/guests` }] }),
  component: GuestsPage, errorComponent: GuestError, notFoundComponent: GuestNotFound,
});
function GuestsPage() {
  const { data: guests } = useSuspenseQuery(guestsQueryOptions);
  const { data: live } = useQuery(twitchQueryOptions);
  const { q, platform, category } = Route.useSearch(); const navigate = useNavigate();
  const platforms = [...new Set(guests.flatMap(g => g.socials.map(s => s.platform)))].sort();
  const categories = [...new Set(guests.flatMap(g => g.categories))].sort();
  const filtered = guests.filter(g => `${g.name} ${g.username} ${g.bio}`.toLowerCase().includes(q.toLowerCase()) && (!platform || g.socials.some(s => s.platform === platform)) && (!category || g.categories.includes(category)));
  const update = (key: 'q' | 'platform' | 'category', value: string) => { void navigate({ to: '/guests', search: { q, platform, category, [key]: value }, replace: true, resetScroll: false }); };
  return <PageShell kicker="Prison Stream / Creator directory" title="The Guests" subtitle="The creators. The personalities. The stories behind Prison Stream.">
    <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4"><p className="font-mono text-[11px] uppercase text-muted-foreground">{guests.length} creator profiles</p><Link to="/roster" className="font-mono text-[11px] uppercase text-rust">Who's inside? →</Link></div>
    <div className="mb-8 grid gap-4 sm:grid-cols-[minmax(0,1fr)_200px_200px]">
      <label className="relative"><span className="sr-only">Search guests</span><Search className="absolute left-4 top-4 h-4 w-4 text-muted-foreground" /><input className="field-input pl-11" placeholder="Search creators…" value={q} onChange={e => update('q',e.target.value)} /></label>
      <label><span className="sr-only">Filter by platform</span><select className="field-input" value={platform} onChange={e => update('platform',e.target.value)}><option value="">All platforms</option>{platforms.map(p => <option key={p}>{p}</option>)}</select></label>
      <label><span className="sr-only">Filter by category</span><select className="field-input" value={category} onChange={e => update('category',e.target.value)}><option value="">All categories</option>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
    </div>
    <p className="mb-5 font-mono text-[10px] uppercase text-muted-foreground">{filtered.length} profiles</p>
    {filtered.length ? <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map(g => <GuestCard key={g.file} guest={g} live={live?.available === true && live.files.includes(g.file)} />)}</div> : <p role="status" className="border-y border-border py-16 text-center text-muted-foreground">No creators match your search.</p>}
  </PageShell>;
}

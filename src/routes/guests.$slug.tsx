import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useQuery, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowUpRight, UserRound, MapPin } from 'lucide-react';
import { guestsQueryOptions, twitchQueryOptions } from '@/lib/guests.functions';
import { PUBLIC_ORIGIN } from '@/lib/guests';
import { GuestError, GuestNotFound, LiveBadge } from '@/components/prison/GuestDirectory';
export const Route = createFileRoute('/guests/$slug')({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const guests = await context.queryClient.ensureQueryData(guestsQueryOptions);
    const guest = guests.find(g => g.slug === params.slug); if (!guest) throw notFound(); return guest;
  },
  head: ({ loaderData: guest }) => {
    if (!guest) return { meta: [{ title: 'Guest unavailable — Prison Stream' }, { name: 'robots', content: 'noindex' }, { name: 'description', content: 'This Prison Stream creator profile is unavailable.' }, { property: 'og:title', content: 'Guest unavailable — Prison Stream' }, { property: 'og:description', content: 'Creator profile unavailable.' }, { property: 'og:type', content: 'profile' }, { name: 'twitter:card', content: 'summary' }] };
    const title = `${guest.name} (@${guest.username}) — Prison Stream`;
    const description = guest.bio ? guest.bio.slice(0,157) + (guest.bio.length > 157 ? '…' : '') : `${guest.name}'s public creator profile and social channels on Prison Stream.`;
    const url = `${PUBLIC_ORIGIN}/guests/${guest.slug}`;
    return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'profile' }, { property: 'og:url', content: url }, { name: 'twitter:card', content: 'summary_large_image' },
      ...(guest.image?.startsWith('https://') ? [{ property: 'og:image', content: guest.image }, { name: 'twitter:image', content: guest.image }] : [])], links: [{ rel: 'canonical', href: url }],
      scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': guest.file === '003' ? 'Organization' : 'Person', name: guest.name, alternateName: guest.username, url, ...(guest.bio ? { description: guest.bio } : {}), sameAs: guest.socials.map(s => s.url), ...(guest.location ? { homeLocation: { '@type': 'Place', name: guest.location } } : {}) }).replace(/</g,'\\u003c') }],
    };
  },
  component: GuestProfile, errorComponent: GuestError, notFoundComponent: GuestNotFound,
});
function GuestProfile() {
  const { slug } = Route.useParams(); const { data: guests } = useSuspenseQuery(guestsQueryOptions);
  const guest = guests.find(g => g.slug === slug); const { data: live } = useQuery(twitchQueryOptions);
  if (!guest) return <GuestNotFound />;
  const details = [['Background',guest.background],['Streaming history',guest.streamingHistory],['Collaborations & highlights',guest.highlights]].filter(([,text]) => text);
  return <div className="page-shell">
    <div className="border-b border-border px-4 py-6 sm:px-6"><div className="mx-auto max-w-[90rem]"><Link to="/guests" search={{ q:'',platform:'',category:'' }} className="inline-flex items-center gap-2 font-mono text-[11px] uppercase text-muted-foreground hover:text-rust"><ArrowLeft className="h-4 w-4" /> The Guests</Link></div></div>
    <section className="mx-auto grid max-w-[90rem] gap-10 px-4 py-10 sm:px-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16 md:py-16">
      <div className="cine-rise relative aspect-[3/4] self-start overflow-hidden border border-border bg-card">{guest.image ? <img src={guest.image} alt={guest.name} className="h-full w-full object-cover" fetchPriority="high" /> : <div className="flex h-full items-center justify-center"><UserRound className="h-24 w-24 text-muted-foreground" /></div>}<span className="absolute bottom-4 left-4 border border-border bg-background/90 px-3 py-2 font-mono text-xs text-muted-foreground">PRISON STREAM / {guest.file}</span></div>
      <div className="cine-rise cine-d1 min-w-0"><div className="flex items-center gap-4"><p className="label-mono text-rust">Creator profile / {guest.file}</p>{live?.available && live.files.includes(guest.file) ? <LiveBadge /> : null}</div>
        <h1 className="mt-6 break-words font-display text-5xl uppercase leading-none sm:text-7xl">{guest.name}</h1><p className="mt-4 break-all font-mono text-sm text-rust">@{guest.username}</p>
        {guest.location ? <p className="mt-5 flex items-center gap-2 text-muted-foreground"><MapPin className="h-4 w-4" />{guest.location}</p> : null}
        {guest.bio ? <div className="mt-8 space-y-5 border-t border-border pt-8 text-lg leading-relaxed text-muted-foreground">{guest.bio.split(/\n+/).filter(Boolean).map((p,i) => <p key={i}>{p}</p>)}</div> : null}
        {guest.categories.length ? <div className="mt-6 flex flex-wrap gap-2">{guest.categories.map(c => <span key={c} className="border border-border px-3 py-1 font-mono text-[10px] uppercase text-muted-foreground">{c}</span>)}</div> : null}
        {details.map(([label,text]) => <section key={label} className="mt-8 border-t border-border pt-6"><h2 className="font-display text-2xl uppercase">{label}</h2><p className="mt-3 whitespace-pre-line text-lg leading-relaxed text-muted-foreground">{text}</p></section>)}
        {guest.socials.length ? <section className="mt-10 border-t border-border pt-6"><h2 className="font-display text-2xl uppercase">Social channels</h2><ul className="mt-4 grid gap-2 sm:grid-cols-2">{guest.socials.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border border-border px-4 py-3 font-mono text-xs uppercase transition-colors hover:border-rust hover:text-rust">{s.platform}<ArrowUpRight className="h-4 w-4" /></a></li>)}</ul></section> : null}
      </div>
    </section>
  </div>;
}

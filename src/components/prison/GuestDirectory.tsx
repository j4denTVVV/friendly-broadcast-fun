import { Link, useRouter, type ErrorComponentProps } from '@tanstack/react-router';
import { UserRound, ArrowUpRight, Radio } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { PublicGuest } from '@/lib/guests';
export function GuestError({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  return <div className="page-shell px-6 py-32"><h1 className="font-display text-4xl">Guest records unavailable</h1><p role="alert" className="mt-4 text-muted-foreground">{error instanceof Error ? error.message : 'Please try again.'}</p><Button variant="outline" className="mt-6" onClick={async () => { await router.invalidate(); reset(); }}>Try again</Button></div>;
}
export function GuestNotFound() {
  return <div className="page-shell px-6 py-32"><h1 className="font-display text-4xl">Guest not found</h1><Link to="/guests" search={{ q: '', platform: '', category: '' }} className="mt-6 inline-flex text-rust">Back to The Guests →</Link></div>;
}
export function LiveBadge() {
  return <span aria-label="Live on Twitch" className="inline-flex shrink-0 items-center gap-1.5 border border-success/50 bg-background/90 px-2 py-1 font-mono text-[10px] text-success"><Radio className="h-3 w-3" /> LIVE</span>;
}
export function GuestCard({ guest, live }: { guest: PublicGuest; live: boolean }) {
  return <article className="group overflow-hidden border border-border bg-card transition-colors duration-300 hover:border-rust">
    <Link to="/guests/$slug" params={{ slug: guest.slug }} className="relative block aspect-[4/5] overflow-hidden bg-muted" aria-label={`View ${guest.name}`}>
      {guest.image ? <img src={guest.image} alt={guest.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" /> : <div className="flex h-full items-center justify-center"><UserRound className="h-16 w-16 text-muted-foreground" /></div>}
      <span className="absolute left-3 top-3 border border-border bg-background/90 px-2 py-1 font-mono text-[10px] text-muted-foreground">PS / {guest.file}</span>
      {live ? <span className="absolute right-3 top-3"><LiveBadge /></span> : null}
      <span className="absolute bottom-3 right-3 border border-border bg-background p-2 text-rust"><ArrowUpRight className="h-5 w-5" /></span>
    </Link>
    <div className="p-5"><Link to="/guests/$slug" params={{ slug: guest.slug }} className="block"><h2 className="break-words font-display text-3xl uppercase leading-tight">{guest.name}</h2><p className="mt-1 break-all font-mono text-[11px] text-rust">@{guest.username}</p></Link>
      {guest.bio ? <p className="mt-4 line-clamp-3 text-base leading-relaxed text-muted-foreground">{guest.bio}</p> : null}
      <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 border-t border-border pt-3 font-mono text-[9px] uppercase text-muted-foreground">{[...new Set(guest.socials.map(s => s.platform))].slice(0,4).map(p => <span key={p}>{p}</span>)}</div>
    </div>
  </article>;
}

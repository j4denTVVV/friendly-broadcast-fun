import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { claimWelcomeMystery, getMystery } from "@/lib/mystery.functions";
import { setGuestEntries } from "@/lib/roster";
import type { RosterEntry } from "@/config/prison";
import { Confetti } from "./Confetti";
import { Button } from "@/components/ui/button";

/** First-visit gift: three random sealed files pop open and stay unlocked for this visitor. */
export function WelcomeDrop() {
  const claim = useServerFn(claimWelcomeMystery); const load = useServerFn(getMystery);
  const [entries, setEntries] = useState<RosterEntry[]>([]);
  useEffect(() => {
    let alive = true;
    const t = window.setTimeout(() => {
      void claim({}).then(async (r) => {
        if (!alive || r.entries.length === 0) return;
        setEntries(r.entries);
        const state = await load({}); setGuestEntries(state.entries);
      }).catch(console.error);
    }, 1800);
    return () => { alive = false; clearTimeout(t); };
  }, [claim, load]);
  if (entries.length === 0) return null;
  return (
    <div role="dialog" aria-label="Your unlocked files" className="drop-backdrop fixed inset-0 z-[95] flex items-center justify-center bg-background/85 p-4 backdrop-blur-sm">
      <Confetti count={70} />
      <div className="w-full max-w-4xl text-center">
        <p className="label-mono text-signal">Intake gift // {entries.length} files released</p>
        <h2 className="mt-3 font-display text-4xl uppercase sm:text-6xl">You got <span className="text-signal">{entries.length}</span> files</h2>
        <p className="mx-auto mt-3 max-w-md font-mono text-xs uppercase text-muted-foreground">These are yours to keep. Every other file stays sealed.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {entries.map((e, i) => (
            <div key={e.file} className="drop-card border-2 border-border bg-card p-3 text-left" style={{ animationDelay: `${0.25 + i * 0.35}s` }}>
              <div className="aspect-[4/5] overflow-hidden bg-muted">{e.image ? <img src={e.image} alt={e.name ?? ""} className="size-full object-cover" /> : <div className="flex size-full items-center justify-center font-display text-5xl text-muted-foreground">{e.name?.[0]}</div>}</div>
              <p className="mt-3 font-mono text-[10px] uppercase text-signal">File {e.file}</p>
              <p className="font-display text-2xl uppercase">{e.name}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild className="ps-button ps-button-primary rounded-none"><Link to="/roster" onClick={() => setEntries([])}>See who's inside</Link></Button>
          <Button variant="outline" className="rounded-none" onClick={() => setEntries([])}>Keep them</Button>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { getMystery } from "./mystery.functions";
import { setGuestEntries } from "./roster";
/** Personal mystery state comes from signed server cookies, never the public directory. */
export function useLiveGuests() {
  const [version,setVersion] = useState(0); const load = useServerFn(getMystery);
  useEffect(() => {
    let alive = true;
    const refresh = async () => { const data = await load({}); if (alive) { setGuestEntries(data.entries); setVersion(v => v+1); } };
    void refresh().catch(console.error);
    const timer = setInterval(() => void refresh().catch(console.error),60_000);
    return () => { alive = false; clearInterval(timer); };
  },[load]);
  return version;
}

import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
export const getMystery = createServerFn({ method: 'POST' }).handler(async () => {
  const { mysteryState } = await import('./mystery.server'); return mysteryState();
});
export const guessMystery = createServerFn({ method: 'POST' }).inputValidator(z.object({ query: z.string().trim().min(1).max(100) })).handler(async ({ data }) => {
  const { guessCreator } = await import('./mystery.server'); return guessCreator(data.query);
});
export const spinMystery = createServerFn({ method: 'POST' }).handler(async () => {
  const { spinCreator } = await import('./mystery.server'); return spinCreator();
});
export const claimWelcomeMystery = createServerFn({ method: 'POST' }).handler(async () => {
  const { claimWelcome } = await import('./mystery.server'); return claimWelcome();
});

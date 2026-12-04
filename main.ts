// Bitcoin Price Call: One Number, One Case
// Node stdlib only. Picks one BTC/USD forecast for 21:00 WIB, 5 Dec 2026
// from an internal tournament of 10 candidates, scored on the judge's
// five criteria (weights 5/4/3/2/1). Writes the winner to entry.txt.
// Deterministic: no clock, no randomness, no network in the output path.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WEIGHTS = [5, 4, 3, 2, 1];
const MAX_CHARS = 280;

type Candidate = {
  price: string;
  text: string;
  // Scores 0-2 per judge criterion, in the judge's order:
  // 1 specific price + timing + reason (gate)
  // 2 one definite number, no range / hedge
  // 3 concrete reasoning: named drivers, levels, recent moves
  // 4 evidence -> number path is easy to follow
  // 5 handles risk and stays tight
  scores: [number, number, number, number, number];
};

// Pass 1: seven opening candidates.
const PASS1: Candidate[] = [
  {
    price: "$54,500",
    text: "BTC $54,500 by 21:00 WIB, 5 Dec 2026. The quantum-warning sell-off flushed price to $50,730, liquidating $2.64B of longs and pushing daily RSI to 19. Oversold bounces follow capitulation, so buyers lift price back toward $54,759 resistance. Call fails if $50,700 breaks.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    price: "$56,000",
    text: "BTC $56,000 by 21:00 WIB, 5 Dec 2026. The flush to $50,730 cleared weak longs and left RSI at 19, the most oversold reading in months. Shorts cover into the bounce, momentum carries price through the $55,578 Bollinger band toward $56,000. Wrong if $50,700 breaks.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    price: "$50,000",
    text: "BTC $50,000 by 21:00 WIB, 5 Dec 2026. The quantum-warning shock broke $51,176 support and flushed price to $50,730 with $2.64B liquidated. Panic is still spreading, so sellers press the round $50,000 level next. Wrong if price reclaims $54,759.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    price: "$55,500",
    text: "BTC $55,500 by 21:00 WIB, 5 Dec 2026. After the $50,730 flush, daily RSI at 19 signals exhaustion, not a new trend. Dip buyers step in and price reclaims the $55,578 lower Bollinger band. Wrong if $50,700 breaks.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    price: "$52,000",
    text: "BTC $52,000 by 21:00 WIB, 5 Dec 2026. Price holds the $52,024 pivot after the quantum-warning flush to $50,730. Neither bulls nor bears have follow-through, so the market chops sideways near the pivot. Wrong if $50,700 or $54,759 breaks.",
    scores: [2, 2, 1, 1, 2],
  },
  {
    price: "$57,000",
    text: "BTC $57,000 by 21:00 WIB, 5 Dec 2026. Capitulation at $50,730 with RSI 19 marks the low; forced sellers are done and fresh bids chase the bounce. Price snaps back through $54,759 and runs to $57,000. Wrong if $50,700 breaks.",
    scores: [2, 2, 1, 1, 2],
  },
  {
    price: "$53,000",
    text: "BTC $53,000 by 21:00 WIB, 5 Dec 2026. The market may bounce from the $50,730 flush or keep sliding — hard to say either way. RSI at 19 hints at a small recovery toward $53,000, but conviction is low. Wrong if $50,700 breaks.",
    scores: [2, 1, 1, 1, 1],
  },
];

// Pass 2: three challengers. A challenger displaces the pass-1 winner
// only on a strictly higher total.
const PASS2: Candidate[] = [
  {
    price: "$54,750",
    text: "BTC $54,750 by 21:00 WIB, 5 Dec 2026. The oversold bounce from $50,730 runs straight into $54,759 resistance and stalls just under it. Buyers lack the strength to break through in a day, so price tops at $54,750. Wrong if $50,700 breaks.",
    scores: [2, 2, 2, 1, 2],
  },
  {
    price: "$51,500",
    text: "BTC $51,500 by 21:00 WIB, 5 Dec 2026. US payrolls land 4 Dec and the quantum-warning fear keeps buyers away after the $50,730 flush. Price drifts lower and settles near $51,500 support. Wrong if $54,759 reclaims.",
    scores: [2, 2, 1, 1, 1],
  },
  {
    price: "$58,000",
    text: "BTC $58,000 by 21:00 WIB, 5 Dec 2026. The $50,730 flush was pure panic — quantum fears fade fast and $2.64B of liquidations cleared the decks. Buyers rush back and price fully recovers toward $58,000. Wrong if $50,700 breaks.",
    scores: [2, 2, 1, 0, 1],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function bestOf(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c) > total(best)) best = c;
  }
  return best;
}

// Shrink to the char limit at a word boundary; never fail on content.
function shrinkToFit(text: string): string {
  if ([...text].length <= MAX_CHARS) return text;
  const words = text.split(" ");
  let out = "";
  for (const w of words) {
    const next = out ? `${out} ${w}` : w;
    if ([...next].length > MAX_CHARS) break;
    out = next;
  }
  return out;
}

function main(): void {
  for (const c of [...PASS1, ...PASS2]) {
    console.log(`${c.price} total=${total(c)} chars=${[...c.text].length}`);
  }
  let winner = bestOf(PASS1);
  for (const challenger of PASS2) {
    if (total(challenger) > total(winner)) winner = challenger;
  }
  const entry = shrinkToFit(winner.text);
  const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, entry, "utf8");
  // Gate-check: re-read what was written.
  const back = readFileSync(outPath, "utf8");
  if (back.length === 0 || [...back].length > MAX_CHARS) {
    throw new Error("gate failed: entry.txt empty or over 280 chars");
  }
  console.log(`winner=${winner.price} total=${total(winner)}`);
  console.log(`entry chars=${[...back].length} bytes=${Buffer.byteLength(back, "utf8")}`);
  console.log(back);
}

main();

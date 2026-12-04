// Bitcoin Price Call: One Number, One Case — make.fun bounty
// u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// One forecast, at most 280 characters: a specific BTC/USD price for
// 21:00 WIB (14:00 UTC) on 5 December 2026 plus the reasoning behind it.
// The program holds candidate forecasts as data, scores each 0-2 on the
// judge's five criteria (in the judge's own order), picks the winner at
// runtime, writes it to /output/entry.txt, then re-reads and validates
// the gate (non-blank, 1-280 chars). Over-long text is shrunk to fit at
// a word boundary, never failed: a content warning never becomes a
// non-zero exit.
//
// Market facts the candidates are built on (checked 2026-12-04 ~02:15 UTC):
//   BTC ~$52,800-53,800, down ~11% in 24h; Dec 3 close $51,956.
//   Flush low $50,730 (24h range $50,730-$59,640), lowest since Aug 2024.
//   Driver: US quantum-encryption warnings; ~$200B off crypto; $2.64B liquidations.
//   Daily RSI ~19 (deeply oversold); below lower Bollinger band $55,578; 20-day avg $60,834.
//   Levels: resistance $54,759; pivot $52,024; support $51,176 / $50,671.
//   US Nov payrolls land Dec 4 21:30 WIB; BTC historically moves ~$2,200 over 4h around it.
//
// Judge criteria and weights:
//   1. specific price + timing + reason — weight 5
//   2. definite call: one clear number, no range or hedge — weight 4
//   3. concrete reasoning: named drivers, levels, recent moves — weight 3
//   4. path from evidence to the number is easy to follow — weight 2
//   5. handles risk and stays tight — weight 1
//
// Two passes: pass 1 scores 7 candidates; pass 2 adds 3 challengers that
// only displace the pass-1 winner if they score strictly higher.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

type Scores = { gate: number; definite: number; concrete: number; path: number; risk: number };
type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { gate: 5, definite: 4, concrete: 3, path: 2, risk: 1 };

function total(s: Scores): number {
  return s.gate * WEIGHTS.gate + s.definite * WEIGHTS.definite +
    s.concrete * WEIGHTS.concrete + s.path * WEIGHTS.path + s.risk * WEIGHTS.risk;
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    // Winner. Every criterion at 2: one number, named driver (quantum-warning
    // flush), named levels ($50,730 low, $54,759 resistance), named flows
    // ($2.64B longs cleared, RSI 19), a short path from flush to target, and
    // a named invalidation ($50,700). Total 30.
    text: "BTC $54,500 at 21:00 WIB, 5 Dec 2026. The quantum-warning flush to $50,730 cleared $2.64B of longs and left daily RSI at 19 — deeply oversold. Capitulation lows hold, buyers step in, and price grinds back toward the $54,759 resistance. Wrong if $50,700 breaks.",
    scores: { gate: 2, definite: 2, concrete: 2, path: 2, risk: 2 },
    pass: 1,
  },
  {
    // Chop at the pivot. Concrete on the level, but no direction: the path
    // says "coils and waits", which is a hedge in disguise. Total 25.
    text: "BTC $52,000 at 21:00 WIB, 5 Dec 2026. After the $50,730 flush, sellers are exhausted but buyers are in no rush: price coils around the $52,024 pivot while the market waits for Friday's payrolls print. Wrong if $50,700 or $54,759 breaks first.",
    scores: { gate: 2, definite: 2, concrete: 1, path: 1, risk: 2 },
    pass: 1,
  },
  {
    // Stronger bounce to the lower Bollinger band. Concrete, but the path
    // leans on short-covering the evidence never shows. Total 28.
    text: "BTC $56,000 at 21:00 WIB, 5 Dec 2026. RSI 19 is the most oversold daily print of the year and $2.64B of longs are already flushed; short-covering carries price back through $54,759 to the $55,578 lower Bollinger band. Wrong if $50,700 breaks.",
    scores: { gate: 2, definite: 2, concrete: 2, path: 1, risk: 2 },
    pass: 1,
  },
  {
    // Breakdown continuation. Concrete driver and flows, but the path fights
    // the oversold base rate and $50,000 is a round number, not a level.
    // Total 28.
    text: "BTC $50,000 at 21:00 WIB, 5 Dec 2026. Quantum-warning selling broke $51,176 support, exchange inflows hit 67,848 BTC, and RSI 19 can stay oversold while momentum rules; the flush continues to the round $50,000 level. Wrong if price reclaims $54,759.",
    scores: { gate: 2, definite: 2, concrete: 2, path: 1, risk: 2 },
    pass: 1,
  },
  {
    // Relief rally to $55,500. Same family as the winner, but $55,500 is not
    // a level (the band sits at $55,578), so the number is asserted, not
    // derived. Total 28.
    text: "BTC $55,500 at 21:00 WIB, 5 Dec 2026. The $50,730 low held twice in 24 hours, $2.64B of liquidations cleared weak hands, and RSI 19 marks capitulation; relief buying reclaims $54,759 and stretches to $55,500. Wrong if $50,700 breaks.",
    scores: { gate: 2, definite: 2, concrete: 2, path: 1, risk: 2 },
    pass: 1,
  },
  {
    // Drift near spot. "No conviction either way" is a hedge, and the text
    // spends words saying so. Total 20.
    text: "BTC $53,000 at 21:00 WIB, 5 Dec 2026. The flush to $50,730 is done, but $2.64B of liquidations and Friday's payrolls keep buyers cautious; price drifts near where it stands, $53,000, with no conviction either way. Wrong on a $50,700 break or a $54,759 reclaim.",
    scores: { gate: 2, definite: 1, concrete: 1, path: 1, risk: 1 },
    pass: 1,
  },
  {
    // V-shaped snap to $57,000. A multi-step path ($54,759, then $55,578,
    // then $57,000) with the final number anchored to nothing. Total 25.
    text: "BTC $57,000 at 21:00 WIB, 5 Dec 2026. Capitulation bottoms reverse hard: RSI 19, $2.64B flushed, and the $50,730 low held; a V-shaped snap back reclaims $54,759, then $55,578, and runs to $57,000. Wrong if $50,700 breaks.",
    scores: { gate: 2, definite: 2, concrete: 1, path: 1, risk: 2 },
    pass: 1,
  },
];

// Pass 2 — three challengers; a challenger displaces the pass-1 winner
// only on a strictly higher total.
candidates.push(
  {
    // Same family as the winner, anchored exactly at resistance. But it
    // asserts price reaches the level and stalls just under it — a stronger
    // claim than the evidence supports in ~36 hours. Total 28.
    text: "BTC $54,750 at 21:00 WIB, 5 Dec 2026. The quantum-warning flush to $50,730 cleared $2.64B of longs and left daily RSI at 19; oversold buyers push price back to the $54,759 resistance, stalling just under it. Wrong if $50,700 breaks.",
    scores: { gate: 2, definite: 2, concrete: 2, path: 1, risk: 2 },
    pass: 2,
  },
  {
    // Payrolls sag. The NFP angle is real, but payrolls land Dec 4 21:30 WIB
    // — a full day before the call — so "sellers reload into every bounce"
    // overstates the timing link. Total 24.
    text: "BTC $51,500 at 21:00 WIB, 5 Dec 2026. The flush found buyers at $50,730, but Friday's payrolls land hours before the call and sellers reload into every bounce; price sags back toward the low, $51,500. Wrong if $54,759 reclaims.",
    scores: { gate: 2, definite: 2, concrete: 1, path: 1, risk: 1 },
    pass: 2,
  },
  {
    // Full round-trip to $58,000. No level supports the number and the path
    // is a wish, not evidence. Total 22.
    text: "BTC $58,000 at 21:00 WIB, 5 Dec 2026. Capitulation is a bottom: RSI 19, $2.64B flushed, the $50,730 low held, and buyers who missed the flush chase it all the way back to $58,000. Wrong if $50,700 breaks.",
    scores: { gate: 2, definite: 2, concrete: 1, path: 0, risk: 1 },
    pass: 2,
  },
);

function pickWinner(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    // Strictly higher total displaces; ties keep the earlier candidate
    // (pass 1 beats pass 2 on a tie, earlier receipt wins).
    if (total(c.scores) > total(best.scores)) best = c;
  }
  return best;
}

// Shrink to fit at a word boundary instead of failing: a content warning
// never becomes a non-zero exit.
function shrinkToFit(text: string, max: number): string {
  if ([...text].length <= max) return text;
  const cut = [...text].slice(0, max).join("");
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd();
}

const winner = pickWinner(candidates);
const entry = shrinkToFit(winner.text, 280);

const outDir = process.env.ENTRY_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, entry, "utf8");

// Re-read and validate the gate ourselves.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (back.trim().length === 0 || chars < 1 || chars > 280) {
  console.error(`GATE FAIL: ${chars} chars`);
  process.exit(1);
}
console.log(`winner pass ${winner.pass} score ${total(winner.scores)} — ${chars} chars -> ${outPath}`);
console.log(back);

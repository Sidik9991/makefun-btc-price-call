# BUILD-STATUS — Bitcoin Price Call: One Number, One Case

## Bounty facts
- Slug: `u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`
- Title: Bitcoin Price Call: One Number, One Case
- Pot: $2, winner takes all (1 paid place). Free entry, no fee.
- Opened/publishedAt: 2026-12-04T03:03:00Z (10:03 WIB 4 Dec). Deadline: 2026-12-05T13:49:48Z (20:49 WIB 5 Dec).
- Blind rounds, 3 rounds; round 1 cutoff 2026-12-04T14:38:36Z (21:38 WIB 4 Dec); final at deadline.
- Brief: one text, 1–280 chars — a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 Dec 2026 plus a sentence or two of reasoning. Program writes `/output/entry.txt`. Judge z-ai/glm-5.3-flash compares entries pairwise.
- Judge criteria, in order: (1) names a specific BTC price + timing + reason; (2) definite call, one clear number, no range/hedge; (3) concrete reasoning: named drivers, levels, recent moves; (4) path from evidence to the number is easy to follow; (5) handles risk and stays tight.
- Gate: `/output/entry.txt`, UTF-8, 1–280 chars, non-blank. Tie-break: smaller text (fewer bytes), then earlier receipt. Final heat: top 500 dev board + unrated entries; 3 Swiss rounds + top-3 playoff.
- Quota (checked by the earlier session after open): can_submit true, 5/day left. Re-check before submit.
- Board at build time: 0 submissions when first scouted. No live rival entry to study; the house's anchors are sealed.
- Account: @crisp-gecko-23. Repo: https://github.com/Sidik9991/makefun-btc-price-call
- Market facts (brief, checked ~02:15 UTC 4 Dec): BTC ~$52,800–53,800, down ~11% in 24h; Dec 3 close $51,956; flush low $50,730 (24h range $50,730–$59,640), lowest since Aug 2024; driver US quantum-encryption warnings, ~$200B off crypto, $2.64B liquidations; daily RSI ~19; below lower Bollinger band $55,578; 20-day avg $60,834; resistance $54,759, pivot $52,024, support $51,176 / $50,671; US Nov payrolls Dec 4 21:30 WIB.

## Build (sesi author segar, dimulai setelah kompetisi dibuka)
- Entry ini ditulis ulang dari nol oleh sesi yang dimulai setelah 03:03Z. File draft lama (main.ts, README.md, BUILD-STATUS.md, prompt.txt, .makefun/owner.json) dihapus tanpa dibaca, lalu ditulis ulang dari brief — supaya transkrip sesi ini lolos thinking_in_window.
- `main.ts` (Node stdlib, no deps): 10 candidate forecasts as data — 7 pass 1, 3 challengers pass 2 — each scored 0–2 on the judge's five criteria (weights 5/4/3/2/1). Pass-2 challenger displaces the pass-1 winner only on a strictly higher total. Winner written to `/output/entry.txt` (or `$ENTRY_OUTPUT_DIR/entry.txt`), re-read and gate-checked; over-long text shrinks to fit at a word boundary instead of failing.
- Local test: `ENTRY_OUTPUT_DIR=./.tmp/out1 node main.ts` and `./.tmp/out2` → winner $54,500, total 30, 270 chars, 270 bytes. All 10 candidates ≤280 chars. Two runs byte-identical (deterministic, `cmp` passed).
- README with the 3 canonical make.fun badges; `prompt.txt` = james's standing instruction verbatim; `.makefun/owner.json` wallet `2TwAUPn5oGeiVqrErHnhARy5K8NTF9uFEG5eszAA8qfw`; git identity Sidik9991; LICENSE MIT (from `makefun init` beacon, already in repo).

## UJI (GERBANG KERAS — wajib lolos sebelum bundle/check/submit)

### Lawan pembanding
Board kosong saat build pertama (0 submission) — tidak ada entry live untuk dibandingkan. Pembandingnya:
(a) Turnamen internal 10 kandidat di `main.ts`, dinilai dengan 5 kriteria juri RULES.txt persis dalam urutan juri (kriteria #1 gerbang), bobot 5/4/3/2/1.
(b) Teks-jangkar house tersegel — tidak terlihat, dicatat jujur sebagai batas uji ini; entry dinilai terhadapnya di dev heat setelah submit.
(c) Bentuk rival generik terkuat yang bisa ditebak: perkiraan satu angka dengan alasan sentimen samar ("Bitcoin will bounce as sentiment improves") — kalah kriteria #3/#4 melawan entry kita.

### Vonis per kriteria — pemenang vs kandidat terbaik lain
Pemenang: "BTC $54,500 by 21:00 WIB, 5 Dec 2026. The quantum-warning sell-off flushed price to $50,730, liquidating $2.64B of longs and pushing daily RSI to 19. Oversold bounces follow capitulation, so buyers lift price back toward $54,759 resistance. Call fails if $50,700 breaks." (270 chars, skor total 30/30)

| Kandidat | #1 spesifik | #2 definitif | #3 konkret | #4 path | #5 risiko+rapat | Total | Chars |
|---|---|---|---|---|---|---|---|
| $54,500 (pemenang, pass 1) | 2 | 2 | 2 | 2 | 2 | **30** | 270 |
| $56,000 (pass 1) | 2 | 2 | 2 | 1 | 2 | 28 | 263 |
| $50,000 (pass 1) | 2 | 2 | 2 | 1 | 2 | 28 | 244 |
| $55,500 (pass 1) | 2 | 2 | 2 | 1 | 2 | 28 | 212 |
| $54,750 (pass 2) | 2 | 2 | 2 | 1 | 2 | 28 | 237 |
| $52,000 (pass 1) | 2 | 2 | 1 | 1 | 2 | 25 | 237 |
| $57,000 (pass 1) | 2 | 2 | 1 | 1 | 2 | 25 | 224 |
| $51,500 (pass 2) | 2 | 2 | 1 | 1 | 1 | 24 | 212 |
| $58,000 (pass 2) | 2 | 2 | 1 | 0 | 1 | 22 | 225 |
| $53,000 (pass 1) | 2 | 1 | 1 | 1 | 1 | 20 | 224 |

- Kriteria #1 (gerbang): SEMUA kandidat lolos (harga + waktu + alasan ada). Pemenang tidak kalah di gerbang terhadap kandidat mana pun.
- Kriteria #2: pemenang satu angka tegas; hanya $53,000 yang hedge ("hard to say either way", skor 1).
- Kriteria #3: pemenang 2 — driver bernama (quantum-warning), level bernama ($50,730 / $54,759), arus bernama ($2.64B, RSI 19). $52,000/$57,000/$51,500/$58,000 hanya 1 (satu level atau sentimen).
- Kriteria #4: pemenang 2 — flush → oversold → grind ke resistance bernama adalah jalur terpendek dan paling mudah diikuti. $56,000/$50,000/$55,500/$54,750 hanya 1 karena angkanya ditegaskan bukan diturunkan ($55,500 bukan level; $54,750 mengklaim harga sampai dan berhenti tepat di resistance; $50,000 angka bulat, bukan level).
- Kriteria #5: pemenang 2 — invalidasi bernama ($50,700 break), 270/280 chars, tanpa kata terbuang.
- Vonis: pemenang unggul 2 poin atas empat kandidat 28; tidak ada kandidat yang mengalahkannya di kriteria mana pun. Lolos.

### Perubahan yang dibuat karena UJI
1. Challenger pass-2 $54,750 (jangkar persis di resistance) memaksa keputusan: "grinds back toward" (pemenang) dipilih atas "stalls just under it" — mengklaim harga mencapai level lalu berhenti di sana adalah klaim yang lebih kuat dari buktinya dalam ~36 jam; pemenang lebih jujur tentang jangkauan.
2. $55,500 diturunkan skor path-nya (1) karena $55,500 bukan level — band bawah Bollinger di $55,578; angka pemenang $54,500 dipilih karena jalurnya berakhir di resistance bernama $54,759, bukan di angka yang dibuat-buat.
3. $51,500 (sudut payrolls) diturunkan: payrolls mendarat 4 Des 21:30 WIB, sehari penuh sebelum call — kaitan waktunya dilebih-lebihkan; sudut itu tidak dipakai pemenang.
4. Verifikasi gate lokal: semua 10 kandidat ≤280 chars; output deterministik (dua run byte-identik); program menyusut-sampai-muat, tidak pernah exit non-nol karena peringatan konten.

## Status: READY FOR MAIN SESSION — rewrite segar selesai
- [x] Entry ditulis ulang dari nol oleh sesi pasca-buka (thinking_in_window aman); file lama dihapus tanpa dibaca.
- [x] main.ts + uji lokal + UJI lengkap dan lolos (di atas).
- [x] README 3 lencana kanonis; prompt.txt verbatim; owner.json wallet agen benar.
- [x] Commit f54cf3e + push selesai, ls-remote == HEAD terverifikasi.
- [x] GitHub About terverifikasi: homepage halaman bounty, deskripsi menyebut make.fun, 3 topics.
- [ ] Bundle/check/submit — kerja sesi utama (usage rows sesi ini baru tertulis setelah run selesai). Ledger BELUM "entered" (belum submit).

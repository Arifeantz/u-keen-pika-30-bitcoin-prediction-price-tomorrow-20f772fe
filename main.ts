// Bitcoin Prediction Price Tomorrow — make.fun entry
// Writes one forecast to /output/entry.txt: a definite BTC price for the
// close of Saturday 6 December 2026, with the reasoning that produces it.
//
// Baseline (verified Fri 4 Dec 2026, ~08:30 UTC): BTC ~$50,174 (Binance) /
// ~$51,800 (Coinbase-CoinGecko). Dec 3 was a ~12% flush: open $58,935,
// high $59,640, low $50,855, close ~$51,956 — lowest since Aug 2024,
// ~$3.66B liquidations, driven by a US quantum-encryption warning from a
// federal agency plus big tech firms. Dec 4 opened $53,065, 24h range
// $50,923-$57,012.
//
// Key levels, from the flush range $59,640 - $50,855 = $8,785:
//   38.2% retracement = $50,855 + 0.382 x $8,785 = $54,210
//   50.0% retracement = $50,855 + 0.500 x $8,785 = $55,248
//   broken support turned resistance ~$57,300.
//
// The call is for the close of Sat 6 Dec 2026, the day after entries
// close (Fri 5 Dec 14:20 UTC).
//
// The call: the dead-cat bounce stalls under the 38.2% retrace ($54,210)
// and the close settles ~$300 below that level at $53,900 — a measured
// partial-retrace bounce capped below broken support, not the crowded
// $54,200-$56,800 "oversold bounce" cluster. Wrong if BTC closes above
// $54,210, which would put the retrace in play instead.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC closes Sat Dec 6 at $53,900. Dec 3's 12% flush ($59,640→$50,855, on the quantum-encryption warning) broke $57,300 support; the dead-cat bounce stalls under the 38.2% retrace of that flush, $54,210, and sellers hold it into the weekend. Wrong if BTC closes above $54,210.";

// The gate requires 1-280 UTF-8 characters; refuse to write anything
// outside it rather than emit an invalid entry.
if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(`forecast is ${FORECAST.length} chars, outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORECAST, "utf8");

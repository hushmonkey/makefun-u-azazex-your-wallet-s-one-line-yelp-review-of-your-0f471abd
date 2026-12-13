import { mkdirSync, writeFileSync } from "node:fs";

// Entry for u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd:
// a worn-out wallet's one-line Yelp review of its owner's spending.
const ENTRY = `★☆☆☆☆ One star for the owner who bought a $90 candle called "Rainy Cabin" at 2:13 a.m. and still pays $14.99 a month for a meditation app he has never opened.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", ENTRY + "\n", "utf8");
console.log(ENTRY);

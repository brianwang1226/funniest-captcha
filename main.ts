import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Funniest CAPTCHA One-Liner ($2 top 3, gate 1-200 chars): the line a CAPTCHA says to the human proving they are not a robot. Judge pairwise; weighs the machine's own voice (suspicion, tiny power, fake politeness).
// Winner-study shells: Toaster error format (deadpan code-voice statement) + Roast one dense sentence (one specific failure + fresh metaphor). Premise: the human clicked "I am not a robot" in 0.4 seconds; a robot would take 0.3 — so the human is suspiciously fast. Countable: 0.4 vs 0.3 seconds. Kicker 7 words ("Please try again, slower, like a human."), no explaining. Premise checked in used-premises.md: no checkbox / "I am not a robot" / click-speed premise used before; traffic-light image grids (6 entries, pettiest-line note) are saturated and avoided.
// Verified 2026-12-08 board-scan run: entry is 110 chars, 55.0% of the 200 gate; check-draft.py static + --run PASS.
// Re-verified 2026-12-08 15:30 CST submit run: ran `node main.ts`, entry.txt is 110 chars / 110 bytes, no trailing newline; check-draft.py static + --run PASS again; entry text byte-identical.
const entry = "You clicked 'I am not a robot' in 0.4 seconds. A robot would take 0.3. Please try again, slower, like a human.";
// Gate guard: the competition accepts 1-200 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 200) throw new Error(`entry is ${[...entry].length} chars, outside the 1-200 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");

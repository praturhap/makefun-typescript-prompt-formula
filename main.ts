import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA: readonly string[] = [
  "ROLE: Staff TypeScript engineer. Ship [APP] ([FEATURES]) on [STACK] in ONE pass, zero known bugs. Don't ask questions: list assumptions.",
  "",
  "BUILD (non-negotiable):",
  "1. tsconfig strict + noUncheckedIndexedAccess + exactOptionalPropertyTypes. Banned: any, as any, !, @ts-ignore, @ts-expect-error, eslint-disable. Use unknown + narrowing; validate external input at the boundary.",
  "2. No empty catch, no floating promises. Every failure path returns or throws a typed error and is handled.",
  "3. Tests: per feature, happy + edge (empty, max, malformed) + failure path.",
  "",
  "VERIFY: run [CMDS] = typecheck, lint (zero warnings), tests, build. Fix root causes; never loosen config, skip tests or suppress. Re-run everything after your last edit, then grep for banned tokens.",
  "",
  "PROOF before saying \"shipped\": paste real [CMDS] output (exit 0), test counts, files changed, grep showing 0 banned tokens, known limits. Anything red or missing = not shipped; say so.",
];

const outDir: string = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA.join("\n"), "utf8");

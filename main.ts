// Hearth Ledger entrypoint (Node 22, standard library only).
// Hands the site in: copies app/ and screenshots/ to /output and writes
// /output/dossier.json with the kit's buildDossier. Vendor file stays untouched:
// the scorer rebuilds the dossier with its own copy and compares bytes.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  mkdirSync(join(out, "screenshots"), { recursive: true });
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log("hearth-ledger: wrote dossier.json to " + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error("main.ts: buildDossier refused this entry: " + err.message);
    process.exitCode = 1;
  } else throw err;
}

// One-off migration: copies the hardcoded catalog in data/prints.ts
// into the Payload "prints" collection (Postgres), so the data also
// exists where /admin can edit it.
//
// Does NOT touch data/prints.ts or the public site: nothing reads
// from the Payload collection yet (see app/(shop)/portfolio/page.tsx)
// — this only populates the database, as a first step before wiring
// the site to read from it.
//
// Safe to run more than once: skips any title already present in the
// collection instead of creating a duplicate.
//
// Usage: npx tsx scripts/migrer-tirages-vers-payload.mts

import nextEnv from "@next/env";
import { getPayload } from "payload";

import { TIRAGES } from "../data/prints.ts";

nextEnv.loadEnvConfig(process.cwd());

const config = (await import("../payload.config.ts")).default;
const payload = await getPayload({ config });

let crees = 0;
let ignores = 0;

for (const tirage of TIRAGES) {
  const existant = await payload.find({
    collection: "prints",
    where: { title: { equals: tirage.title } },
    limit: 1,
  });

  if (existant.docs.length > 0) {
    console.log(`– déjà présent, ignoré : ${tirage.title}`);
    ignores += 1;
    continue;
  }

  await payload.create({
    collection: "prints",
    data: {
      title: tirage.title,
      category: tirage.category,
      imageFolder: tirage.imageFolder,
    },
  });
  console.log(`✓ créé : ${tirage.title}`);
  crees += 1;
}

console.log(`\nTerminé : ${crees} créé(s), ${ignores} déjà présent(s) (sur ${TIRAGES.length} au total).`);

process.exit(0);

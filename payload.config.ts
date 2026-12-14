import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Prints } from "./collections/Prints";
import { Users } from "./collections/Users";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Central Payload configuration: this single file is what generates
// the /admin dashboard, the REST/GraphQL API, the database schema,
// and the TypeScript types (see the "generate:types" script) — see
// the explanation of "config as code" we went through before adding
// this file.
export default buildConfig({
  // Who can log in to /admin.
  admin: {
    user: Users.slug,
  },
  // The content types. Add a new collection here once its file
  // exists in collections/.
  collections: [Users, Prints],
  editor: lexicalEditor(),
  // Signs admin sessions/cookies — must be a long random string, kept
  // secret (see PAYLOAD_SECRET in .env.local). Changing it logs
  // everyone out.
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      // DATABASE_URI : nom qu'on attendait nous-mêmes au départ.
      // DATABASE_URL_UNPOOLED : nom réellement fourni par l'intégration
      // Vercel ↔ Neon (voir .env.development.local) — connexion
      // directe, pas via PgBouncer, préférée ici pour éviter les
      // soucis de prepared statements pendant les migrations. À
      // remplacer par DATABASE_URL (la variante "pooled") si le trafic
      // grossit un jour au point de multiplier les connexions
      // simultanées.
      connectionString:
        process.env.DATABASE_URI || process.env.DATABASE_URL_UNPOOLED || "",
    },
  }),
  // Payload uses sharp to generate image size variants for any
  // `upload`-type collection. Unused for now since Prints only stores
  // a folder path (see collections/Prints.ts), but required as soon
  // as a collection with image uploads is added.
  sharp,
});

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Media } from "./collections/Media";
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
  collections: [Users, Prints, Media],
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
  // `upload`-type collection — needed now for the Media collection.
  sharp,
  plugins: [
    // Where the Media collection's uploaded files actually get
    // stored: Neon's built-in S3-compatible object storage (same
    // Neon project as the Postgres database, see .env.local for the
    // AWS_* credentials and the Neon storage guide we checked). Not
    // AWS itself — any S3-compatible endpoint works the same way.
    s3Storage({
      collections: {
        media: true,
      },
      bucket: process.env.S3_BUCKET || "",
      config: {
        region: process.env.AWS_REGION,
        endpoint: process.env.AWS_ENDPOINT_URL_S3,
        credentials: {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
        },
        // Required by Neon's S3 implementation (and most non-AWS S3
        // services): puts the bucket name in the URL path
        // (endpoint/bucket/key) instead of the subdomain
        // (bucket.endpoint/key), which Neon's endpoint doesn't
        // support.
        forcePathStyle: true,
      },
    }),
  ],
});

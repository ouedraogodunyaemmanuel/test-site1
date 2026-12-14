import type { CollectionConfig } from "payload";

// Generic file library: upload any image from /admin, get back a
// real file stored in object storage (see payload.config.ts — the
// s3Storage plugin, pointed at Neon's S3-compatible storage) plus a
// public URL. Separate from how the shop's existing prints display
// images today (data/prints.ts + lib/images.ts, still untouched) —
// this is a new, independent capability, not a replacement.
export const Media: CollectionConfig = {
  slug: "media",
  admin: {
    useAsTitle: "alt",
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: {
        description: "Texte alternatif (accessibilité, SEO) — décrit ce que montre l'image.",
      },
    },
  ],
  upload: true,
};

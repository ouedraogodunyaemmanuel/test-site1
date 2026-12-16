import { revalidatePath } from "next/cache";
import type { CollectionConfig } from "payload";

// / and /portfolio are the only pages that read this collection (see
// app/(shop)/page.tsx and app/(shop)/portfolio/page.tsx) — both built
// statically, so Next.js won't notice a change here on its own. This
// re-renders just those two paths on the next request after any
// create/update/delete, instead of waiting for a full redeploy.
function revaliderPagesPubliques() {
  revalidatePath("/");
  revalidatePath("/portfolio");
}

// Catalog of prints sold on the shop. Replaces the hardcoded
// `TIRAGES` array in data/prints.ts: same shape (title, category,
// imageFolder), but editable from /admin instead of the source code.
//
// `imageFolder` still points at a folder under /public/images/tirages/
// (see lib/images.ts) — this collection does NOT manage image
// uploads. The resizing/thumbnail pipeline in scripts/ is unchanged;
// adding a new print still means dropping the 10 files in place, only
// the title/category/folder-name bookkeeping moves to the admin.
export const Prints: CollectionConfig = {
  slug: "prints",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "imageFolder"],
  },
  // The public shop reads this collection with no login (the gallery
  // page needs it) — only editing it requires an admin session.
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      // Kept in sync by hand with the `Category` union in
      // types/print.d.ts — if you add a category there, add it here
      // too (and vice versa).
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Diurne", value: "diurne" },
        { label: "Enneigé", value: "enneige" },
        { label: "Aurore", value: "aurore" },
        { label: "Crépuscule", value: "crepuscule" },
        { label: "Faune", value: "faune" },
        { label: "Nocturne", value: "nocturne" },
      ],
    },
    {
      name: "imageFolder",
      type: "text",
      required: true,
      admin: {
        description:
          "Chemin du dossier dans /public, ex. /images/tirages/ambre — doit contenir les 10 fichiers attendus (voir data/prints.ts).",
      },
    },
  ],
  hooks: {
    afterChange: [revaliderPagesPubliques],
    afterDelete: [revaliderPagesPubliques],
  },
};

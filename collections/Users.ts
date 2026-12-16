import type { CollectionConfig } from "payload";

// Admin accounts for the Payload dashboard (/admin). Separate from
// your shop's customers: nothing here is exposed on the public site,
// it only controls who can log in and edit the catalog.
export const Users: CollectionConfig = {
  slug: "users",
  // Turns this collection into a login system: adds email/password
  // fields, hashing, sessions and the /admin login screen for free.
  auth: true,
  admin: {
    useAsTitle: "email",
  },
  access: {
    // Only a logged-in admin can see or manage the list of admins —
    // the default Payload behaviour would otherwise let a logged-in
    // user read every other user's record.
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    // `email` and `password` are added automatically by `auth: true`.
  ],
};

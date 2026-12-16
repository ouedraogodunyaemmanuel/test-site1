import config from "@payload-config";
import "@payloadcms/next/css";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import type { ServerFunctionClient } from "payload";
import React from "react";

import { importMap } from "./admin/importMap.js";

type Args = {
  children: React.ReactNode;
};

// Payload calls back into the server (saving a document, running a
// list filter, etc.) through React Server Actions rather than its own
// separate API — this is the one entry point for that, wired to our
// config.
const serverFunction: ServerFunctionClient = async function (args) {
  "use server";
  return handleServerFunctions({
    ...args,
    config,
    importMap,
  });
};

// Root layout for everything under app/(payload)/ (admin + API
// routes). Separate from the shop's own app/layout.tsx — the two
// route groups don't share a layout, so the admin dashboard doesn't
// inherit the shop's header/footer/fonts.
const Layout = ({ children }: Args) => (
  <RootLayout config={config} importMap={importMap} serverFunction={serverFunction}>
    {children}
  </RootLayout>
);

export default Layout;

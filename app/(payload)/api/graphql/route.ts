import config from "@payload-config";
import { GRAPHQL_POST } from "@payloadcms/next/routes";

// Not used by the shop today (it reads via the Local API, see
// app/portfolio/page.tsx), kept available in case a future admin
// screen or external tool needs a single flexible query instead of
// several REST calls.
export const POST = GRAPHQL_POST(config);

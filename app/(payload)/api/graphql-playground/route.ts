import config from "@payload-config";
import { GRAPHQL_PLAYGROUND_GET } from "@payloadcms/next/routes";

// An in-browser explorer for the GraphQL API above, at
// /api/graphql-playground — a debugging tool, not used by the shop.
export const GET = GRAPHQL_PLAYGROUND_GET(config);

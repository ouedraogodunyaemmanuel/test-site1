import config from "@payload-config";
import {
  REST_DELETE,
  REST_GET,
  REST_OPTIONS,
  REST_PATCH,
  REST_POST,
  REST_PUT,
} from "@payloadcms/next/routes";

// The REST API Payload generates for every collection, e.g.
// GET /api/prints, GET /api/prints/:id, POST /api/prints (admin
// only). This is what the Local API (payload.find(...)) runs through
// in effect when called over HTTP instead of in-process.
export const GET = REST_GET(config);
export const POST = REST_POST(config);
export const DELETE = REST_DELETE(config);
export const PATCH = REST_PATCH(config);
export const PUT = REST_PUT(config);
export const OPTIONS = REST_OPTIONS(config);

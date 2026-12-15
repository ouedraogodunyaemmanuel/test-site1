import config from "@payload-config";
import { getPayload } from "payload";
import { FILTRES } from "@/data/prints";
import { HomeClient } from "@/components/home/HomeClient";

// Server Component: fetches the catalog from Payload's Local API,
// then hands it down to HomeClient, which owns the interactive state
// (category filter, open print modal) — see the comment there for
// why the split was needed (useState/useSearchParams require a
// Client Component, but the Local API only runs on the server).
//
// FILTRES stays a plain import: it's the fixed list of category
// filter labels shown above the gallery, not print data — nothing to
// fetch from the database for that.
export default async function Home() {
  const payload = await getPayload({ config });
  const { docs: tirages } = await payload.find({
    collection: "prints",
    limit: 100,
    sort: "id",
  });

  return <HomeClient filtres={FILTRES} tirages={tirages} />;
}

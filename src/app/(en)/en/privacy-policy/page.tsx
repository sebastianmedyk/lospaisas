import { privacyRoute } from "@/lib/route-factories";

const r = privacyRoute("en");
export const metadata = r.metadata;
export default r.Page;

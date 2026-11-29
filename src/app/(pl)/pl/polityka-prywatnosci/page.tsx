import { privacyRoute } from "@/lib/route-factories";

const r = privacyRoute("pl");
export const metadata = r.metadata;
export default r.Page;

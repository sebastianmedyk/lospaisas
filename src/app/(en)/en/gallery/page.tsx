import { galleryRoute } from "@/lib/route-factories";

const r = galleryRoute("en");
export const metadata = r.metadata;
export default r.Page;

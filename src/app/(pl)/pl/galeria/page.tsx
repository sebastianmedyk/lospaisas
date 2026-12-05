import { galleryRoute } from "@/lib/route-factories";

const r = galleryRoute("pl");
export const metadata = r.metadata;
export default r.Page;

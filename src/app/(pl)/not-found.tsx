import type { Metadata } from "next";
import NotFoundView, { NOT_FOUND_TITLE } from "@/components/NotFoundView";

export const metadata: Metadata = {
  title: NOT_FOUND_TITLE.pl,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundView locale="pl" />;
}

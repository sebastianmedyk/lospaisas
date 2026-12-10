import { notFound } from "next/navigation";

// Unknown URLs in this language tree render the group's not-found.tsx with HTTP 404.
export default function CatchAll() {
  notFound();
}

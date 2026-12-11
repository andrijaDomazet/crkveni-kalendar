import { notFound } from "next/navigation";

// Sve adrese ispod /app/ koje nemaju svoju stranicu: pravi 404 u izgledu aplikacije.
export default function AppUnknownPage() {
  notFound();
}

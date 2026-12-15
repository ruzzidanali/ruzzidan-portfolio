import { notFound } from "next/navigation";
import ComponentPlayground from "@/components/ComponentPlayground";

/** Component sandbox, available in `npm run dev` only (as before). */
export default function PlaygroundPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <ComponentPlayground />;
}

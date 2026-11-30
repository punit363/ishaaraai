import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ISLReview } from "@/components/ISLReview";
export const dynamic = "force-dynamic";
export default async function ReviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const host = (await headers()).get("host") ?? "";
  if (!/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host)) notFound();
  return <ISLReview />;
}

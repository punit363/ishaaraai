import type { Metadata } from "next";
import { SigningWorkspace } from "@/components/SigningWorkspace";

export const metadata: Metadata = { title: "Signing studio · Ishaara AI" };

export default function StudioPage() {
  return <SigningWorkspace />;
}

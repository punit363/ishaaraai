import type { Metadata } from "next";
import { body, display } from "../fonts";
import "@/styles/studio.css";
import { SigningWorkspace } from "@/components/SigningWorkspace";

export const metadata: Metadata = { title: "Signing studio · Ishaara AI" };

export default function StudioPage() {
  return (
    <div className={`studio-theme ${display.variable} ${body.variable}`}>
      <SigningWorkspace />
    </div>
  );
}

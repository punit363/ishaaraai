import type { Metadata } from "next";
import { body, display } from "./fonts";
import { LandingPage } from "@/components/LandingPage";
import "@/styles/landing.css";
import "@/styles/landing-hero.css";

export const metadata: Metadata = {
  title: "Ishaara AI — A voice you can see",
  description:
    "Give everyday words a visual form. Explore English, Hindi and Hinglish phrases with an expressive ISL signing avatar.",
};

export default function HomePage() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <LandingPage />
    </div>
  );
}

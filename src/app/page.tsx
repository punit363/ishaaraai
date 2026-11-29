import type { Metadata } from "next";
import { DM_Sans, Nunito } from "next/font/google";
import { LandingPage } from "@/components/LandingPage";
import "@/styles/landing.css";

export const metadata: Metadata = {
  title: "Ishaara AI — A voice you can see",
  description:
    "Give everyday words a visual form. Explore English, Hindi and Hinglish phrases with an expressive ASL signing avatar.",
};

const display = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-landing-display",
  display: "swap",
});
const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-landing-body",
  display: "swap",
});

export default function HomePage() {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <LandingPage />
    </div>
  );
}

import { DM_Sans, Nunito } from "next/font/google";

export const display = Nunito({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-landing-display",
  display: "swap",
});

export const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-landing-body",
  display: "swap",
});

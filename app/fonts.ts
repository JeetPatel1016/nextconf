import { Sora, Boldonse } from "next/font/google";

export const soraFont = Sora({
  variable: "--font-sora-sans",
  subsets: ["latin"],
});
export const boldonseFont = Boldonse({
  variable: "--font-boldonse-sans",
  weight: ["400"],
  subsets: ["latin"],
});

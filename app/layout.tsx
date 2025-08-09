import type { Metadata } from "next";
import "./globals.css";
import { soraFont } from "./fonts";
import SideSection from "./components/SideSection/SideSection";
import MainSection from "./components/MainSection/MainSection";

export const metadata: Metadata = {
  title: "NextConf",
  description:
    "Nextconf is a modern platform built for no-code communities, local meetups, and creator-driven events.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${soraFont.className} antialiased p-5`}>
        <div className="relative flex flex-col lg:flex-row gap-5 items-start max-w-[1400px] mx-auto">
          <SideSection />
          <MainSection>{children}</MainSection>
        </div>
      </body>
    </html>
  );
}

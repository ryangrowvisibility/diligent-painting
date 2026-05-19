import type { Metadata } from "next";
import { Sora, DM_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://diligent-painting.vercel.app"),
  title: "Diligent Painting — Fresno's Detail-First Painting & Drywall Crew",
  description:
    "Diligent Painting is a Fresno residential and commercial painting and drywall contractor owned by Faustino Zavala. Detail-first work, clear communication and fair pricing across Fresno, Clovis and the Central Valley.",
  openGraph: {
    title: "Diligent Painting — Fresno's Detail-First Painting Crew",
    description:
      "Owner-led interior, exterior and drywall work in Fresno & Clovis. 5.0 stars, clear communication, no visible patches. Free estimates.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}

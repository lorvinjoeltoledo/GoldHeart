import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gold Heart Construction | Remodeling in Palm Beach County",
  description:
    "Remodeling contractor based in West Palm Beach since 2014. Tile and stone, drywall, painting, carpentry, countertops, and hardscapes across Palm Beach County.",
  keywords: [
    "remodeling",
    "construction",
    "West Palm Beach",
    "Palm Beach County",
    "tile installation",
    "drywall",
    "painting",
    "carpentry",
    "countertops",
    "hardscapes",
  ],
  openGraph: {
    title: "Gold Heart Construction",
    description: "Remodeling contractor serving Palm Beach County since 2014.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#16120e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${archivo.variable} antialiased`}>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import {
  Familjen_Grotesk,
  Martian_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const familjenGrotesk = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const martianMono = Martian_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kalaa.systems";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kalaa.png — Independent Graphic Design & Skill Development Studio",
    template: "%s | Kalaa.png",
  },
  description:
    "Kalaa.png is an independent graphic design and skill development studio offering brand identity, logo design, social media design, poster and flyer design, digital marketing, UI/UX design and offline training sessions.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Kalaa.png",
    title: "Kalaa.png — Art in Every Pixel",
    description:
      "An Independent Graphic Design & Skill Development Studio offering brand identity, logo design, social media design, poster and flyer design, digital marketing, UI/UX design and offline training sessions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalaa.png — Art in Every Pixel",
    description:
      "An Independent Graphic Design & Skill Development Studio. Brand identity, logo design, social media, posters, digital marketing, UI/UX design and offline training sessions.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${familjenGrotesk.variable} ${plusJakartaSans.variable} ${martianMono.variable}`}
    >
      <body className="bg-black text-white antialiased selection:bg-white selection:text-black">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}

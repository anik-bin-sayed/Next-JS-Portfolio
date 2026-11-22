import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Footer from "@/components/shared/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = "https://anik-bin-sayed.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anik Hossen — Full-Stack Developer",
    template: "%s | Anik Hossen",
  },
  description:
    "Portfolio of Anik Hossen, a full-stack web developer building fast, accessible and thoughtfully crafted digital products with React, Next.js and Django.",
  keywords: [
    "Anik Hossen",
    "Full Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js",
    "Django",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Anik Hossen" }],
  creator: "Anik Hossen",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Anik Hossen",
    title: "Anik Hossen — Full-Stack Developer",
    description:
      "Full-stack web developer building fast, accessible and thoughtfully crafted digital products with React, Next.js and Django.",
    images: [
      {
        url: "/images/anik.jpg",
        alt: "Portrait of Anik Hossen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anik Hossen — Full-Stack Developer",
    description:
      "Full-stack web developer building fast, accessible and thoughtfully crafted digital products.",
    images: ["/images/anik.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#060607",
  colorScheme: "dark light",
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme")==="light"?"light":"dark";document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?"#f6f2eb":"#060607");}catch(e){document.documentElement.dataset.theme="dark";}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-ink text-cream">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

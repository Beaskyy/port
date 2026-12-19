import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CustomCursor } from "@/components/CustomCursor";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080909",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.title}`,
    template: `%s · ${profile.name}`,
  },
  description:
    "Senior Frontend Engineer with 6+ years of experience architecting scalable React and Next.js applications, shared design systems, and high-performance digital products.",
  keywords: [
    "Afeez Akintobi",
    "Senior Frontend Engineer",
    "React Engineer",
    "Next.js Architect",
    "TypeScript",
    "Design Systems",
    "Frontend Architecture",
    "Lagos Nigeria",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.siteUrl,
    siteName: profile.name,
    title: `${profile.name} — ${profile.title}`,
    description:
      "Engineering digital experiences that make complex things feel simple. 6+ years building enterprise React & Next.js systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.title}`,
    description:
      "Engineering digital experiences that make complex things feel simple.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${geistSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        id="top"
        className="min-h-full bg-background text-foreground font-sans selection:bg-accent selection:text-[#080909]"
      >
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-medium focus:text-[#080909]"
          >
            Skip to main content
          </a>
          <ScrollProgress />
          <CustomCursor />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}

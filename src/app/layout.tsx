import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CursorSpotlight } from "@/components/CursorSpotlight";
import { profile, skills } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const siteUrl = "https://oluwasanmiowoka.vercel.app";
const title = "Oluwasanmi Owoka — Backend Engineer";
const description =
  "Backend engineer with 5+ years building production fintech systems — customer account infrastructure, payment systems, and automated financial workflows using Python, Django, and Node.js.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s — Oluwasanmi Owoka",
  },
  description,
  keywords: [
    "Oluwasanmi Owoka",
    "Backend Engineer",
    "Software Engineer Portfolio",
    "Python Developer",
    "Django Developer",
    "Node.js Developer",
    "Fintech Backend Engineer",
    "Core Banking Engineer",
  ],
  authors: [{ name: "Oluwasanmi Owoka", url: siteUrl }],
  creator: "Oluwasanmi Owoka",
  alternates: {
    canonical: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "profile",
    url: siteUrl,
    siteName: "Oluwasanmi Owoka",
    title,
    description,
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Oluwasanmi Owoka — Backend Engineer",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2e3cf0",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  image: `${siteUrl}/headshot.jpg`,
  email: profile.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: profile.location,
  },
  worksFor: {
    "@type": "Organization",
    name: profile.currentRole.company,
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Covenant University",
  },
  knowsAbout: Array.from(new Set(Object.values(skills).flat())),
  sameAs: [profile.links.github, profile.links.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${grotesk.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-background text-foreground"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ScrollProgress />
        <CursorSpotlight />
        {children}
      </body>
    </html>
  );
}

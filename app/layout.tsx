import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MainLayout } from "@/components/layout/main-layout";
import { ThemeProvider } from "@/components/common/theme-provider";
import { SmoothScroll } from "@/components/common/smooth-scroll";
import { DitherBackground } from "@/components/layout/dither-background";
import { BottomMask } from "@/components/layout/bottom-mask";
import { MobileDock } from "@/components/profile/mobile-dock";
import "lenis/dist/lenis.css";
import "./globals.css";

const sansFont = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://udayahire.vercel.app"),
  title: {
    default: "Uday Ahire",
    template: "%s | Uday Ahire",
  },
  description:
    "Design Engineer bridging design and development — obsessed with micro-interactions, responsive layouts, design systems, and building intuitive interfaces with React and Next.js.",
  keywords: [
    "Uday Ahire",
    "Product Builder",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "UI Systems Engineer",
    "TypeScript",
    "Tailwind CSS",
    "UdayUI",
    "Portfolio",
    "Pune Developer"
  ],
  authors: [{ name: "Uday Ahire", url: "https://github.com/udayahire2" }],
  creator: "Uday Ahire",
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://udayahire.vercel.app",
    title: "Uday Ahire — Design Engineer & Frontend Developer",
    description:
      "Design Engineer bridging design and development — obsessed with micro-interactions, responsive layouts, design systems, and building intuitive interfaces with React and Next.js.",
    siteName: "Uday Ahire Portfolio",
    images: [
      {
        url: "/profile.png",
        width: 800,
        height: 800,
        alt: "Uday Ahire — Design Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uday Ahire — Design Engineer & Frontend Developer",
    description:
      "Design Engineer bridging design and development with React, Next.js, and TypeScript.",
    images: ["/profile.png"],
    creator: "@udayahire2",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/profile.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/profile.png",
    apple: "/profile.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Uday Ahire",
  jobTitle: "Design Engineer & Frontend Developer",
  url: "https://udayahire.vercel.app",
  image: "https://udayahire.vercel.app/profile.png",
  sameAs: [
    "https://github.com/udayahire2",
    "https://www.linkedin.com/in/uday-ahire-0855b22b4/",
    "https://www.framer.com/@udayahire2/"
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pune",
    addressCountry: "India"
  },
  worksFor: {
    "@type": "Organization",
    name: "Ajalkar Infotech Pvt. Ltd."
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Design Systems",
    "Micro-Interactions",
    "Frontend Architecture"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${monoFont.variable} font-sans antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/profile.png" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/profile.png" type="image/png" />
        <link rel="apple-touch-icon" href="/profile.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* Ambient Interactive Dither Wave Background */}
          <DitherBackground />

          <SmoothScroll>
            <MainLayout>{children}</MainLayout>
          </SmoothScroll>

          {/* Dynamic Bottom Glassy Mask (auto-disables when footer is in view) */}
          <BottomMask />

          {/* Mobile Dock (rendered above the blur masking) */}
          <MobileDock />
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MainLayout } from "@/components/layout/main-layout";
import { ThemeProvider } from "@/components/common/theme-provider";
import { SmoothScroll } from "@/components/common/smooth-scroll";
import { DitherBackground } from "@/components/layout/dither-background";
import { BottomMask } from "@/components/layout/bottom-mask";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Uday | Design Engineer",
  description: "Portfolio, projects, and writing by Uday.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="relative">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* Ambient Interactive Dither Wave Background */}
          <DitherBackground />

          <SmoothScroll>
            <MainLayout>{children}</MainLayout>
          </SmoothScroll>

          {/* Dynamic Bottom Glassy Mask (auto-disables when footer is in view) */}
          <BottomMask />
        </ThemeProvider>
      </body>
    </html>
  );
}

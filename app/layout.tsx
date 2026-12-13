import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ToastContainer } from "@/components/ui/FeedbackStates";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { getPortfolioData } from "@/services/portfolioService";
import "@/styles/globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  try {
    const data = await getPortfolioData();
    const title =
      data.settings?.seo?.metaTitle ||
      data.settings?.siteTitle ||
      data.profile?.seo?.title ||
      "Full Stack Developer Portfolio";
    const description =
      data.settings?.seo?.metaDescription ||
      data.settings?.siteDescription ||
      data.profile?.shortBio ||
      "Production-grade Full Stack Developer Portfolio Platform.";
    const ogImage =
      data.settings?.seo?.ogImage || data.profile?.seo?.ogImage || undefined;

    return {
      metadataBase: new URL(SITE_URL),
      title: {
        default: title,
        template: `%s | ${data.profile?.fullName || "Portfolio"}`,
      },
      description,
      keywords: data.profile?.seo?.keywords || [],
      alternates: { canonical: "/" },
      openGraph: {
        type: "website",
        url: SITE_URL,
        title,
        description,
        images: ogImage ? [{ url: ogImage }] : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        creator: data.settings?.seo?.twitterHandle || undefined,
      },
    };
  } catch {
    return {
      metadataBase: new URL(SITE_URL),
      title: "Full Stack Developer Portfolio",
      description: "Full Stack Developer Portfolio Platform.",
    };
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let brandName = "Portfolio";
  let resumeUrl: string | undefined;
  let defaultTheme: "dark" | "light" | "system" = "dark";
  let footerText: string | undefined;
  let copyrightText: string | undefined;
  let socialLinks = undefined;

  try {
    const data = await getPortfolioData();
    brandName = data.profile?.fullName || data.settings?.siteTitle || "Portfolio";
    resumeUrl = data.profile?.resume?.url || data.settings?.resumeUrl || undefined;
    defaultTheme = data.settings?.defaultTheme || "dark";
    footerText = data.settings?.footerText;
    copyrightText = data.settings?.copyrightText;
    socialLinks = data.profile?.socialLinks || data.settings?.socialLinks;
  } catch {
    // Fallback gracefully if backend is unavailable during initial build
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans min-h-screen flex flex-col">
        <ThemeProvider defaultTheme={defaultTheme}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar brandName={brandName} resumeUrl={resumeUrl} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer
            developerName={brandName}
            footerText={footerText}
            copyrightText={copyrightText}
            socialLinks={socialLinks}
          />
          <ScrollToTop />
          <ToastContainer />
        </ThemeProvider>
      </body>
    </html>
  );
}

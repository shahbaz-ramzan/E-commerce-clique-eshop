import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { WhatsAppWidget } from "@/components/layout/whatsapp-widget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cliqueeshop.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Clique eShop — E-Commerce Account Management",
    template: "%s",
  },
  description: "Your trusted partner for Amazon, Walmart, TikTok Shop, and eBay account management.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Clique eShop",
    title: "Clique eShop — E-Commerce Account Management",
    description: "Your trusted partner for Amazon, Walmart, TikTok Shop, and eBay account management.",
    images: [{ url: "/logo.png", width: 998, height: 994, alt: "Clique eShop" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clique eShop — E-Commerce Account Management",
    description: "Your trusted partner for Amazon, Walmart, TikTok Shop, and eBay account management.",
    images: ["/logo.png"],
  },
};

export const viewport = {
  themeColor: "#ffffff",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Clique eShop",
  description: "Your trusted partner for Amazon, Walmart, TikTok Shop, and eBay account management.",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/logo.png`,
  telephone: "+92-322-8406154",
  email: "majid@cliqueeshop.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "220 Ferozpur Road, Muslim Town",
    addressLocality: "Lahore",
    addressCountry: "PK",
  },
  areaServed: "PK",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-(--color-fg)">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <WhatsAppWidget />
        </MotionConfig>
      </body>
    </html>
  );
}

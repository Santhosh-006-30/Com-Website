import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/content/site";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ARSUS Solutions & Services | Placement, Training & IT Services",
    template: "%s | ARSUS Solutions & Services",
  },
  description:
    "Placement support, training, internships, IT services and BPO/KPO services by ARSUS Solutions & Services Private Limited in Coimbatore.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "ARSUS Solutions & Services | Placement, Training & IT Services",
    description:
      "Placement support, training, internships, IT services and BPO/KPO services in Coimbatore.",
    images: [
      {
        url: "/images/logo.png",
        width: 512,
        height: 512,
        alt: "ARSUS Solutions & Services Private Limited",
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/logo.png`,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      sameAs: [
        siteConfig.links.facebook,
        siteConfig.links.linkedin,
        siteConfig.links.instagram,
      ],
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteConfig.url}/#localbusiness`,
      name: siteConfig.name,
      url: siteConfig.url,
      image: `${siteConfig.url}/images/logo.png`,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        postalCode: "641001",
        addressCountry: "IN",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col bg-void text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

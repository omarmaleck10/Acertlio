import type { Metadata, Viewport } from "next";
import { siteConfig, OG_IMAGES } from "@/lib/site-config";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { inter, poppins } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Simulacros Cambridge Computer-Based para academias`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  applicationName: siteConfig.name,
  generator: undefined,
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "es-ES": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Simulacros Cambridge Computer-Based para academias`,
    description: siteConfig.description,
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Simulacros Cambridge Computer-Based`,
    description: siteConfig.shortDescription,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  category: "education",
  // ─── Verificación Google Search Console ───
  // El código lo genera Google al añadir la propiedad y se guarda en
  // la variable NEXT_PUBLIC_GSC_VERIFICATION. Si no está definida,
  // Next.js simplemente no renderiza el meta tag.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
};

export const viewport: Viewport = {
  themeColor: "#071F44",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-ES" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans bg-white text-ink antialiased">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}

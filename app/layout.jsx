import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import SiteNavbar from "../components/site/SiteNavbar";
import SiteFooter from "../components/site/SiteFooter";
import ScrollProgress from "../components/site/ScrollProgress";
import WhatsAppFloat from "../components/site/WhatsAppFloat";
import { SITE } from "../lib/site";

const display = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Edura — A Smarter Education Era",
    template: "%s | Edura",
  },
  description:
    "Edura is a connected school management ecosystem that helps schools reduce operating costs, improve fee collection, control resources and grow — with a free custom school website included.",
  keywords: [
    "school management system",
    "school software Nigeria",
    "school fees payments",
    "CBT software",
    "school inventory",
    "school website",
    "Edura",
  ],
  authors: [{ name: "Black-Box Tech" }],
  creator: "Black-Box Tech",
  openGraph: {
    title: "Edura — The Smarter Way to Run Your School",
    description:
      "One connected ecosystem for school administration, finance, CBT, attendance, inventory, parents and a free custom school website.",
    url: SITE.url,
    siteName: "Edura",
    images: [{ url: "/og-edura.png?v=2", width: 1200, height: 630, alt: "Edura — A Smarter Education Era" }],
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edura — A Smarter Education Era",
    description: "A smarter way to run your school. Reduce costs, improve accountability and grow.",
    images: ["/og-edura.png?v=2"],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico?v=8", sizes: "any" },
      { url: "/icon-192.png?v=8", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png?v=8", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=8",
    apple: "/apple-touch-icon.png?v=8",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#012465",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Edura",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "A connected school management ecosystem for administration, finance, CBT, attendance, inventory, parents and school websites.",
  url: SITE.url,
  publisher: { "@type": "Organization", name: "Black-Box Tech" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgress />
        <SiteNavbar />
        <main>{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
      </body>
    </html>
  );
}

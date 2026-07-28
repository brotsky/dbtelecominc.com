import type { Metadata, Viewport } from "next";
import "./globals.css";
import { JSON_LD } from "./content";

const DESCRIPTION =
  "California-licensed smart home, Lutron HomeWorks lighting, networking, security, and commercial access control integration — designed around how you live and work. Serving homes and businesses across Greater Los Angeles. CSLB #1119513.";

const OG_TITLE = "DB Telecom Inc. — Technology, Beautifully Integrated";

export const metadata: Metadata = {
  metadataBase: new URL("https://dbtelecominc.com"),
  title: {
    default: "DB Telecom Inc. — Smart Home, Lighting & Access Control | Los Angeles",
    template: "%s | DB Telecom Inc.",
  },
  description: DESCRIPTION,
  applicationName: "DB Telecom Inc.",
  authors: [{ name: "DB Telecom Inc." }],
  creator: "DB Telecom Inc.",
  publisher: "DB Telecom Inc.",
  category: "technology",
  keywords: [
    "smart home Los Angeles",
    "Lutron HomeWorks",
    "Control4",
    "home automation",
    "lighting control",
    "structured wiring",
    "UniFi networking",
    "security cameras",
    "commercial access control",
    "home theater",
    "AV integrator",
    "California smart home installer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "DB Telecom Inc.",
    title: OG_TITLE,
    description: DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: true, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="__variable_geist_0tvmz3h __variable_geist_mono_1diim1n antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON_LD }}
        />
      </body>
    </html>
  );
}

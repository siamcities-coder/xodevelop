import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.xodevelop.com";
const siteTitle =
  "XO Develop | พัฒนาระบบไอที สนับสนุนร้านค้า และรีสอร์ท โซลาร์เซลล์ชุดนอนนา ตราด–เกาะช้าง";
const siteDescription =
  "XO Develop ผู้ให้บริการพัฒนาระบบไอที เว็บไซต์ ระบบสนับสนุนร้านค้าและรีสอร์ท พร้อมระบบโซลาร์เซลล์ชุดนอนนาเพื่อชาวสวน และงานพิมพ์ 3 มิติ ในพื้นที่ตราด เกาะช้าง และภาคตะวันออก";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "พัฒนาระบบไอที",
    "สนับสนุนร้านค้า",
    "เว็บไซต์รีสอร์ท",
    "ระบบร้านค้า POS",
    "เกาะช้าง",
    "ตราด",
    "ภาคตะวันออก",
    "โซลาร์เซลล์ ชุดนอนนา",
    "3D Printing",
    "XO Develop",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/XO-Develop.png",
    apple: "/images/XO-Develop.png",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "XO Develop",
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/images/hero-kohchang-bg.jpg",
        width: 1200,
        height: 630,
        alt: "XO Develop — IT Solutions for Shops & Resorts and Solar Power",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/images/hero-kohchang-bg.jpg"],
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "XO Develop",
  url: siteUrl,
  logo: `${siteUrl}/images/XO-Develop.png`,
  image: `${siteUrl}/images/hero-kohchang-bg.jpg`,
  description: siteDescription,
  telephone: "+66926971441",
  email: "siamcities@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "73 Moo 7, Noen Sai",
    addressLocality: "Mueang Trat",
    addressRegion: "Trat",
    postalCode: "23000",
    addressCountry: "TH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 12.25555,
    longitude: 102.564336,
  },
  areaServed: ["Trat", "Koh Chang", "Eastern Thailand"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Thai:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </head>
      <body className="antialiased bg-white text-slate-900 selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

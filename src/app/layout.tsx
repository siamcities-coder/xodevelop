import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XO Develop | Web Solutions, Solar Cell & Building Electrical",
  description:
    "บริการออกแบบและพัฒนาเว็บไซต์ธุรกิจ รีสอร์ท ระบบจัดการออนไลน์ พร้อมบริการติดตั้งโซลาร์เซลล์ ชุดนอนนา และงานไฟฟ้าภายในอาคารที่ได้มาตรฐาน",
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
      </head>
      <body className="antialiased bg-white text-slate-900 selection:bg-red-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}

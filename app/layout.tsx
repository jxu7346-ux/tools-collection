import type { Metadata } from "next";
import "./globals.css";
import { Noto_Sans_TC } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL("https://dinglingtoolbox.com"),
  title: {
    default: "叮鈴百寶箱",
    template: "%s | 叮鈴百寶箱",
  },
  description:
    "涵蓋台灣職場婉拒、催進度、跨部門溝通與群組回覆，支援自訂私人語錄與 JSON 備份。",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "https://dinglingtoolbox.com",
    siteName: "叮鈴百寶箱",
    locale: "zh_TW",
    type: "website",
  },
};

const notoSans = Noto_Sans_TC({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-tc",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="zh-Hant">
      <body className={`${notoSans.variable} min-h-screen bg-white text-slate-900 antialiased`}>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}{gaId && <GoogleAnalytics gaId={gaId} />}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

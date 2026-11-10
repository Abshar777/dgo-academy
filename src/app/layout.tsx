import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Heade from "@/components/layout/heade";
import Indexlayout from "@/components/layout";
// import "@/../public/css/bootstrap.min.css";
// import "@/../public/css/slicknav.min.css";
// import "@/../public/css/swiper-bundle.min.css";
// import "@/../public/css/all.min.css";
// import "@/../public/css/animate.css";
// import "@/../public/css/magnific-popup.css";
// import "@/../public/css/mousecursor.css";
import "@/../public/css/custom.css";

import Scripts from "@/components/layout/scripts";
import { DM_Sans,Sora } from "next/font/google";
import AnalyticsLoader from "@/components/global/AnalyticsLoader";
import CookieConsentBanner from "@/components/global/CookieConsentBanner";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["100","200","300","400", "500", "700"],
});


export const metadata: Metadata = {
  metadataBase: new URL("https://dgoacademy.com"),
  title: "DGO Academy",
  description: "DGO Academy offers expert-led Forex, Crypto and Market courses with transparent fees and global mentors. Start learning online or offline today.",
  keywords: ["DGO Academy", "Forex", "Crypto", "Market", "Courses", "Online", "Offline", "Mentors", "Transparent Fees", "Global Mentors"],
  // stop iOS auto-linking bare numbers; the real tel: anchors still work
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "DGO Academy",
    description: "DGO Academy offers expert-led Forex, Crypto and Market courses with transparent fees and global mentors. Start learning online or offline today.",
    images: ["/images/logo.png"],
  },
  twitter: {
    title: "DGO Academy",
    description: "DGO Academy offers expert-led Forex, Crypto and Market courses with transparent fees and global mentors. Start learning online or offline today.",
    images: ["/images/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en">
      <Heade />
      <body
        className={`antialiased tt-transition tt-lightmode-on tt-noise tt-magic-cursor tt-smooth-scroll ${sora.className}`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KVGSL7H9"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <AnalyticsLoader />
        <Indexlayout>{children}</Indexlayout>

      <Scripts />
      <CookieConsentBanner />
      </body>
    </html>
  );
}

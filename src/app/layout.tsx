import "./globals.scss";
import { Poppins } from "next/font/google";
import { ReactNode } from "react";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import { navMenus } from "@/data/navMenus";
import { getBasePath } from "@/utils/basePath";

const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
  preload: true,
  fallback: [
    "system-ui",
    "arial",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Oxygen",
    "Ubuntu",
    "Fira Sans",
    "Droid Sans",
  ],
});

export const metadata: Metadata = {
  title: "Dhaval Tank",
  description:
    "Dhaval Tank is a React.js and Next.js Developer with 2.5+ years of experience building scalable web applications, APIs, enterprise dashboards, and peer-to-peer marketplaces using TypeScript, Drizzle ORM, MySQL, and Stripe Connect.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: [
    {
      url: `${getBasePath()}/favicon-16x16.ico`,
      rel: "icon",
      sizes: "16x16",
      type: "image/x-icon",
    },
    {
      url: `${getBasePath()}/favicon-32x32.ico`,
      rel: "icon",
      sizes: "32x32",
      type: "image/x-icon",
    },
    {
      url: `${getBasePath()}/favicon-48x48.ico`,
      rel: "icon",
      sizes: "48x48",
      type: "image/x-icon",
    },
    {
      url: `${getBasePath()}/favicon-64x64.ico`,
      rel: "icon",
      sizes: "64x64",
      type: "image/x-icon",
    },
  ],
  keywords: [
    "dhaval tank",
    "dhaval",
    "dhavaltank",
    "dhaval-tank",
    "tank dhaval",
    "react developer",
    "next.js developer",
    "typescript developer",
    "frontend developer",
    "full stack developer",
    "indian developer",
    "ahmedabad developer",
    "dhavaltank github",
  ],
};

const GoogleAnalytics = dynamic(
  () => import("@/components/common/GoogleAnalytics"),
  { ssr: false }
);
const WebVitals = dynamic(() => import("@/components/common/WebVitals"), {
  ssr: false,
});
const FloatingNavbar = dynamic(
  () => import("@/components/navbar/FloatingNavbar")
);
const ScrollToTop = dynamic(() => import("@/components/common/ScrollToTop"));

const isDebug = process.env.NODE_ENV === "development";

const RootLayout = ({ children }: Readonly<{ children: ReactNode }>) => {
  return (
    <html lang="en" className={poppins.className}>
      {isDebug ? null : <GoogleAnalytics />}

      <body className={isDebug ? "debug-screens" : ""}>
        {isDebug ? <WebVitals /> : null}
        <FloatingNavbar className="app_nav" navItems={navMenus} />
        <main>{children}</main>
        <ScrollToTop />
      </body>
    </html>
  );
};

export default RootLayout;

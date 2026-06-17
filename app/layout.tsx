import type { Metadata } from "next";
import { Montserrat, Readex_Pro } from "next/font/google";
import "./globals.css";
import SplashScreen from "@/components/ui/splash-screen";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

const readexPro = Readex_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mover-brand",
});

export const metadata: Metadata = {
  title: "Mover",
  description: "Professionelle Umzüge in Frankfurt am Main",
  icons: {
    icon: "/images/mover-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${readexPro.className} ${montserrat.variable}`}>
        <SplashScreen />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}

/*import type { Metadata } from "next";
import { Readex_Pro } from "next/font/google";
import "./globals.css";

const readexPro = Readex_Pro({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Velora Umzüge",
  description: "Velora Umzüge in Frankfurt am Main",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={readexPro.className}>{children}</body>
    </html>
  );
}
*/
/*import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Velora Umzüge",
  description: "Professionelle Umzüge in Deutschland",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
*/

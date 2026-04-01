import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Premium Tower Palace | Luxury Hostel Accommodation Ghana",
    template: "%s | Premium Tower Palace",
  },
  description:
    "Premium Tower Palace offers luxury student and professional hostel accommodation in Ghana. Secure, comfortable, and fully equipped rooms for every budget.",
  keywords: [
    "hostel Ghana",
    "student accommodation Ghana",
    "luxury hostel Accra",
    "Premium Tower Palace",
    "PTP hostel",
  ],
  openGraph: {
    title: "Premium Tower Palace",
    description: "Comfort · Class · Convenience",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Premium Tower Palace",
    locale: "en_GH",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "var(--dark-3)",
              color: "var(--cream)",
              border: "1px solid var(--gold-border)",
              borderRadius: "2px",
              fontFamily: "var(--font-dm)",
            },
          }}
        />
      </body>
    </html>
  );
}

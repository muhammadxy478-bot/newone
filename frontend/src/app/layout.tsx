import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LumixaTech | Digital Agency, Web, Mobile, AI & Custom Software Solutions",
  description:
    "LumixaTech delivers Website Development, Mobile App Development, AI & Data Science Solutions, Custom Software Development, Digital Marketing, SEO, and Branding for ambitious businesses.",
  metadataBase: new URL("https://lumixatech.com"),
  openGraph: {
    title: "LumixaTech | Digital Solutions, Software, AI & Web Agency",
    description:
      "Partner with LumixaTech for high-speed websites, mobile apps, AI automation, custom software, SEO, digital marketing, and brand systems.",
    url: "https://lumixatech.com",
    siteName: "LumixaTech",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} bg-white`}>
      <body className="min-h-screen bg-white text-[#0F172A] antialiased selection:bg-blue-100 selection:text-[#1D4ED8]">
        {children}
      </body>
    </html>
  );
}

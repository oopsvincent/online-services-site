import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ApexDigital | Digital Growth Consultancy for Local Businesses",
  description:
    "ApexDigital helps local and growing businesses build stronger online presence, better visibility, and smoother digital operations through practical strategy and execution.",
  keywords: [
    "digital growth consultancy",
    "local business online presence",
    "local SEO consultant",
    "digital transformation for small business",
    "business automation consultant",
    "branding for local businesses",
  ],
  authors: [{ name: "ApexDigital", url: "https://apexdigital.agency" }],
  openGraph: {
    title: "ApexDigital | Professional Online Presence for Growing Businesses",
    description:
      "Build a stronger digital presence, attract more customers, and improve business operations with practical consultancy-led support.",
    type: "website",
    locale: "en_US",
    siteName: "ApexDigital",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-background text-foreground selection:bg-primary/20">
        <ThemeProvider>
          <div className="flex min-h-full flex-col">
            <Header />
            <main className="flex-grow pt-20">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

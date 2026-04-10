import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CursorGlow from "@/components/ui/CursorGlow";
import BackToTop from "@/components/ui/BackToTop";
import PageTransition from "@/components/ui/PageTransition";

export const metadata: Metadata = {
  metadataBase: new URL("https://your-project-name.vercel.app"),
  title: "Sadit Portfolio",
  description: "Full-stack Developer Portfolio - Laravel, React, MySQL",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Sadit Portfolio",
    description: "Full-stack Developer Portfolio - Laravel, React, MySQL",
    url: "/",
    siteName: "Sadit Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sadit Portfolio",
    description: "Full-stack Developer Portfolio - Laravel, React, MySQL",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">
        <ScrollProgress />
        <CursorGlow />

        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 -top-50 h-100 w-100 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
          <div className="absolute right-0 top-75 h-75 w-75 rounded-full bg-purple-500/10 blur-[120px]" />
          <div className="absolute -bottom-30 left-[10%] h-65 w-65 rounded-full bg-blue-500/10 blur-[120px]" />
        </div>

        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
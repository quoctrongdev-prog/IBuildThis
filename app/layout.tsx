import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/common_components/header";
import Footer from "@/components/common_components/footer";
import {ClerkProvider} from '@clerk/nextjs';

const outfit = Outfit({ subsets: ["latin"]});

export const metadata: Metadata = {
  title: "IBuildThis - Share Your Projects, Discover New Launches",
  description: "IBuildThis is a platform for building and showcasing projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
    <html lang="en">
      <body        //className áp dụng cho cả app
        className={`${outfit.className} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
    </ClerkProvider>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../../styles/globals.css";
import { Providers } from "../providers";
import Navbar from "@/components/Global/Navbar";
import Footer from "@/components/Global/Footer";
import Hero from "@/components/Global/hero";

const inter = Inter({
  variable: "--font-inter",
  weight: ['100', '300', '200', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: "Funded For You",
  description: "Explore You Want",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      {/* <Navbar /> */}
      <Hero />
      {children}
      {/* <Footer /> */}
    </div>
  );
}
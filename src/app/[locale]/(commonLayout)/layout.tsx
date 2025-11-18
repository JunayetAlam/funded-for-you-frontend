import type { Metadata } from "next";
import "@/styles/globals.css";
import Navbar from "@/components/Global/Navbar/Navbar";
import Hero from "@/components/Global/hero";
import Features from "@/components/Forex_Features/Features/Features";
import Container from "@/components/Global/Container";
import HomeNavItems from "@/components/Forex_Features/HomeNavItems";
import Subscribe from "@/components/Forex_Features/Subscribe";
import Footer from "@/components/Global/Footer";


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
      <Navbar />
      <Hero />
      <div className="py-30">
        <Features />
        <HomeNavItems />
        <Container>
          {children}
        </Container>
        <Subscribe />
      </div>

      <Footer />
    </div>
  );
}
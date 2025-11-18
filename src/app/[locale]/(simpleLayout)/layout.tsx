import type { Metadata } from "next";
import "@/styles/globals.css";
import Navbar from "@/components/Global/Navbar/Navbar";
import Container from "@/components/Global/Container";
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
      <div className="pb-20 pt-67">
        <Container>
          {children}
        </Container>
      </div>

      <Footer />
    </div>
  );
}
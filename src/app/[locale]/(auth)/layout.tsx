import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Funded For You",
  description: "Explore You Want",
};
import Container from "@/components/Global/Container";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <Container className="w-full min-h-screen  flex justify-center items-center py-20 px-5">

        <div className="flex justify-center items-center flex-col gap-5  min-h-full w-full">

          {children}
        </div>
        {/* Right Column: Promotional Section */}

      </Container>
    </div>
  );
}
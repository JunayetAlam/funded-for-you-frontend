import FDTabs from "@/components/FirmDetails/FDTabs";
import FirmDetails from "@/components/FirmDetails/FirmDetails";
import SingleOffer from "@/components/Forex_Features/Offers/SingleOffer";
import "@/styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funded For You",
  description: "Explore You Want",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  return (
    <div>
      <div className="space-y-12 relative">
        <FirmDetails slug={slug} />

        <div className="lg:sticky lg:top-22.5 bg-background z-30">
          <SingleOffer hideBlackHoles slug={slug} />
        </div>
        <FDTabs slug={slug} />
        <div>{children}</div>
      </div>

      {/* <Footer /> */}
    </div>
  );
}

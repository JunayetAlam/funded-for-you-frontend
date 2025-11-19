import type { Metadata } from "next";
import "@/styles/globals.css";
import Container from "@/components/Global/Container";
import FirmDetails from "@/components/FirmDetails/FirmDetails";
import FDTabs from "@/components/FirmDetails/FDTabs";
import SingleOffer from "@/components/Forex_Features/Offers/SingleOffer";
import { dummyOffers } from "@/data";
import TopOffer from "@/components/FirmDetails/TopOffer";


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
                
                <div className='lg:sticky lg:top-22.5 bg-background z-30'>
                    <SingleOffer hideBlackHoles offer={dummyOffers[0]} />
                </div>
                <FDTabs slug={slug} />
                <div>
                    {children}
                </div>
            </div>

            {/* <Footer /> */}
        </div>
    );
}
import type { Metadata } from "next";
import "@/styles/globals.css";
import Container from "@/components/Global/Container";
import FirmDetails from "@/components/FirmDetails/FirmDetails";
import FDTabs from "@/components/FirmDetails/FDTabs";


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
            <Container className="space-y-12">

                <FirmDetails slug={slug} />
                <FDTabs slug={slug} />
                <div>
                    {children}
                </div>
            </Container>

            {/* <Footer /> */}
        </div>
    );
}
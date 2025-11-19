// app/[slug]/page.tsx

import FirmDetails from "@/components/FirmDetails/FirmDetails";
import FirmOverview from "@/components/FirmDetails/FirmOverview";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return (
        <>
            <FirmOverview slug={slug} />
        </>
    );
}

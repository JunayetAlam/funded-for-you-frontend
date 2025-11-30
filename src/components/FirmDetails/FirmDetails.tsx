"use client";

import { useGetSingleFirmQuery } from "@/redux/api/firms.api";
import { SinglePropFirm } from "@/types/firm.types";
import FirmHeader, { FirmHeaderSkeleton } from "./FirmHeader";
import TopOffer from "./TopOffer";

export default function FirmDetails({ slug }: { slug: string }) {
  const { data, isLoading } = useGetSingleFirmQuery(slug);

  const company = data?.data as SinglePropFirm;

  console.log({ company });

  return (
    <div className="space-y-10 relative ">
      {isLoading ? <FirmHeaderSkeleton /> : <FirmHeader company={company} />}
      {isLoading ? null : (
        <TopOffer slug="slug" offers={company?.offers ?? []} />
      )}
    </div>
  );
}

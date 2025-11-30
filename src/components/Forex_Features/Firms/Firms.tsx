"use client";

import { useGetAllFirmsQuery } from "@/redux/api/firms.api";
import { usePathname } from "next/navigation";
import FirmAllFilters from "./FirmAllFilters";
import FirmsFilter from "./FirmsFilter";
import FirmTable from "./FirmTable";

export default function Firms() {
  const pathname = usePathname();
  const isFuturesPage = pathname.includes("futures");

  const { data: dataRaw, isLoading } = useGetAllFirmsQuery();
  // @ts-ignore
  const firms = dataRaw?.data || [];
  const firmsMeta = dataRaw?.meta || {};

  return (
    <div className="space-y-8 pb-20 md:pb-30">
      <FirmsFilter />
      <div className="flex">
        <div className="max-w-sm flex">
          <FirmAllFilters />
        </div>
        <FirmTable
          firms={firms}
          // @ts-ignore
          meta={firmsMeta}
          isFuturesPage={isFuturesPage}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

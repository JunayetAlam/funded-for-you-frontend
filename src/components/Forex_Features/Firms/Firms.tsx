"use client";

import { AddFirmDialog } from "@/components/FirmDetails/AddFirmDialog";
import { useQueryBuilder } from "@/hooks/usePagination";
import { useGetAllFirmsQuery } from "@/redux/api/firms.api";
import { useAppSelector } from "@/redux/store";
import { usePathname } from "next/navigation";
import FirmAllFilters from "./FirmAllFilters";
import FirmsFilter from "./FirmsFilter";
import FirmTable from "./FirmTable";

export default function Firms() {
  const { getParamsWithKey } = useQueryBuilder();

  const user = useAppSelector((state) => state.auth.user);

  console.log(user);

  const searchTerm = getParamsWithKey("searchTerm", undefined);
  const page = getParamsWithKey("page", 1);
  const firmType = getParamsWithKey("firmType", 1);
  const limit = getParamsWithKey("limit", 10);
  const range_maxAllocation = getParamsWithKey("platforms.array_id");
  const array_countries = getParamsWithKey("oneItemArray_countries");
  const paymentMethodsArray_id = getParamsWithKey("paymentMethods.array_id");
  const payoutMethodsArray_id = getParamsWithKey("payoutMethods.array_id");
  const array_typeOfInstruments = getParamsWithKey("platforms.array_id");
  const range_yearsInOperation = getParamsWithKey("platforms.array_id");
  const brokersArray_id = getParamsWithKey("platforms.array_id");
  const arrayTypeOfInstruments = getParamsWithKey("platforms.array_id");
  const platformsArray_id = getParamsWithKey("platforms.array_id");
  const sort = getParamsWithKey("sort");

  const pathname = usePathname();
  const isFuturesPage = pathname.includes("futures");

  const {
    data: dataRaw,
    isLoading,
    isFetching,
  } = useGetAllFirmsQuery([
    searchTerm,
    page,
    limit,
    range_maxAllocation,
    array_countries,
    paymentMethodsArray_id,
    payoutMethodsArray_id,
    array_typeOfInstruments,
    range_yearsInOperation,
    brokersArray_id,
    arrayTypeOfInstruments,
    platformsArray_id,
    sort,
  ]);

  const firms = dataRaw?.data || [];
  const firmsMeta = dataRaw?.meta || {};

  return (
    <div className="space-y-8 pb-20 md:pb-30">
      <div className="flex items-center justify-between w-full">
        <FirmsFilter />

        {user?.role === "SUPER_ADMIN" && <AddFirmDialog />}
      </div>

      <div className="flex">
        <div className="max-w-sm flex items-center justify-between">
          <FirmAllFilters />
        </div>

        <FirmTable
          firms={firms}
          // @ts-ignore
          meta={firmsMeta}
          isFuturesPage={isFuturesPage}
          isLoading={isLoading || isFetching}
        />
      </div>
    </div>
  );
}

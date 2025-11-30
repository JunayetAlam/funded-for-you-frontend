"use client";
import { useGetAllOffersQuery } from "@/redux/api/offerApi";
import { useSearchParams } from "next/navigation";
import OfferFilter from "./OfferFilter";
import OfferList from "./OfferList";

export default function Offers() {
  const searchParams = useSearchParams();
  console.log("🚀 ~ Offers ~ searchParams:", searchParams);
  const currentPage = Number(searchParams.get("page") || 1);
  const searchTerm = searchParams.get("search") || "";
  const isExclusive = searchParams.get("isExclusive") === "true";
  const isCurrentMonth = searchParams.get("isCurrentMonth") === "true";

  // Build filter parameters from URL query params
  const getFilterParams = () => {
    const params: {
      page: number;
      limit: number;
      searchTerm?: string;
      isExclusive?: boolean;
      isCurrentMonth?: boolean;
    } = {
      page: currentPage,
      limit: 10,
    };

    // Add search term if exists
    if (searchTerm) {
      params.searchTerm = searchTerm;
    }

    // Add filter parameters if they exist
    if (isExclusive) {
      params.isExclusive = true;
    }

    if (isCurrentMonth) {
      params.isCurrentMonth = true;
    }

    return params;
  };
  console.log("🚀 ~ getFilterParams ~ getFilterParams:", getFilterParams());

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetAllOffersQuery(getFilterParams());

  return (
    <div className="space-y-8 pb-20 md:pb-30">
      <OfferFilter />
      <OfferList
        data={data}
        isLoading={isLoading}
        isFetching={isFetching}
        isError={isError}
        error={error}
        refetch={refetch}
      />
    </div>
  );
}

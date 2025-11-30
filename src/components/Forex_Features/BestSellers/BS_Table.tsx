"use client";
import { Pagination } from "@/components/Global/Pagination";
import { PropFirm_T } from "@/types/firm.types";
import BS_Row from "./BS_Row";
import { useGetAllBestSellersQuery } from "@/redux/api/bestSellerApi";
import { OfferCardSkeleton } from "../Offers/Skeleton";

export default function BS_Table() {
  const { data, isLoading } = useGetAllBestSellersQuery([]);

  if (isLoading)
    return (
      <div className="space-y-8">
        <OfferCardSkeleton />
        <OfferCardSkeleton />
        <OfferCardSkeleton />
      </div>
    );
  const bestSellers = data?.data || [];

  return (
    <div className="space-y-8">
      {bestSellers?.map((item, idx) => (
        <BS_Row company={item} key={idx} />
      ))}
      <Pagination totalPages={5} />
    </div>
  );
}

"use client";
import { Pagination } from "@/components/Global/Pagination";
import { dummyOffers } from "@/data";
import React, { useEffect } from "react";
import SingleOffer from "./SingleOffer";
import { OfferListSkeleton } from "./Skeleton";

export default function OfferList({ companySlug }: { companySlug?: string }) {
  const [isLoading, setIsLoading] = React.useState(false);

  // Dummy loader
  useEffect(() => {
    let timeoutId = setTimeout(() => {
      setIsLoading(true);
    }, 2000);

    () => {
      clearTimeout(timeoutId);
    };
  });

  return (
    <div className="space-y-8">
      {isLoading ? (
        dummyOffers.map((item, idx) => <SingleOffer offer={item} key={idx} />)
      ) : (
        <OfferListSkeleton count={3} />
      )}
      <Pagination totalPages={5} />
    </div>
  );
}

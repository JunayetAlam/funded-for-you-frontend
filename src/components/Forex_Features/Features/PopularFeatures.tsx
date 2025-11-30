"use client";

import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { FaTrophy } from "react-icons/fa";
import { useTranslations } from "next-intl";
import Image, { StaticImageData } from "next/image";
import { cn } from "@/lib/utils";
import LinearBorder from "@/components/Global/LinearBorder";
import defaultCompanyImg from "@/assets/companyIcon.png";
import { useGetAllOfferFirmsQuery } from "@/redux/api/firms.api";

type Company = {
  id: string;
  title: string;
  off: number;
  logoUrl: string | StaticImageData;
  position: number;
  offerPercentage: number;
};

export default function PopularFeatures() {
  const { data: allOfferData } = useGetAllOfferFirmsQuery({});
  console.log("this is dataxaxxaxaxaaxaxaxaxa", allOfferData?.data);
  const t = useTranslations("Features");

  return (
    <Card className="relative">
      <CardContent className="space-y-8 pb-1">
        <div className="font-bold text-lg md:text-xl flex justify-between items-center">
          <div className="flex items-center gap-2">
            {t("mostPopularTitle")} <FaTrophy className="text-yellow-500" />
          </div>
        </div>

        <div className="flex flex-col gap-5">
          {allOfferData?.data?.map((item: any) => (
            <CompanyCard key={item.id} item={item} offLabel={t("offLabel")} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

const CompanyCard = ({
  item,
  offLabel,
}: {
  item: Company;
  offLabel: string;
}) => {
  return (
    <div className="border-primary border rounded-lg p-2.5 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <FaTrophy
          className={cn(
            "text-xl",
            item.position === 1 && "text-yellow-500",
            item.position === 2 && "text-[#FEC8AE]",
            item.position === 3 && "text-[#6C6D6C]"
          )}
        />
        <div className="bg-primary3 max-w-max p-2 rounded-full">
          <div className="w-6 aspect-square relative">
            <Image
              src={item.logoUrl}
              alt="image"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <h2 className="text-base md:text-xl font-semibold">{item.title}</h2>
      </div>
      {item?.offerPercentage ? (
        <LinearBorder className="rounded-lg" className2="rounded-lg">
          <div className="px-4 py-2">
            {item.offerPercentage}% {offLabel}
          </div>
        </LinearBorder>
      ) : null}
    </div>
  );
};

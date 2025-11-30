"use client";
import DiscountCard from "@/components/Global/DiscountCard";
import LinearBorder from "@/components/Global/LinearBorder";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import BS_ArrowBtn from "./BS_ArrowBtn";
import { useTranslations } from "next-intl";
import { BestSeller } from "@/types/best-seller.type";
import { Link } from "@/i18n/navigation";
export default function BS_Row({ company }: { company: BestSeller }) {
  const t = useTranslations("BestSellers");
  return (
    <LinearBorder className="rounded-2xl max-w-full" className2="rounded-2xl">
      <div className="p-4 md:p-8 flex justify-between items-center gap-4 md:gap-10">
        <Link
          href={`/firms/${company.firm?.slug}`}
          className="flex items-center gap-2"
        >
          <div className="bg-primary3 max-w-max p-1 rounded-full">
            <div className="w-6 md:w-9 xl:w-11 aspect-square relative">
              <Image
                src={company.firm?.logoUrl || ""}
                alt="image"
                fill
                className="object-cover rounded-full "
              />
            </div>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold">
            {company.firm?.title || ""}
          </h2>
        </Link>
        <div className="flex justify-center items-center gap-2 md:gap-4">
          <DiscountCard
            discount={{
              code: company.firm?.offers[0].code || "",
              description: company.firm?.offers[0].code || "",
              offerPercentage: company.firm?.offers[0].offerPercentage || 0,
            }}
          />
          <div className="h-12 border-r border-foreground/30 hidden md:block" />
          <Button linearClassName="hidden md:block" variant={"outline"}>
            {t("seeAllOffers")}
          </Button>
          <BS_ArrowBtn />
        </div>
      </div>
    </LinearBorder>
  );
}

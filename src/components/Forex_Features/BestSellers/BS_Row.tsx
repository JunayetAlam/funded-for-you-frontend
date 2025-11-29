import DiscountCard from "@/components/Global/DiscountCard";
import LinearBorder from "@/components/Global/LinearBorder";
import { Button } from "@/components/ui/button";
import { PropFirm_T } from "@/types/firm.types";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import BS_ArrowBtn from "./BS_ArrowBtn";
export default async function BS_Row({ company }: { company: PropFirm_T }) {
  const t = await getTranslations("BestSellers");
  return (
    <LinearBorder className="rounded-2xl max-w-full" className2="rounded-2xl">
      <div className="p-4 md:p-8 flex justify-between items-center gap-4 md:gap-10">
        <div className="flex items-center gap-2">
          <div className="bg-primary3 max-w-max p-2 rounded-full">
            <div className="w-5 md:w-8 xl:w-10 aspect-square relative">
              <Image
                src={company.logoUrl}
                alt="image"
                fill
                className="object-cover"
              />
            </div>
          </div>
          <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold">
            {company.title}
          </h2>
        </div>
        <div className="flex justify-center items-center gap-2 md:gap-4">
          <DiscountCard discount={company.offers} />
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

import { Copy, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import NumberByLanguage from "./NumberByLanguage";

export default function DiscountCard({
  discount,
}: {
  discount: {
    code: string;
    description: string;
    offerPercentage: number;
  };
}) {
  const t = useTranslations("Features");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(discount.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div
      onClick={handleCopy}
      className="px-2 py-1 rounded-xl bg-linear-to-t from-primary1 to-primary2 space-y-1 cursor-pointer select-none"
    >
      <h1 className="font-semibold text-sm sm:text-base md:text-lg text-center">
        <NumberByLanguage numberTitle={t("offLabel")} percent>
          {discount?.offerPercentage}
        </NumberByLanguage>
      </h1>

      <div className="w-full rounded-lg md:rounded-xl bg-background/70 py-1.5 flex justify-center items-center gap-2 text-xs sm:text-sm md:text-base font-medium px-4 md:px-8 ">
        {discount?.code}
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </div>
    </div>
  );
}

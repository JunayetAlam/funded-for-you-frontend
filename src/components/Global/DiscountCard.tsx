import { Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import NumberByLanguage from "./NumberByLanguage";

export default async function DiscountCard({ discount }: { discount: number }) {
    const t = await getTranslations('Features');
    return (
        <div className="px-2 py-1 rounded-xl bg-linear-to-t from-primary1 to-primary2 space-y-1 cursor-pointer">
            <h1 className="font-semibold text-sm  sm:text-base md:text-lg text-center">
                <span><NumberByLanguage numberTitle={t('offLabel')} percent>{discount}</NumberByLanguage></span>
            </h1>
            <div className="w-full rounded-lg md:rounded-xl bg-background/70 py-1.5 flex justify-center items-center gap-2 text-xs sm:text-sm md:text-base  font-medium px-4 md:px-8">
                MATCH <Copy size={16} />
            </div>
        </div>
    );
}
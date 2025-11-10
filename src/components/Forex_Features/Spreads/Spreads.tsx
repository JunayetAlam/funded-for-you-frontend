import SectionTitle from "@/components/Global/SectionTitle";
import SpreadFilter from "./SpreadFilter";
import FirmAllFilters from "../Firms/FirmAllFilters";
import SpreadTable from "./SpreadTable";
import { getTranslations } from "next-intl/server";

export default async function Spreads() {
    const t = await getTranslations("Spread");

    return (
        <div className="space-y-8">
            <SectionTitle
                title={t("title")}
                subtitle={t("subtitle")}
            />
            <SpreadFilter />
            <div className='flex'>
                <div className='max-w-sm flex'>
                    <FirmAllFilters />
                </div>
                <SpreadTable />
            </div>
        </div>
    );
}

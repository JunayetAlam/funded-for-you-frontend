import SectionTitle from "@/components/Global/SectionTitle";
import SpreadFilter from "./SpreadFilter";
import FirmAllFilters from "../Firms/FirmAllFilters";
import SpreadTable from "./SpreadTable";

export default function Spreads() {
    return (
        <div className="space-y-8">
            <SectionTitle
                title="Best Prop Firm Spreads"
                subtitle="Compare prop firm spreads and commissions across top prop firms to optimize your trading performance. Currently covering MT5/Platform5, more firms platforms will be added soon."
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
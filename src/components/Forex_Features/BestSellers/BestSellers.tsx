import SectionTitle from "@/components/Global/SectionTitle";
import BS_Filter from "./BS_Filter";
import BS_Table from "./BS_Table";

export default function BestSellers() {
    return (
        <div className='space-y-8 pb-20 md:pb-30'>
            <SectionTitle
                title="Best Sellers"
                subtitle="Discover the firms traders are choosing right now"
            />
            <BS_Filter />

            <BS_Table />
            
        </div>
    );
}
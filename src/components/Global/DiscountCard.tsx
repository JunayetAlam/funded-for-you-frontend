import { Copy } from "lucide-react";

export default function DiscountCard({ discount }: { discount: number }) {
    return (
        <div className="px-2 py-1 rounded-xl bg-linear-to-t from-primary1 to-primary2 space-y-1 cursor-pointer">
            <h1 className="font-semibold text-sm  sm:text-base md:text-lg text-center">{discount}% Off</h1>
            <div className="w-full rounded-lg md:rounded-xl bg-background/70 py-1.5 flex justify-center items-center gap-2 text-xs sm:text-sm md:text-base  font-medium px-4 md:px-8">
                Match <Copy size={16} />
            </div>
        </div>
    );
}
import { Copy } from "lucide-react";

export default function DiscountCard() {
    return (
        <div className="px-2 py-1 rounded-xl bg-linear-to-t from-primary1 to-primary2 space-y-1 cursor-pointer">
            <h1 className="font-semibold text-lg text-center">10% Off</h1>
            <div className="w-full rounded-xl bg-background/70 py-1.5 flex justify-center items-center gap-2 text-base  font-medium px-8">
                Match <Copy size={16} />
            </div>
        </div>
    );
}
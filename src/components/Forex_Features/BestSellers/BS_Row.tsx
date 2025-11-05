import LinearBorder from "@/components/Global/LinearBorder";
import defaultComImage from '@/assets/companyIcon.png'
import Image from "next/image";
import DiscountCard from "@/components/Global/DiscountCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { TDummyCompany } from "@/data";
export default function BS_Row({ company }: { company: TDummyCompany }) {
    return (
        <LinearBorder className="rounded-2xl max-w-full" className2="rounded-2xl">
            <div className="p-4 md:p-8 flex justify-between items-center gap-4 md:gap-10">
                <div className="flex items-center gap-2">
                    <div className="bg-primary3 max-w-max p-2 rounded-full">
                        <div className="w-5 md:w-8 xl:w-10 aspect-square relative">
                            <Image src={company.image} alt="image" fill className="object-cover" />
                        </div>
                    </div>
                    <h2 className="text-sm sm:text-base md:text-lg xl:text-xl font-semibold">{company.name}</h2>
                </div>
                <div className="flex justify-center items-center gap-2 md:gap-4">
                    <DiscountCard discount={company.discount} />
                    <div className="h-12 border-r border-foreground/30 hidden md:block" />
                    <Button
                        linearClassName="hidden md:block"
                        variant={'outline'}
                    >
                        See all offers
                    </Button>
                    <Button
                        size={'icon'}
                        variant={'outline2'}
                    >
                        <ArrowRight />
                    </Button>
                </div>
            </div>
        </LinearBorder>
    );
}
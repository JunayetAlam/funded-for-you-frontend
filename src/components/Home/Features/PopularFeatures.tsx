import { Card, CardContent } from '@/components/ui/card';
import React from 'react';
import { FaFire, FaTrophy } from 'react-icons/fa';
type Company = { id: string; name: string; off: number; image: string | StaticImageData, position: number };
import defaultCompanyImg from '@/assets/companyIcon.png';
import Image, { StaticImageData } from 'next/image';
import LinearBorder from '@/components/Global/LinearBorder';
import { cn } from '@/lib/utils';


const companies: Company[] = [
    { id: '1', name: 'TechNova', off: 10, image: defaultCompanyImg, position: 1 },
    { id: '2', name: 'GreenLeaf', off: 15, image: defaultCompanyImg, position: 2 },
    { id: '3', name: 'AquaPure', off: 5, image: defaultCompanyImg, position: 3 },
];

export default function PopularFeatures() {
    return (
        <Card className='relative'>
            <CardContent className="space-y-8 pb-1">
                <div className="font-bold text-lg md:text-xl flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        Most Popular Futures prop Firms <FaTrophy className="text-yellow-500" />
                    </div>
                </div>
                <div className='flex flex-col gap-5'>
                    {
                        companies.map(item => <CompanyCard key={item.id} item={item} />)
                    }
                </div>
            </CardContent>
        </Card>
    );
}



const CompanyCard = ({ item }: { item: Company }) => {
    return (
        <div className="border-primary border rounded-lg p-2.5 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <FaTrophy className={cn(' text-xl', item.position === 1 && 'text-yellow-500', item.position === 2 && 'text-[#FEC8AE]', item.position === 3 && 'text-[#6C6D6C]')} />
                <div className="bg-primary3 max-w-max p-2 rounded-full">

                    <div className="w-6 aspect-square relative">
                        <Image src={item.image} alt="image" fill className="object-cover" />
                    </div>
                </div>
                <h2 className="text-base md:text-xl font-semibold">{item.name}</h2>
            </div>
            <LinearBorder className="rounded-lg" className2="rounded-lg">
                <div className="px-4 py-2">{item.off}% OFF</div>
            </LinearBorder>
        </div>
    );
};

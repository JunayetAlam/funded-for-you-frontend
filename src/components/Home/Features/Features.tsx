'use client'

import Container from '@/components/Global/Container';
import LinearBorder from '@/components/Global/LinearBorder';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { ChevronLeft } from 'lucide-react';
import { FaFire } from 'react-icons/fa';
import defaultCompanyImg from '@/assets/companyIcon.png';
import Image, { StaticImageData } from 'next/image';
import {
    Carousel,
    CarouselApi,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel';
import { useEffect, useState } from 'react';

type Company = { id: string; name: string; off: number; image: string | StaticImageData };

export default function Features() {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    const companies: Company[] = [
        { id: '1', name: 'TechNova', off: 10, image: defaultCompanyImg },
        { id: '2', name: 'GreenLeaf', off: 15, image: defaultCompanyImg },
        { id: '3', name: 'AquaPure', off: 5, image: defaultCompanyImg },
        { id: '4', name: 'Skyline Corp', off: 20, image: defaultCompanyImg },
        { id: '5', name: 'UrbanVibe', off: 12, image: defaultCompanyImg },
        { id: '6', name: 'NextWave', off: 8, image: defaultCompanyImg },
        { id: '7', name: 'BluePeak', off: 18, image: defaultCompanyImg },
        { id: '8', name: 'Solaris', off: 25, image: defaultCompanyImg },
        { id: '9', name: 'EcoSphere', off: 7, image: defaultCompanyImg },
        { id: '10', name: 'QuantumWorks', off: 30, image: defaultCompanyImg },
    ];

    // group companies into pairs (2 per slide)
    const groupedCompanies: Company[][] = [];
    for (let i = 0; i < companies.length; i += 2) {
        groupedCompanies.push(companies.slice(i, i + 2));
    }

    useEffect(() => {
        if (!api) return;
        setCurrent(api.selectedScrollSnap());
        api.on('select', () => setCurrent(api.selectedScrollSnap()));
    }, [api]);

    const totalSlides = groupedCompanies.length;

    const scrollPrev = () => {
        if (current > 0) api?.scrollPrev();
    };

    const scrollNext = () => {
        if (current < totalSlides - 1) api?.scrollNext();
    };

    return (
        <Container>
            <Card>
                <CardContent className="space-y-8 pb-1">
                    {/* Header Section */}
                    <div className="font-bold text-lg md:text-xl flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            October Futures Offers <FaFire className="text-primary" />
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-2 mt-6">
                            <LinearBorder
                                className={cn(current === 0 && 'opacity-50 cursor-not-allowed')}
                            >
                                <div
                                    className={cn(
                                        'cursor-pointer p-1',
                                        current === 0 && 'pointer-events-none'
                                    )}
                                    onClick={scrollPrev}
                                >
                                    <ChevronLeft />
                                </div>
                            </LinearBorder>

                            {/* Dots */}
                            {Array.from({ length: totalSlides }).map((_, idx) => (
                                <div
                                    key={idx}
                                    className={cn(
                                        'rounded-full w-3 aspect-square',
                                        idx <= current
                                            ? 'bg-linear-to-t from-primary1 to-primary2'
                                            : 'bg-gray-600'
                                    )}
                                />
                            ))}

                            <LinearBorder
                                className={cn(
                                    current === totalSlides - 1 && 'opacity-50 cursor-not-allowed'
                                )}
                            >
                                <div
                                    className={cn(
                                        'cursor-pointer rotate-180 p-1',
                                        current === totalSlides - 1 && 'pointer-events-none'
                                    )}
                                    onClick={scrollNext}
                                >
                                    <ChevronLeft />
                                </div>
                            </LinearBorder>
                        </div>
                    </div>

                    {/* Carousel */}
                    <Carousel
                        opts={{
                            align: 'start',
                            loop: false,
                        }}
                        className="w-full"
                        setApi={setApi}
                    >
                        <CarouselContent className="-ml-2 md:-ml-4">
                            {groupedCompanies.map((group, idx) => (
                                <CarouselItem key={idx} className="pl-2 md:pl-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {group.map((item) => (
                                            <CompanyCard key={item.id} item={item} />
                                        ))}
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </CardContent>
            </Card>
        </Container>
    );
}

const CompanyCard = ({ item }: { item: Company }) => {
    return (
        <div className="border-primary border rounded-lg p-5 flex justify-between items-center">
            <div className="flex items-center gap-2">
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

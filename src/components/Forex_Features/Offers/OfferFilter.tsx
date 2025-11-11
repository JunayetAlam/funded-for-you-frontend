'use client'

import SearchForm from '@/components/Forms/SearchForm';
import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaFire } from 'react-icons/fa';
import { FaTag } from 'react-icons/fa6';
import { RiDiscountPercentFill } from "react-icons/ri";
import { useTranslations } from 'next-intl'; // assuming you use next-intl

export default function OfferFilter() {
    const t = useTranslations('Offers'); // or the appropriate namespace
    const searchParams = useSearchParams();
    const router = useRouter();
    const category = searchParams.get('category') || '';

    const categories = [
        { name: t('octoberForexOffers'), value: t('octoberForexOffers').toUpperCase(), icon: FaFire },
        { name: t('exclusiveOffers'), value: t('exclusiveOffers').toUpperCase(), icon: FaTag },
        { name: t('allCurrentOffers'), value: '', icon: RiDiscountPercentFill, defaultIconDesign: 'text-foreground/50' },
    ];

    const handleSetCategory = (value: string) => {
        handleSetSearchParams({ category: value }, searchParams, router)
    }

    return (
        <div className='flex justify-between md:items-center flex-col lg:flex-row gap-5'>
            <div className='flex items-center gap-2 md:gap-4 overflow-auto'>
                {
                    categories.map(item => {
                        const isActive = item.value === category;
                        return <Button
                            key={item.value || item.name}
                            onClick={() => handleSetCategory(item.value)}
                            variant={'outline'}
                            className={cn('text-foreground/70', isActive && 'text-foreground font-medium')}
                        >
                            {item?.icon && <item.icon
                                className={cn('text-primary', isActive && 'text-success', item?.defaultIconDesign)}
                            />}
                            {item.name}
                        </Button>
                    })
                }
            </div>
            <SearchForm />
        </div>
    );
}

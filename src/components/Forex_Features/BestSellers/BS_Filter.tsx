'use client'

import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { IconType } from 'react-icons/lib';
import { useTranslations } from 'next-intl';

export default function BS_Filter() {
    const t = useTranslations('BestSellers');
    const searchParams = useSearchParams();
    const router = useRouter();

    const categories: { name: string; value: string; icon?: IconType }[] = [
        { name: t('all'), value: '' },
        { name: t('crypto'), value: 'POPULAR' },
        { name: t('stock'), value: 'NEW' },
    ];

    const dateRange: { name: string; value: string; icon?: IconType }[] = [
        { name: t('weekly'), value: 'WEEKLY' },
        { name: t('monthly'), value: 'MONTHLY' },
    ];

    const category = searchParams.get('category') || '';
    const date_range = searchParams.get('date_range') || '';

    const handleSetUrl = (value: Record<string, string>) => {
        handleSetSearchParams(value, searchParams, router);
    };

    return (
        <div className='flex gap-2 md:gap-4 items-center justify-between'>
            <div className='flex gap-2 md:gap-4 items-center'>
                {categories.map((item) => {
                    const isActive = category === item.value;
                    return (
                        <Button
                            key={item.value}
                            className='px-3! sm:px-6! text-xs sm:text-sm'
                            onClick={() => handleSetUrl({ category: item.value })}
                            variant={isActive ? 'outline' : 'outline2'}
                        >
                            {item.icon && (
                                <item.icon className={cn('text-primary', isActive && 'text-foreground')} />
                            )}
                            {item.name}
                        </Button>
                    );
                })}
            </div>

            <div className='flex gap-2 md:gap-4 items-center'>
                {dateRange.map((item) => {
                    const isActive = date_range === item.value;
                    return (
                        <Button
                            key={item.value}
                            className='px-3! sm:px-6! text-xs sm:text-sm'
                            onClick={() => handleSetUrl({ date_range: item.value })}
                            variant={isActive ? 'outline' : 'outline2'}
                        >
                            {item.icon && (
                                <item.icon className={cn('text-primary', isActive && 'text-foreground')} />
                            )}
                            {item.name}
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}

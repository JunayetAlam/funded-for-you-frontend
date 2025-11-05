'use client'
import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { ListFilter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaFire } from 'react-icons/fa';
import { FaThumbsUp } from 'react-icons/fa6';
import { IconType } from 'react-icons/lib';
const categories: { name: string, value: string, icon?: IconType }[] = [
    { name: 'All', value: '' },
    { name: 'Crypto', value: 'POPULAR' },
    { name: 'Stock', value: 'NEW' },
]
const dateRange: { name: string, value: string, icon?: IconType }[] = [
    { name: 'Weekly', value: 'WEEKLY' },
    { name: 'Monthly', value: 'MONTHLY' },
]
export default function BS_Filter() {
    const searchParams = useSearchParams();
    const router = useRouter()
    const category = searchParams.get('category') || '';
    const date_range = searchParams.get('date_range') || '';
    const handleSetUrl = (value: Record<string, string>) => {
        handleSetSearchParams(value, searchParams, router)
    }
    return (
        <div className='flex gap-2 md:gap-4 items-center justify-between'>
            
            <div className='flex gap-2 md:gap-4 items-center'>
                {
                    categories.map(item => {
                        const isActive = category === item.value
                        return <Button
                            className='px-3! sm:px-6! text-xs sm:text-sm'
                            onClick={() => handleSetUrl({ category: item.value })}
                            variant={isActive ? 'outline' : 'outline2'}>
                            {item.icon && <item.icon className={cn('text-primary', isActive && 'text-foreground')} />}
                            {item.name}

                        </Button>
                    })
                }
            </div>
            <div className='flex gap-2 md:gap-4 items-center'>
                {
                    dateRange.map(item => {
                        const isActive = date_range === item.value
                        return <Button
                            className='px-3! sm:px-6! text-xs sm:text-sm'
                            onClick={() => handleSetUrl({ date_range: item.value })}
                            variant={isActive ? 'outline' : 'outline2'}>
                            {item.icon && <item.icon className={cn('text-primary', isActive && 'text-foreground')} />}
                            {item.name}

                        </Button>
                    })
                }
            </div>

        </div>
    );
}
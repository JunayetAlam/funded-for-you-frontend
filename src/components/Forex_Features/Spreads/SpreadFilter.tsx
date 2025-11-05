'use client'
import SearchForm from '@/components/Forms/SearchForm';
import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { ListFilter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaFire } from 'react-icons/fa';
import { FaThumbsUp } from 'react-icons/fa6';
import { IconType } from 'react-icons/lib';
const categories: { name: string, value: string, icon?: IconType }[] = [
    { name: "Popular", value: "" },
    { name: "Forex", value: "FOREX" },
    { name: "Crypto", value: "CRYPTO" },
    { name: "Indices", value: "INDICES" },
    { name: "Metals", value: "METALS" },
]

export default function SpreadFilter() {
    const searchParams = useSearchParams();
    const router = useRouter()
    const category = searchParams.get('category') || '';
     const filterOpen = searchParams.get('filterOpen') === 'true' ? true : false;
    const handleSetUrl = (value: Record<string, string>) => {
        handleSetSearchParams(value, searchParams, router)
    }

    return (
        <div className='flex gap-2 md:gap-4 items-center justify-between'>

            <div className='flex gap-2 md:gap-4 items-center'>
                <Button
                    className='px-3! sm:px-6! text-xs sm:text-sm'
                    onClick={() => {
                        handleSetUrl({ filterOpen: filterOpen ? '' : 'true' })
                    }}
                    variant={filterOpen ? 'defaultBH' : 'secondary'}>
                    <ListFilter /> Filter
                </Button>
                {
                    categories.map(item => {
                        const isActive = category === item.value
                        return <Button
                            className='px-3! sm:px-6! text-xs sm:text-sm'
                            onClick={() => handleSetUrl({ category: item.value })}
                            variant={isActive ? 'default' : 'outline'}>
                            {item.icon && <item.icon className={cn('text-primary', isActive && 'text-foreground')} />}
                            {item.name}

                        </Button>
                    })
                }
            </div>
            <SearchForm />

        </div>
    );
}
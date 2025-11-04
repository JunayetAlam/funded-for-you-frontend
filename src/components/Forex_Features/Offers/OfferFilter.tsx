'use client'
import SearchForm from '@/components/Forms/SearchForm';
import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaFire } from 'react-icons/fa';
import { FaTag } from 'react-icons/fa6';
import { RiDiscountPercentFill } from "react-icons/ri";
const categories = [
    { name: 'October Forex Offers', value: 'October Forex Offers'.toUpperCase(), icon: FaFire },
    { name: 'Exclusive Offers', value: 'Exclusive Offers'.toUpperCase(), icon: FaTag },
    { name: 'All Current Offers', value: '', icon: RiDiscountPercentFill, defaultIconDesign: 'text-foreground/50' },
]
export default function OfferFilter() {
    const searchParams = useSearchParams();

    const router = useRouter();
    const category = searchParams.get('category') || '';



    const handleSetCategory = (value: string) => {
        handleSetSearchParams({ category: value }, searchParams, router)
    }

    return (
        <div className='flex justify-between md:items-center flex-col lg:flex-row gap-5'>
            <div className='flex items-center gap-2 md:gap-4 overflow-auto'>
                {
                    categories.map(item => {
                        const isActive = item.value === category
                        return <Button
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
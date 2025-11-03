'use client'
import CustomForm from '@/components/Forms/CustomForm';
import CustomInput from '@/components/Forms/CustomInput';
import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FieldValues } from 'react-hook-form';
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
    const search = searchParams.get('search') || ''

    const defaultValues = {
        search: search,
    }
    const handleSetCategory = (value: string) => {
        handleSetSearchParams({ category: value }, searchParams, router)
    }
    const handleSubmit = async (data: FieldValues) => {
        console.log(data)
        handleSetSearchParams(data, searchParams, router)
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
            <div className='max-w-sm w-full'>
                <CustomForm
                    onSubmit={handleSubmit}
                    defaultValues={defaultValues}
                    className=""
                >
                    <CustomInput
                        type='search'
                        name='search'
                        fieldClassName='h-11'
                        placeholder='Search Here'
                        RightIconWidth={45}
                        RightIcon={<Button size={'sm'} ><Search /></Button>}
                    ></CustomInput>
                </CustomForm>
            </div>
        </div>
    );
}
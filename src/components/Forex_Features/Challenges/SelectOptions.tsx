import CustomSlider from '@/components/Global/CustomSlider';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Slider } from '@/components/ui/slider';
import { formatCurrencyShort } from '@/lib/formatCurrencyShort ';
import { handleSetSearchParams } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
type PropType = {
    cols?: number,
    options: { name: string, value: string, }[],
    name: string,
    title: string,
    custom?: {
        show: true,
        max: number,
        min: number,
        identifier?: string
    }
}
export default function SelectOptions({ cols, options, name, title, custom }: PropType) {

    const searchParams = useSearchParams();
    const categoriesText = searchParams.get(name) || ''
    const categories = categoriesText ? categoriesText.split(',') : [];
    const range = (
        searchParams.get(`${name}_range`) ? searchParams.get(`${name}_range`)?.split(',') : []
    )?.map(item => Number(item)) || []
    const isCustom = searchParams.get(`${name}_range`) ? true : false
    const router = useRouter()

    const handleSetCategory = (value: string) => {
        const isExist = categories.find(item => item === value);
        const newCategories = isExist ? categories.filter(item => item !== value) : [...categories, value]
        handleSetSearchParams({ [name]: newCategories.join(','), [`${name}_range`]: '' }, searchParams, router)
    }
    const handleSetRange = (range: string) => {
        handleSetSearchParams({ [`${name}_range`]: range, [name]: '' }, searchParams, router)
    }
    const showingText = isCustom ?
        `${custom?.identifier || '$'}${formatCurrencyShort(range[0], false)} - ${custom?.identifier || '$'}${formatCurrencyShort(range[1], false)}`
        :
        categories.length < 1 ?
            'Select' : categories.length === 1 ?
                options.find(item => item.value === categories[0])?.name : 'Multiple'
    const usableCols = cols ? cols : options.length < 6 ? 2 : options.length > 7 ? 4 : 3
    return (

        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div>
                    <Button
                        variant={'outline'}
                    >
                        {title}: <span>{showingText}</span> <ChevronDown />
                    </Button>
                </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="p-2">
                <div className='p-2 space-y-4'>
                    <h2 className='text-sm font-semibold'>Select One or Multiple Options  </h2>
                    <div className='grid gap-2'
                        style={{
                            gridTemplateColumns: `repeat(${usableCols}, 1fr)`
                        }}
                    >
                        {
                            options.map(item => {
                                const isExist = categories.find(cat => cat === item.value);
                                return <Button
                                    onClick={() => handleSetCategory(item.value)}
                                    className='w-full'
                                    variant={isExist ? 'outline' : 'outline2'}
                                    key={item.value}>
                                    {item.name}
                                </Button>
                            })
                        }
                    </div>
                    {
                        custom && custom.show && <>
                            <Button
                                onClick={() => handleSetRange(isCustom ? '' : [custom.min, custom.max].join(','))}
                                size={'lg'}
                                className='w-full'
                                variant={isCustom ? 'outline' : 'outline2'}
                            >
                                Custom
                            </Button>
                            {
                                isCustom && <CustomSlider
                                    min={custom.min}
                                    max={custom.max}
                                    extraQuery={{ [name]: '' }}
                                    name={`${name}_range`}
                                />
                            }
                        </>
                    }
                </div>
            </DropdownMenuContent>
        </DropdownMenu>

    );
}
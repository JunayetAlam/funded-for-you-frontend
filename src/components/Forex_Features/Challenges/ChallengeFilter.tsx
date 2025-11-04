'use client'
import SearchForm from '@/components/Forms/SearchForm';
import { Button } from '@/components/ui/button';
import { cn, handleSetSearchParams } from '@/lib/utils';
import { ChevronDown, ListFilter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import LinearBorder from '@/components/Global/LinearBorder';
import SelectOptions from './SelectOptions';

export default function ChallengeFilter() {
    const searchParams = useSearchParams();
    const router = useRouter()
    const category = searchParams.get('category') || '';
    const filterOpen = searchParams.get('filterOpen') === 'true' ? true : false;
    const handleSetCategory = (value: Record<string, string>) => {
        handleSetSearchParams(value, searchParams, router)
    }
    return (
        <div className='flex justify-between md:items-center flex-col lg:flex-row gap-5'>
            <div className='flex gap-2 md:gap-4 items-center'>
                <Button
                    className='px-3! sm:px-6! text-xs sm:text-sm'
                    onClick={() => {
                        handleSetCategory({ filterOpen: filterOpen ? '' : 'true' })
                    }}
                    variant={filterOpen ? 'defaultBH' : 'secondary'}>
                    <ListFilter /> Filter
                </Button>

                <SelectOptions name='assets' title='Assets' options={[
                    { name: 'FX', value: 'FX' },
                    { name: 'Stocks', value: 'Stocks' },
                    { name: 'Crypto', value: 'Crypto' },
                ]}
                    cols={3}
                />
                <SelectOptions name='size' title='Size' options={[
                    { name: '$5K', value: '5000' },
                    { name: '$10K', value: '10000' },
                    { name: '$30K', value: '30000' },
                    { name: '$75K', value: '75000' },
                    { name: '$120K', value: '120000' },
                    { name: '$200K', value: '200000' },
                    { name: '$350K', value: '350000' },
                    { name: '$500K', value: '500000' },
                ]}
                    custom={{
                        show: true,
                        max: 2000000,
                        min: 600,
                    }}
                />
                <SelectOptions name='steps' title='Steps' options={[
                    { name: 'Instant', value: 'Instant' },
                    { name: '1 Step', value: '1' },
                    { name: '2 Step', value: '2' },
                    { name: '3 Step', value: '3' },
                    { name: '4 Step', value: '4' },
                ]}
                    cols={2}
                />
            </div>
            <SearchForm />
        </div>
    );
}
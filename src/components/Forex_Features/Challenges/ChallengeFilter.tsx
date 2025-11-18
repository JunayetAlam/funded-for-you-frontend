'use client'

import SearchForm from '@/components/Forms/SearchForm';
import { Button } from '@/components/ui/button';
import { handleSetSearchParams } from '@/lib/utils';
import { ListFilter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import SelectOptions from './SelectOptions';
import { useTranslations } from 'next-intl';

export default function ChallengeFilter({ hideAllFilter }: { hideAllFilter?: boolean }) {
    const t = useTranslations('Challenges');
    const searchParams = useSearchParams();
    const router = useRouter();
    const filterOpen = searchParams.get('filterOpen') === 'true';

    const handleSetCategory = (value: Record<string, string>) => {
        handleSetSearchParams(value, searchParams, router);
    };

    return (
        <div className='flex justify-between md:items-center flex-col lg:flex-row gap-5 overflow-y-auto'>
            <div className='flex gap-2 md:gap-4 items-center'>
                {
                    !hideAllFilter && <Button
                        className='px-3! sm:px-6! text-xs sm:text-sm'
                        onClick={() => {
                            handleSetCategory({ filterOpen: filterOpen ? '' : 'true' });
                        }}
                        variant={filterOpen ? 'defaultBH' : 'secondary'}
                    >
                        <ListFilter /> {t('filter')}
                    </Button>

                }
                <SelectOptions
                    name='assets'
                    title={t('assets')}
                    options={[
                        { name: t('fx'), value: 'FX' },
                        { name: t('stocks'), value: 'Stocks' },
                        { name: t('crypto'), value: 'Crypto' },
                    ]}
                    cols={3}
                />

                <SelectOptions
                    name='size'
                    title={t('size')}
                    options={[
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

                <SelectOptions
                    name='steps'
                    title={t('steps')}
                    options={[
                        { name: t('instant'), value: 'Instant' },
                        { name: t('1step'), value: '1' },
                        { name: t('2step'), value: '2' },
                        { name: t('3step'), value: '3' },
                        { name: t('4step'), value: '4' },
                    ]}
                    cols={2}
                />
            </div>
            <SearchForm />
        </div>
    );
}

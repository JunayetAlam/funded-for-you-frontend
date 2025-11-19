'use client'
import React from 'react';
import { Button } from '../ui/button';
import useIsActive from '@/hooks/useIsActive';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import NumberByLanguage from '../Global/NumberByLanguage';
import useIsFutures from '@/hooks/useIsFutures';

export default function FDTabs({ slug }: { slug: string }) {
    const t = useTranslations('FDTabs');
    const isActive = useIsActive();
    const isFutures = useIsFutures()
    const tabs = [
        {
            name: <div>{t('tabs.overview')} (<NumberByLanguage>2</NumberByLanguage>)</div>,
            value: 'overview'
        },
        {
            name: <div>{t('tabs.challenges')} (<NumberByLanguage>4</NumberByLanguage>)</div>,
            value: 'challenges'
        },
        {
            name: <div>{t('tabs.offers')} (<NumberByLanguage>1</NumberByLanguage>)</div>,
            value: 'exclusive-offers'
        },
        {
            name: <div>{t('tabs.announcements')} (<NumberByLanguage>9</NumberByLanguage>)</div>,
            value: 'announcements'
        },
    ].map(item => {
        const newLink = (isFutures ? '/futures/' : '/') + 'firms/' + slug + (item.value !== 'overview' ? ('/' + item.value) : '');
        return {
            ...item,
            value: newLink
        };
    });

    return (
        <div className='flex justify-between items-center gap-5 w-full overflow-auto'>
            {tabs.map((item, index) => (
                <Link key={index} href={item.value}>
                    <Button
                        variant={isActive(item.value, [tabs[0].value]) ? 'defaultBH' : 'outline2'}
                        className='rounded'
                    >
                        {item.name}
                    </Button>
                </Link>
            ))}
        </div>
    );
}
'use client'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React from 'react';
import { useTranslations } from 'next-intl';

export default function AnnouncementSort() {
    const t = useTranslations('AnnouncementSort');
    
    const options = [
        { label: t('options.recent'), value: '-createdAt' }, 
        { label: t('options.old'), value: 'createdAt' }
    ];

    return (
        <div className='flex gap-2 justify-end items-center'>
            <p className='w-max'>{t('placeholder')}</p>
            <div className='w-34'>
                <Select
                // defaultValue={gmt}
                // onValueChange={handleGmtChange}
                >
                    <SelectTrigger className='w-full'>
                        <SelectValue placeholder={t('placeholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        {options.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                                {option.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
'use client'
import React from 'react';
import { Button } from '../ui/button';
import useIsActive from '@/hooks/useIsActive';
import { Link } from '@/i18n/navigation';

export default function FDTabs({ slug }: { slug: string }) {
    const isActive = useIsActive()
    const tabs = [
        { name: 'Overview (2)' },
        { name: 'Challenges (4)', value: 'challenges' },
        { name: 'Offers (1)', value: 'exclusive-offers' },
        { name: 'Announcements (9)', value: 'announcements' },
    ].map(item => {
        const newLink = '/firms/'  + slug + (item.value ? ('/' + item.value) : '');
        return  {
            ...item,
            value: newLink
        }
    })
    return (
        <div className='flex justify-between items-center gap-5'>
            {
                tabs.map(item => <Link href={item.value}>
                    <Button
                        variant={isActive(item.value, [tabs[0].value]) ? 'defaultBH' : 'outline2'}
                        className='rounded'
                    >{item.name}</Button>
                </Link>)
            }
        </div>
    );
}
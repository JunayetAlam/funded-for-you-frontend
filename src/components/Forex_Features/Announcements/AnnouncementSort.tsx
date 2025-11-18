import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React from 'react';

export default function AnnouncementSort() {
    const options = [{ label: 'Recent', value: '-createdAt' }, { label: 'Old', value: 'createdAt' }]
    return (
        <div className='flex gap-2 justify-end items-center'>
            <p className='w-max'> Sort By</p>
            <div className='w-34'>
                <Select
                // defaultValue={gmt}
                // onValueChange={handleGmtChange}

                >
                    <SelectTrigger className=' w-full'>
                        <SelectValue placeholder={'Sort By'} />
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
import React from 'react';
import BS_Row from './BS_Row';
import { companyDummyData } from '@/data';
import { Pagination } from '@/components/Global/Pagination';

export default function BS_Table() {
    return (
        <div className='space-y-8'>
            {
                companyDummyData.map((item, idx) => <BS_Row company={item} key={idx} />)
            }
            <Pagination totalPages={5} />
        </div>
    );
}
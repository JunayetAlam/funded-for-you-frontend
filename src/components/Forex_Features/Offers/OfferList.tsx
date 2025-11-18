import React from 'react';
import SingleOffer from './SingleOffer';
import { dummyOffers } from '@/data';
import { Pagination } from '@/components/Global/Pagination';

export default function OfferList({ companySlug }: { companySlug?: string }) {
    return (
        <div className='space-y-8'>
            {
                dummyOffers.map((item, idx) => <SingleOffer offer={item} key={idx} />)
            }
            <Pagination totalPages={5} />
        </div>
    );
}
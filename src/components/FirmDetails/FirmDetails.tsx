import React from 'react';
import FirmHeader from './FirmHeader';
import SingleOffer from '../Forex_Features/Offers/SingleOffer';
import { dummyOffers } from '@/data';
import FDTabs from './FDTabs';

export default function FirmDetails({ slug }: { slug: string }) {
    return (
        <div className='space-y-10'>
            <FirmHeader />
            <SingleOffer offer={dummyOffers[0]} />
           
        </div>
    );
}
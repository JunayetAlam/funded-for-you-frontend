import React from 'react';
import FirmHeader from './FirmHeader';
import SingleOffer from '../Forex_Features/Offers/SingleOffer';
import { dummyOffers } from '@/data';
import FDTabs from './FDTabs';
import TopOffer from './TopOffer';

export default function FirmDetails({ slug }: { slug: string }) {
    return (
        <div className='space-y-10 relative '>
            <FirmHeader />
            <TopOffer />

        </div>
    );
}
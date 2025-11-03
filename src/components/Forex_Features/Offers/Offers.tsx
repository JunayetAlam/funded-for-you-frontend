import React from 'react';
import OfferFilter from './OfferFilter';
import OfferList from './OfferList';

export default function Offers() {
    return (
        <div className='space-y-8'>
            <OfferFilter />
            <OfferList />
        </div>
    );
}
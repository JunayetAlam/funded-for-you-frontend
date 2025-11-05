import FirmAllFilters from './FirmAllFilters';
import FirmsFilter from './FirmsFilter';
import FirmTable from './FirmTable';

export default function Firms() {
    return (
        <div className='space-y-8 pb-20 md:pb-30'>
            <FirmsFilter />
            <div className='flex'>
                <div className='max-w-sm flex'>
                    <FirmAllFilters />

                </div>
                <FirmTable />
            </div>
        </div>
    );
}
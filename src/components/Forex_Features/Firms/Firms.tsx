import AllFilters from './AllFilters';
import FirmsFilter from './FirmsFilter';
import FirmTable from './FirmTable';

export default function Firms() {
    return (
        <div className='space-y-8'>
            <FirmsFilter />
            <div className='flex'>
                <div className='max-w-sm flex'>
                    <AllFilters />
                    
                </div>
                <FirmTable />
            </div>
        </div>
    );
}
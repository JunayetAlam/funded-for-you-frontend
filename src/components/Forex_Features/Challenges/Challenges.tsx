import FirmAllFilters from "../Firms/FirmAllFilters";
import ChallengeAllFilters from "./ChallengeAllFilters";
import ChallengeFilter from "./ChallengeFilter";
import ChallengeTable from "./ChallengeTable";

export default function Challenges() {
    return (
        <div className='space-y-8 pb-20 md:pb-30'>
            <ChallengeFilter />
            <div className='flex'>
                <div className='max-w-sm flex'>
                    <FirmAllFilters />

                </div>
                <ChallengeTable />
            </div>
        </div>
    );
}
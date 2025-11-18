import SingleAnnouncement from './SingleAnnouncement';
import { announcements } from '@/data';
import { Pagination } from '@/components/Global/Pagination';
import AnnouncementSort from './AnnouncementSort';

export default function Announcements() {
    return (
        <div className='space-y-10'>
            <AnnouncementSort />

            {
                announcements.map((item, idx) => <SingleAnnouncement key={idx} announcement={item} />)
            }
            <Pagination totalPages={5} />
        </div>
    );
}
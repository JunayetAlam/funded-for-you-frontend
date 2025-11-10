'use client'
import { TableCell, TableRow } from '@/components/ui/table';
import { countryDataByCurrency } from '@/data';
import { useCurrentGmt } from '@/redux/gmtSlice';
import { useAppSelector } from '@/redux/store';
import Image from 'next/image';

export default function HINRow({ news }: {
    news: {
        time: string;        // ISO string
        currency: string;
        indicator: string;
    }
}) {
    const gmt = useAppSelector(useCurrentGmt); // string like "-5" or "3"
    const country = countryDataByCurrency(news.currency);

    // Convert news.time to Date (this is in UTC)
    const newsDate = new Date(news.time);

    // Get GMT offset in hours
    const gmtOffset = Number(gmt);
    
    // Correct approach: Create local time by applying offset to UTC
    const localTime = new Date(newsDate.getTime() + (gmtOffset * 60 * 60 * 1000));

    // Alternative more reliable approach:
    const localTimeString = newsDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: `Etc/GMT${gmtOffset >= 0 ? '-' : '+'}${Math.abs(gmtOffset)}`
    });

    return (
        <TableRow>
            <TableCell>
                {/* Use the more reliable approach */}
                <span>{localTimeString}</span>
            </TableCell>
            <TableCell>
                <div className='flex items-center gap-1 justify-center'>
                    <div className="w-5 h-5 relative rounded-full overflow-hidden">
                        <Image
                            src={country?.flag || ''}
                            alt="image"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <p className='text-base font-semibold'>{country?.code}</p>
                </div>
            </TableCell>
            <TableCell>
                {news.indicator}
            </TableCell>
        </TableRow>
    );
}
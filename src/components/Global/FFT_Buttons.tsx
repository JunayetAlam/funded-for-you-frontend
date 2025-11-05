'use client'
import { usePathname } from 'next/navigation';
import { Button } from '../ui/button';
import Link from 'next/link';
import SwitchIcon from './Icons/SwitchIcon';

export default function FFT_Buttons() {
    const comingPathname = usePathname()
    const pathName = `/${comingPathname.split('/').slice(2).join('/')}`;
    const isFeature = pathName.startsWith('/features')
    return (
        <div className='border max-w-max p-0.5 flex justify-center items-center gap-1 sm:gap-2 rounded-full bg-primary/10'>
            <Link href={'/#top'}>
                <Button
                    className='px-4! sm:px-6! text-xs sm:text-sm'
                    variant={isFeature ? 'ghost' : 'default'}
                >
                    Forex
                </Button>
            </Link>
            <div className={`max-w-max ${isFeature && 'rotate-180'}`}>
                <SwitchIcon className='text-success' />
                <SwitchIcon className='rotate-180 -mt-0.5 text-primary-dark' />
            </div>
            <Link href={'/features#top'}>
                <Button
                    className='px-4! sm:px-6! text-xs sm:text-sm'
                    variant={isFeature ? 'default' : 'ghost'}
                >Futures</Button>
            </Link>
        </div>
    );
}
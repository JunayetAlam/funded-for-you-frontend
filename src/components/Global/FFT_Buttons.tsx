'use client'
import { usePathname } from 'next/navigation';
import { Button } from '../ui/button';
import Link from 'next/link';
import SwitchIcon from './Icons/SwitchIcon';

export default function FFT_Buttons() {
    const pathName = usePathname();
    const isFeature = pathName.startsWith('/features')
    return (
        <div className='border max-w-max p-0.5 flex justify-center items-center gap-2 rounded-full bg-primary/10'>
            <Link href={'/'}>
                <Button
                    variant={isFeature ? 'ghost' : 'default'}
                >
                    Forex
                </Button>
            </Link>
            <div className={`max-w-max ${isFeature && 'rotate-180'}`}>
                <SwitchIcon className='text-success' />
                <SwitchIcon className='rotate-180 -mt-0.5 text-primary-dark' />
            </div>
            <Link href={'/features'}>
                <Button
                    variant={isFeature ? 'default' : 'ghost'}
                >Futures</Button>
            </Link>
        </div>
    );
}
'use client'
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import logo1 from '@/assets/logo.png'
import logo2 from '@/assets/logo-yellow.png'
import { cn } from '@/lib/utils';
import useIsArabic from '@/hooks/useIsArabic';
export default function Logo() {
    const pathName = usePathname();
    const logo = pathName.includes('/futures') ? logo2 : logo1
    return (
        <Image
            src={logo}
            alt="image"
            fill
            className={cn('object-cover')}
        />
    );

}
'use client'
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import logo1 from '@/assets/logo.png'
import logo2 from '@/assets/logo-yellow.png'
import { cn } from '@/lib/utils';
export default function TheLogo({ lang = 'en' }: { lang?: string }) {
    const pathName = usePathname();
    const logo = pathName.includes('/futures') ? logo2 : logo1
    return (
        <Image
            src={logo}
            alt="image"
            fill
            className={cn('object-cover', lang === 'ar' && 'rotate-y-180')}
        />
    );
}
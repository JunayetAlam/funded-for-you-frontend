'use client'
import Image from 'next/image';
import React from 'react';
import logo1 from '@/assets/logo.png'
import logo2 from '@/assets/logo-yellow.png'
import { usePathname } from 'next/navigation';
export default function BannerLogo() {
const pathName = usePathname();
const logo = pathName.startsWith('/features') ? logo2 : logo1
    return (
        <div className="aspect-8/9 h-25 md:h-[220px] lg:h-[280px]  xl:h-[303px] relative">
            <Image
                src={logo}
                alt="image"
                fill
                className="object-cover"
            />
        </div>
    );
}
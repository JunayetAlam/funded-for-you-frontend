'use client'
import useLogo from '@/utils/useLogo';
import Image from 'next/image';

export default function BannerLogo() {
    const logo = useLogo()
    return (
        <div className="aspect-8/9 h-45 md:h-[220px] lg:h-[280px]  xl:h-[303px] relative">
            <Image
                src={logo}
                alt="image"
                fill
                className="object-cover"
            />
        </div>
    );
}
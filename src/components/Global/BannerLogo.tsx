'use client'
import Logo from '@/utils/Logo';

export default function BannerLogo() {
    return (
        <div className="aspect-8/9 h-45 md:h-[220px] lg:h-[280px]  xl:h-[303px] relative">
            <Logo />
        </div>
    );
}
'use client'
import useLogo from '@/utils/useLogo';
import Image from 'next/image';
import React from 'react';

export default function NavbarLogo({ isScrolled }: { isScrolled: boolean }) {
  const logo = useLogo()
  return (
    <div className='flex items-center'>
      <div className={`aspect-8/9 ${isScrolled ? 'h-8 sm:h-12' : 'h-12 md:h-16'} relative`}>
        <Image
          src={logo}
          alt="image"
          fill
          className="object-cover"
        />
      </div>
     {!isScrolled &&  <h2 className='font-bold text-base sm:text-lg md:text-xl'>Funded For You</h2>}
    </div>
  );
}
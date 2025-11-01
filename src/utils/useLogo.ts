import React from 'react';
import logo1 from '@/assets/logo.png'
import logo2 from '@/assets/logo-yellow.png'
import { usePathname } from 'next/navigation';
export default function useLogo() {
    const pathName = usePathname();
    const logo = pathName.startsWith('/features') ? logo2 : logo1
    return logo

}
"use client";

import Link from 'next/link';
import { FaList, FaPlus, FaEnvelope } from 'react-icons/fa6';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { FaHome, FaTachometerAlt } from 'react-icons/fa';
import Container from '../Container';
import { useState, useEffect } from 'react';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";

const navItems = [
    { name: "Home", href: "/", part: 1 },
    { name: "Offers", href: "/offers", part: 1 },
    { name: "Challenges", href: "/challenges", part: 2 },
    { name: "Best Sellers", href: "/best-sellers", part: 3 },
    { name: "Spreads", href: "/spreads", part: 3 },
];


import { useAppSelector } from '@/redux/store';
import { useCurrentUser } from '@/redux/authSlice';
import NavProfile from '../NavProfile';
import { BsGrid3X3Gap } from "react-icons/bs";
import { Input } from '../../ui/input';
import NavbarLogo from './NavbarLogo';
import NavLanguageChange from './NavLanguageChange';
import ForexFeatureToggle from '../ForexFeatureToggle';
import { cn } from '@/lib/utils';

const Navbar = () => {
    const userData = useAppSelector(useCurrentUser);
    const isLogIn = !!userData;
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <nav className={`fixed z-50 w-full top-0 shadow-sm transition-all duration-300 ${isScrolled ? 'py-3 bg-background/80 backdrop-blur-sm' : 'py-6'}`}>
                <Container>
                    {/* Desktop View */}
                    <div className="hidden lg:block">
                        <div className="flex justify-between items-center py-2">
                            {/* Left Section */}
                            <div className='flex items-center gap-4'>
                                {/* Logo - Animated */}
                                <div className={`transition-all duration-500 ease-in-out ${isScrolled
                                    ? 'opacity-100 translate-x-0'
                                    : 'opacity-0 -translate-x-8 absolute pointer-events-none'
                                    }`}>
                                    <NavbarLogo isScrolled={isScrolled} />
                                </div>

                                {/* Search (always visible) */}
                                <div className={`flex items-center gap-4 transition-all duration-500 ${isScrolled ? 'ml-0' : 'ml-0'
                                    }`}>
                                    <BsGrid3X3Gap className='text-2xl' />
                                    <div className='bg-border h-9 w-0.5'></div>
                                    <Input placeholder='Search' className='w-[200px]' />
                                </div>
                            </div>

                            {/* Center Section */}
                            <div className="relative flex items-center justify-center">
                                {/* Logo (Normal State) - Animated */}
                                <div className={`transition-all duration-500 ease-in-out ${!isScrolled
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 -translate-y-8 absolute pointer-events-none'
                                    }`}>
                                    <NavbarLogo isScrolled={isScrolled} />
                                </div>

                                {/* Toggler (Scrolled State) - Animated */}
                                <div className={`transition-all duration-500 ease-in-out ${isScrolled
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-8 absolute pointer-events-none'
                                    }`}>
                                    <ForexFeatureToggle />
                                </div>
                            </div>

                            {/* Right Actions */}
                            <div className="flex items-center gap-2 lg:gap-3">
                                {isLogIn ? (
                                    <NavProfile />
                                ) : (
                                    <>
                                        <NavLanguageChange />
                                        <Link href="/auth/sign-in">
                                            <Button variant="outline" className="h-11 px-3">
                                                Sign In
                                            </Button>
                                        </Link>
                                        <Link href="/auth/sign-up">
                                            <Button className="h-11 px-3">
                                                Sign Up
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className={`flex justify-center items-center mt-4 transition-all duration-500 ease-in-out overflow-hidden ${!isScrolled
                            ? 'opacity-100 max-h-20'
                            : 'opacity-0 max-h-0'
                            }`}>
                            <ForexFeatureToggle />
                        </div>

                        <div className='grid grid-cols-5 pt-5'>

                            <div className='grid grid-cols-2 col-span-2'>
                                {navItems.filter(item => item.part === 1).map((item, index) => (
                                    <Link
                                        className={cn('text-foreground/80 hover:text-foreground transition-colors')}
                                        href={item.href}
                                        key={item.href}
                                    >
                                        <div>{item.name}</div>
                                    </Link>
                                ))}
                            </div>
                            <div className='flex justify-center'>
                                {navItems.filter(item => item.part === 2).map((item, index) => (
                                    <Link
                                        className={cn('text-center text-foreground/80 hover:text-foreground transition-colors')}
                                        href={item.href}
                                        key={item.href}
                                    >
                                        <div>{item.name}</div>
                                    </Link>
                                ))}
                            </div>
                            <div className='grid grid-cols-2 col-span-2'>
                                {navItems.filter(item => item.part === 3).map((item, index) => (
                                    <Link
                                        className={cn('text-end text-foreground/80 hover:text-foreground transition-colors')}
                                        href={item.href}
                                        key={item.href}
                                    >
                                        <div>{item.name}</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Mobile View */}
                    <div className="lg:hidden">
                        <div className="flex justify-between items-center py-2">
                            {/* Mobile Menu */}
                            <div className='flex items-center'>
                                <div className={`transition-all duration-500 ease-in-out ${isScrolled
                                    ? 'opacity-100 translate-x-0'
                                    : 'opacity-0 -translate-x-8 absolute pointer-events-none'
                                    }`}>
                                    <NavbarLogo isScrolled={isScrolled} />
                                </div>
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button variant="ghost" size="sm" className=''>
                                            <Menu className="h-5 w-5" />
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent side="left" className="w-[280px] px-5">
                                        <div className="flex flex-col gap-6 mt-8">
                                            {/* Mobile Nav Items */}
                                            {navItems.map(item => (
                                                <Link
                                                    className='text-lg text-foreground/80 hover:text-foreground transition-colors'
                                                    href={item.href}
                                                    key={item.href}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}

                                            {/* Mobile Auth Buttons */}
                                            {!isLogIn && (
                                                <div className="flex flex-col gap-3 mt-4">
                                                    <Link href="/auth/sign-in">
                                                        <Button variant="outline" className="w-full">
                                                            Sign In
                                                        </Button>
                                                    </Link>
                                                    <Link href="/auth/sign-up">
                                                        <Button className="w-full">
                                                            Sign Up
                                                        </Button>
                                                    </Link>
                                                </div>
                                            )}
                                        </div>
                                    </SheetContent>
                                </Sheet>
                            </div>

                            {/* Center - Animated */}
                            <div className="relative flex items-center justify-center min-h-10">
                                {/* Logo (Normal State) */}
                                <div className={`transition-all duration-500 ease-in-out ${!isScrolled
                                    ? 'opacity-100 scale-100'
                                    : 'opacity-0 scale-90 absolute pointer-events-none'
                                    }`}>
                                    <NavbarLogo isScrolled={isScrolled} />
                                </div>

                                {/* Toggler (Scrolled State) */}
                                <div className={`transition-all duration-500 ease-in-out ${isScrolled
                                    ? 'opacity-100 scale-100'
                                    : 'opacity-0 scale-90 absolute pointer-events-none'
                                    }`}>
                                    <ForexFeatureToggle />
                                </div>
                            </div>

                            {/* Right Actions (Mobile) */}
                            <div className="flex items-center gap-2">
                                {isLogIn ? (
                                    <div>

                                        <NavProfile />
                                    </div>
                                ) : (
                                    <NavLanguageChange />
                                )}
                            </div>
                        </div>

                        {/* Mobile Toggler Below (Normal State) */}
                        <div className={`flex justify-center items-center mt-4 transition-all duration-500 ease-in-out overflow-hidden ${!isScrolled
                            ? 'opacity-100 max-h-20'
                            : 'opacity-0 max-h-0'
                            }`}>
                            <ForexFeatureToggle />
                        </div>

                       
                    </div>
                </Container>
            </nav>
        </>
    );
};

export default Navbar;
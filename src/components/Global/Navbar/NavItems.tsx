'use client'
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
export default function NavItems() {
    const t = useTranslations('Navbar');
    const pathName = usePathname()
    const navItems = [
        { name: t('home'), href: '/', part: 1 },
        { name: t('offers'), href: '/exclusive-offers', part: 1 },
        { name: t('challenges'), href: '/challenges', part: 2 },
        { name: t('bestSellers'), href: '/best-sellers', part: 3 },
        { name: t('spreads'), href: '/spreads', part: 3 },
    ];

    const isActive = (path: string) => {
        if(path  === '/'){
            const active = pathName === path && 'border-b-2 border-primary';
            return active
        }
        const active = pathName.startsWith(path) && 'border-b-2 border-primary'
        return active
    }

    const linkClass = (path: string) => {
        return cn('text-foreground/80 hover:text-foreground transition-colors text-center pb-1 hover:border-b-3 hover:border-primary/20 transition-all duration-100', isActive(path) && 'border-b-3 border-primary hover:border-primary')
    }
    return (
        <>
            <div className="lg:grid grid-cols-5 pt-5 hidden">
                <div className="grid grid-cols-2 col-span-2">
                    {navItems
                        .filter((i) => i.part === 1)
                        .map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(linkClass(item.href))}
                            >
                                {item.name}
                            </Link>
                        ))}
                </div>
                <div className="flex justify-center">
                    {navItems
                        .filter((i) => i.part === 2)
                        .map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(linkClass(item.href), 'w-full')}
                            >
                                {item.name}
                            </Link>
                        ))}
                </div>
                <div className="grid grid-cols-2 col-span-2">
                    {navItems
                        .filter((i) => i.part === 3)
                        .map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                 className={cn(linkClass(item.href))}
                            >
                                {item.name}
                            </Link>
                        ))}
                </div>
            </div>

            <div className="flex lg:hidden flex-col gap-6 mt-8">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="text-lg text-foreground/80 hover:text-foreground transition-colors"
                    >
                        {item.name}
                    </Link>
                ))}</div>
        </>
    );
}
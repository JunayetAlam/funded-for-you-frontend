'use client'
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname, } from 'next/navigation';
const pages: { name: string, value: string }[] = [
    { name: 'Firms', value: '/' },
    { name: 'Offers', value: '/exclusive-offers' },
    { name: 'Challenge', value: '/challenges' },
]
export default function HomeNavItems() {
    const comingPathname = usePathname()
    const pathName = `/${comingPathname.split('/').slice(2).join('/')}`;
    console.log({ pathName, comingPathname })
    const isNotMatchPathName = pathName === '/' ? false : !pathName.startsWith('/exclusive-offers') && !pathName.startsWith('/challenges');
    if (isNotMatchPathName) {
        return ''
    }
    return (
        <div className='space-y-10 pb-20 md:pb-30'>
            <div className='flex justify-center items-center gap-4'>
                {
                    pages.map(item => {
                        const isActive = item.value === '/' ? item.value === pathName : pathName.startsWith(item.value)
                        return <Link key={item.value} href={item.value}>
                            <Button
                                variant={isActive ? 'default' : 'outline'}>
                                {item.name}
                            </Button>
                        </Link>
                    })
                }
            </div>
        </div>
    );
}
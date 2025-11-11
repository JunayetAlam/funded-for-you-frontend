'use client';

import { Button } from '@/components/ui/button';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function HomeNavItems() {
  const t = useTranslations('Navbar');
  const comingPathname = usePathname();
  const pathName = `/${comingPathname.split('/').slice(2).join('/')}`;

  const pages: { name: string; value: string }[] = [
    { name: t('firms'), value: '/' },
    { name: t('offers'), value: '/exclusive-offers' },
    { name: t('challenges'), value: '/challenges' },
  ];

  const isNotMatchPathName =
    pathName === '/'
      ? false
      : !pathName.startsWith('/exclusive-offers') &&
        !pathName.startsWith('/challenges');

  if (isNotMatchPathName) {
    return '';
  }

  return (
    <div className="space-y-10 pb-20 md:pb-30">
      <div className="flex justify-center items-center gap-4">
        {pages.map((item) => {
          const isActive =
            item.value === '/'
              ? item.value === pathName
              : pathName.startsWith(item.value);

          return (
            <Link key={item.value} href={item.value}>
              <Button variant={isActive ? 'default' : 'outline'}>
                {item.name}
              </Button>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

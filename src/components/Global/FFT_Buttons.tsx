'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import SwitchIcon from './Icons/SwitchIcon';

export default function FFT_Buttons() {
  const t = useTranslations('Navbar'); // 👈 translations from your "Navbar" namespace
  const pathname = usePathname();

  // Extract path after second slash
  const pathName = `/${pathname.split('/').slice(2).join('/')}`;
  const isFutures = pathName.startsWith('/futures');

  return (
    <div className="border max-w-max p-0.5 flex justify-center items-center gap-1 sm:gap-2 rounded-full bg-primary/10">
      {/* Forex Button */}
      <Link href="/#top">
        <Button
          className="px-4 sm:px-6 text-xs sm:text-sm"
          variant={isFutures ? 'ghost' : 'default'}
        >
          {t('forex')}
        </Button>
      </Link>

      {/* Switch Icons */}
      <div className={`max-w-max transition-transform ${isFutures ? 'rotate-180' : ''}`}>
        <SwitchIcon className="text-success" />
        <SwitchIcon className="rotate-180 -mt-0.5 text-primary-dark" />
      </div>

      {/* Futures Button */}
      <Link href="/futures#top">
        <Button
          className="px-4 sm:px-6 text-xs sm:text-sm"
          variant={isFutures ? 'default' : 'ghost'}
        >
          {t('futures')}
        </Button>
      </Link>
    </div>
  );
}

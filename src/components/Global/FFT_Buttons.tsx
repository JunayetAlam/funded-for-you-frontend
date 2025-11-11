'use client';

import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import SwitchIcon from './Icons/SwitchIcon';
import { Link, usePathname } from '@/i18n/navigation';

export default function FFT_Buttons() {
  const t = useTranslations('Navbar'); // 👈 translations from your "Navbar" namespace
  const pathname = usePathname();

  // Extract path after second slash
  const isFutures = pathname.startsWith('/futures');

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

'use client';

import { useTranslations } from 'next-intl';
import { Button } from '../ui/button';
import SwitchIcon from './Icons/SwitchIcon';
import { Link, usePathname, useRouter } from '@/i18n/navigation';

export default function FFT_Buttons() {
  const t = useTranslations('Navbar'); // 👈 translations from your "Navbar" namespace
  const pathname = usePathname();
  const router = useRouter()
  // Extract path after second slash
  const isFutures = pathname.startsWith('/futures');

  const handleChange = (value: '/' | '/futures') => {
    console.log(value)
    if (value === '/futures' && isFutures) return null;
    if (value === '/' && !isFutures) return null;
    if (value === '/futures') {
      const newPathName = value + pathname;
      router.push(newPathName, { scroll: false })
    }
    if (value === '/') {
      const newPathName = pathname.split('/futures')[1] ? pathname.split('/futures')[1] : '/'
      console.log({newPathName})
       router.push(newPathName, { scroll: false })
    }
  }

  return (
    <div className="border max-w-max p-0.5 flex justify-center items-center gap-1 sm:gap-2 rounded-full bg-primary/10">
      {/* Forex Button */}
      <Button
        className="px-3! text-xs sm:text-sm h-8"
        variant={isFutures ? 'ghost' : 'default'}
        onClick={() => handleChange('/')}
      >
        {t('forex')}
      </Button>

      {/* Switch Icons */}
      <div className={`max-w-max transition-transform ${isFutures ? 'rotate-180' : ''}`}>
        <SwitchIcon className="text-success" />
        <SwitchIcon className="rotate-180 -mt-0.5 text-primary-dark" />
      </div>

      {/* Futures Button */}
      <Button
        className="px-3! text-xs sm:text-sm h-8"
        variant={isFutures ? 'default' : 'ghost'}
        onClick={() => handleChange('/futures')}
      >
        {t('futures')}
      </Button>
    </div>
  );
}

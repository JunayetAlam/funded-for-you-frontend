
import { cn } from '@/lib/utils';
import Logo from '@/utils/Logo';
import { useTranslations } from 'next-intl';

export default function NavbarLogo({ isScrolled }: { isScrolled: boolean }) {
  const t = useTranslations('Name');
  return <div className='flex items-center'>
    <div className={cn(`aspect-8/9 ${isScrolled ? 'h-8 sm:h-12' : 'h-12 md:h-16'} relative`)}>
      <Logo />
    </div>
    {!isScrolled && <h2 className='font-bold text-base sm:text-lg md:text-xl'>{t('text')}</h2>}
  </div>;
}


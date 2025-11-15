
import { cn } from '@/lib/utils';
import Logo from '@/utils/Logo';

export default function NavbarLogo({ isScrolled }: { isScrolled: boolean }) {
  return <div>
<div className=' w-max flex items-center' dir="ltr">
    <div className={cn(`aspect-8/9 ${isScrolled ? 'h-8 sm:h-12' : 'h-12 md:h-16'} relative`)}>
      <Logo />
    </div>
    {!isScrolled && <h2 className='font-bold text-base sm:text-lg md:text-xl'>Funded For You</h2>}
    </div>
  </div>;
}


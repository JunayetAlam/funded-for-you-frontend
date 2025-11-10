
import Image from 'next/image';
import TheLogo from './TheLogo';
import { useLocale } from 'next-intl';
export default function Logo() {
    const lang = useLocale()
    return <TheLogo lang={lang} />

}
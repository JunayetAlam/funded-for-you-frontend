
import { TableCell, TableRow } from '@/components/ui/table';
import { ChallengeType } from '@/data';
import Image from 'next/image';
import { formatCurrencyShort } from '@/lib/formatCurrencyShort ';
import { Button } from '@/components/ui/button';
import BatteryIndicator from '@/components/Global/BatteryIndecator';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import FirmCell from '../Firms/FirmCell';
import NumberByLanguage from '@/components/Global/NumberByLanguage';

export default async function ChallengeRow({ challenge }: { challenge: ChallengeType }) {
    const t = await getTranslations('Challenges');

    return (
        <TableRow className='font-semibold'>
            <FirmCell
                   company={{image: challenge.image, name: challenge.name,slug: challenge.slug}}
                 />
            <TableCell>
                {formatCurrencyShort(challenge.accountSize, false)}
            </TableCell>
            <TableCell>
                 {t(challenge.steps)}
            </TableCell>
            <TableCell>
                  <NumberByLanguage percent >{challenge.profitTarget}</NumberByLanguage>
            </TableCell>
            <TableCell>
                 <NumberByLanguage percent >{challenge.dailyLoss}</NumberByLanguage>
            </TableCell>
            <TableCell>
                <NumberByLanguage percent >{challenge.maxLoss}</NumberByLanguage>
            </TableCell>
            <TableCell>
                <BatteryIndicator percentage={challenge.profitSplit} />
            </TableCell>
            <TableCell>
                 {t(challenge.payoutFreq)}
            </TableCell>
            <TableCell>
                <div className='flex gap-0.5 items-center'>
                    <p className='w-17'>{formatCurrencyShort(challenge.price)}</p>
                    <Button>{t('buy')}</Button>
                </div>
            </TableCell>
        </TableRow>
    );
}

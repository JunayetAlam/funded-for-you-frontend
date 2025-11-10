import GaugeMeter from '@/components/Global/Icons/GaugeMeter';
import { Badge } from '@/components/ui/badge';
import { TableCell, TableRow } from '@/components/ui/table';
import { countryData, TDummyCompany } from '@/data';
import Image from 'next/image';
import { formatCurrencyShort } from '@/lib/formatCurrencyShort ';
import DiscountCard from '@/components/Global/DiscountCard';
import PlatformCell from '../Firms/PlatformCell';
import { cn } from '@/lib/utils';

export default function SpreadRow({ company, currencyIds }: { company: TDummyCompany, currencyIds: string[] }) {
  const country = countryData(company.country);
  const visibleSpreads = currencyIds.map(item => {
    const spread = company.spreads.find(s => s.id === item) || null;
    return spread
  })
  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <div className="bg-primary3 max-w-max p-2 rounded-full">
            <div className="w-5 xl:w-6 aspect-square relative">
              <Image src={company.image} alt="image" fill className="object-cover" />
            </div>
          </div>
          <h2 className="text-base md:text-lg xl:text-xl font-semibold">{company.name}</h2>
        </div>
      </TableCell>
      <TableCell>
        <div className='flex justify-center items-center gap-1 bg-primary/20 max-w-max px-1.5 py-1 rounded-full'>
          <div className="w-5 h-5 rounded-full overflow-hidden relative">
            <Image
              src={company.spreadPlatform.image}
              alt="image"
              fill
              className="object-cover"
            />
          </div>
          <p className='text-xs font-semibold'>{company.spreadPlatform.name}</p>
        </div>
      </TableCell>
      {
        visibleSpreads.map((item, idx) => <TableCell key={idx}>
          {item ? <SpreadCell spread={item} /> : '-'}
        </TableCell>)
      }
    </TableRow>
  );
}

function SpreadCell({ spread }: { spread: { id: string; value: string; } }) {
  const spreadLastValue = Number(spread.value.split('-')[1] || '0');
  const status: 'high' | 'low' | 'medium' = spreadLastValue < 2 ? 'low' : spreadLastValue < 10 ? 'medium' : 'high'
  return <Badge
    variant={'outline'}
    className={cn('',
      status === 'high' && 'bg-red-500/20 text-red-300',
      status === 'low' && 'bg-green-500/20 text-green-300',
      status === 'medium' && 'bg-yellow-500/20 text-yellow-300',
    )}
  >
    {spread.value}
  </Badge>
}
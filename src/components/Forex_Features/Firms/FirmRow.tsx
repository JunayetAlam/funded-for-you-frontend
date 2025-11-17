import GaugeMeter from '@/components/Global/Icons/GaugeMeter';
import { Badge } from '@/components/ui/badge';
import { TableCell, TableRow } from '@/components/ui/table';
import { countryData, TDummyCompany } from '@/data';
import Image from 'next/image';
import PlatformCell from './PlatformCell';
import { formatCurrencyShort } from '@/lib/formatCurrencyShort ';
import DiscountCard from '@/components/Global/DiscountCard';
import Link from 'next/link';

export default function FirmRow({ company }: { company: TDummyCompany }) {
  const country = countryData(company.country);

  return (
    <TableRow>
      <TableCell>
        <Link href={`/firms/${company.slug}`} className="flex items-center gap-2">
          <div className="bg-primary3 max-w-max p-2 rounded-full">
            <div className="w-5 xl:w-6 aspect-square relative">
              <Image src={company.image} alt="image" fill className="object-cover" />
            </div>
          </div>
          <h2 className="text-base md:text-lg xl:text-xl font-semibold">{company.name}</h2>
        </Link>
      </TableCell>
      <TableCell>
        <div className='flex items-center gap-1 justify-center'>
          <div className="w-6  h-4 relative">
            <Image
              src={country?.flag || ''}
              alt="image"
              fill
              className="object-cover"
            />
          </div>
          <p className='text-base  font-semibold'> {country?.code}</p>
        </div>
      </TableCell>
      <TableCell>
        <GaugeMeter value={company.yearsInOperation} />
      </TableCell>
      <TableCell>
        <div className='flex flex-wrap gap-2'>
          {
            company.assets.map(item => <Badge variant={'secondary'} key={item}>{item}</Badge>)
          }
        </div>
      </TableCell>
      <PlatformCell platforms={company.platforms} />
      <TableCell>
        <p className='text-center font-bold text-base'>{formatCurrencyShort(company.maxAllocation)}</p>
      </TableCell>
      <TableCell>
        <DiscountCard discount={company.discount} />
      </TableCell>
    </TableRow>
  );
}

import { Pagination } from '@/components/Global/Pagination';
import SortTableHeader from '@/components/Global/SortTableHeader';
import { Table, TableBody } from '@/components/ui/table';
import { challengeDummyData } from '@/data';
import React from 'react';
import ChallengeRow from './ChallengeRow';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

export default async function ChallengeTable() {
  const t = await getTranslations('Challenges');

  return (
    <div className="max-w-full w-full space-y-8 overflow-hidden">
      <Table>
        <SortTableHeader
          headers={[
            { label: t('firm'), field: 'firm' },
            { label: t('accountSize'), field: 'accountSize' },
            { label: t('steps'), field: 'steps' },
            { label: t('profitTarget'), field: 'profitTarget' },
            { label: t('dailyLoss'), field: 'dailyLoss' },
            { label: t('maxLoss'), field: 'maxLoss' },
            { label: t('profitSplit'), field: 'profitSplit' },
            { label: t('payoutFrequency'), field: 'payoutFrequency' },
            { label: t('price'), field: 'price' },
          ]}
        />
        <TableBody colSpan={7}>
          {challengeDummyData.map((item, key) => (
            <ChallengeRow key={key} challenge={item} />
          ))}
        </TableBody>
      </Table>
      <Pagination totalPages={5} />
    </div>
  );
}

import { Pagination } from '@/components/Global/Pagination';
import SortTableHeader from '@/components/Global/SortTableHeader';
import { Table, TableBody } from '@/components/ui/table';
import { challengeDummyData } from '@/data';
import React from 'react';
import ChallengeRow from './ChallengeRow';

export default function ChallengeTable() {
  return (
    <div className="max-w-full w-full space-y-8">
      <Table>
        <SortTableHeader
          headers={[
            { label: 'Firm', field: 'firm' },
            { label: 'Account Size', field: 'accountSize' },
            { label: 'Steps', field: 'steps' },
            { label: 'Profit Target', field: 'profitTarget' },
            { label: 'Daily Loss', field: 'dailyLoss' },
            { label: 'Max Loss', field: 'maxLoss' },
            { label: 'Profit Split', field: 'profitSplit' },
            { label: 'Payout Freq', field: 'payoutFrequency' },
            { label: 'Price', field: 'price' },
          ]}

        />
        <TableBody colSpan={7}>
          {
            challengeDummyData.map((item, key) => <ChallengeRow key={key} challenge={item} />)
          }
        </TableBody>
      </Table>
      <Pagination totalPages={5} />
    </div>
  );
}
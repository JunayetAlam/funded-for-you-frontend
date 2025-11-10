import {
  Table,
  TableBody,
} from "@/components/ui/table"
import { companyDummyData, news } from "@/data";
import { Pagination } from "@/components/Global/Pagination";
import SortTableHeader from "@/components/Global/SortTableHeader";
import { getTranslations } from "next-intl/server";
import HINRow from "./HINRow";

export default async function HINTable() {
  const t = await getTranslations('HighImpactNews');

  return (
    <div className="max-w-full w-full space-y-8">
      <Table>
        <SortTableHeader
          headers={[
            { label: t('gmtz'), field: 'gmtz' },
            { label: t('currency'), field: 'currency' },
            { label: t('eventTitle'), field: 'eventTitle' },
          ]}
          skipSort
        />
        <TableBody colSpan={7}>
          {
            news.map((item, idx) => <HINRow key={idx} news={item} />)
          }
        </TableBody>
      </Table>
      <Pagination totalPages={5} />
    </div>
  );
}
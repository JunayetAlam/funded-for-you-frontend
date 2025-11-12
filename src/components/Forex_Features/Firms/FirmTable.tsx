import {
    Table,
    TableBody,
} from "@/components/ui/table"
import { companyDummyData } from "@/data";
import FirmRow from "./FirmRow";
import { Pagination } from "@/components/Global/Pagination";
import SortTableHeader from "@/components/Global/SortTableHeader";
import { getTranslations } from "next-intl/server";

export default async function FirmTable() {
    const t = await getTranslations('Firms');

    return (
        <div className="max-w-full w-full space-y-8 overflow-hidden">
            <Table>
                <SortTableHeader
                    headers={[
                        { label: t('firm'), field: 'firm' },
                        { label: t('country'), field: 'country' },
                        { label: t('yearsInOperation'), field: 'yearsInOperation' },
                        { label: t('assets'), field: 'assets' },
                        { label: t('platforms'), field: 'platforms' },
                        { label: t('maxAllocation'), field: 'maxAllocation' },
                        { label: t('discount'), field: 'discount' },
                    ]}
                />
                <TableBody colSpan={7}>
                    {
                        companyDummyData.map(item => <FirmRow key={item.id} company={item} />)
                    }
                </TableBody>
            </Table>
            <Pagination totalPages={5} />
        </div>
    );
}
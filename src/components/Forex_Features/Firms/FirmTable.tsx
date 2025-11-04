import {
    Table,
    TableBody,
} from "@/components/ui/table"
import { companyDummyData } from "@/data";
import FirmRow from "./FirmRow";
import { Pagination } from "@/components/Global/Pagination";
import FirmTableHeader from "./FirmTableHeader";
import SortTableHeader from "@/components/Global/SortTableHeader";

export default function FirmTable() {

    return (
        <div className="max-w-full w-full">
            <Table>
                <SortTableHeader
                    headers={[
                        { label: 'Firm', field: 'firm' },
                        { label: 'Country', field: 'country' },
                        { label: 'Years In Operation', field: 'yearsInOperation' },
                        { label: 'Assets', field: 'assets' },
                        { label: 'Platforms', field: 'platforms' },
                        { label: 'Max Allocation', field: 'maxAllocation' },
                        { label: 'Discount', field: 'discount' },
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
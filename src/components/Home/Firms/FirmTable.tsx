import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { companyDummyData } from "@/data";
import FirmRow from "./FirmRow";
import { Pagination } from "@/components/Global/Pagination";
export default function FirmTable() {
    return (
        <div className="max-w-full w-full">
            <Table>
                <TableHeader>
                    <TableRow className="uppercase">
                        <TableHead>Firm</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Years In Operation</TableHead>
                        <TableHead >Assets</TableHead>
                        <TableHead >Platforms</TableHead>
                        <TableHead >Max Allocation</TableHead>
                        <TableHead >Discount</TableHead>
                    </TableRow>
                </TableHeader>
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
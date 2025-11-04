'use client'
import { useRouter, useSearchParams } from "next/navigation";
import { TableHead, TableHeader, TableRow } from "../ui/table";
import { handleSetSearchParams } from "@/lib/utils";
import { ChevronDown, ChevronsUpDown, ChevronUp } from "lucide-react";

export default function SortTableHeader({ headers }: { headers: { label: string; field: string }[] }) {
    const searchParams = useSearchParams();
    const router = useRouter();

    const sortBy = searchParams.get('sortBy') || '';

    const handleSort = (field: string) => {
        let newSortBy = field;

        if (sortBy === field) {
            newSortBy = `-${field}`;
        } else if (sortBy === `-${field}`) {
            newSortBy = '';
        }

        handleSetSearchParams({ sortBy: newSortBy }, searchParams, router)
    }
    return (
        <TableHeader>
            <TableRow className="uppercase">
                {headers.map((header) => (
                    <TableHead
                        key={header.field}
                        className="cursor-pointer select-none"
                        onClick={() => handleSort(header.field)}
                    >
                        <div className="flex items-center gap-2">
                            {header.label}

                            {sortBy === header.field && <ChevronUp size={16} />}

                            {sortBy === `-${header.field}` && <ChevronDown size={16} />}

                            {(sortBy !== `-${header.field}` && sortBy !== `${header.field}`) && <ChevronsUpDown size={16} />}
                        </div>
                    </TableHead>
                ))}
            </TableRow>
        </TableHeader>
    );
}
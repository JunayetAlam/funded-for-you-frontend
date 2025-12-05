import { Pagination } from "@/components/Global/Pagination";
import SortTableHeader from "@/components/Global/SortTableHeader";
import TableSkeleton from "@/components/Global/TableSkeleton";
import { Table, TableBody } from "@/components/ui/table";
import { TMeta } from "@/types";
import { PropFirm_T } from "@/types/firm.types";
import { useTranslations } from "next-intl";
import FirmRow from "./FirmRow";
import { useAppSelector } from "@/redux/store";
import { useCurrentUser } from "@/redux/authSlice";

export default function FirmTable({
  firms = [],
  meta,
  isFuturesPage,
  isLoading,
}: {
  firms: PropFirm_T[];
  meta: TMeta;
  isFuturesPage: boolean;
  isLoading: boolean;
}) {
  const t = useTranslations("Firms");
  const user = useAppSelector(useCurrentUser);
  const headers = [
    { label: t("firm"), field: "title" },
    { label: t("country"), field: "country" },
    { label: t("yearsInOperation"), field: "yearsInOperation" },
    { label: t("assets"), field: "assets" },
    { label: t("platforms"), field: "platforms" },
    { label: t("maxAllocation"), field: "maxAllocation" },
    { label: t("discount"), field: "discount" },
    ...(user?.role === "SUPER_ADMIN"
      ? [{ label: "Action", field: "action", hideSort: true }]
      : []),
  ];

  if (isLoading)
    return (
      <TableSkeleton
        className="w-full"
        showHeader={false}
        showViewAll={true}
        headers={headers.map((header) => header.label)}
      />
    );
  return (
    <div className="max-w-full w-full space-y-8 overflow-hidden">
      <Table>
        <SortTableHeader headers={headers} />
        <TableBody colSpan={7}>
          {firms.map((item) => (
            <FirmRow key={item.id} company={item} />
          ))}
        </TableBody>
      </Table>
      <Pagination totalPages={meta?.totalPage ?? 0} />
    </div>
  );
}

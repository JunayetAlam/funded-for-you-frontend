"use client";
import { Pagination } from "@/components/Global/Pagination";
import SortTableHeader from "@/components/Global/SortTableHeader";
import { Table, TableBody } from "@/components/ui/table";
import ChallengeRow from "./ChallengeRow";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useGetAllChallengesQuery } from "@/redux/api/challenge";
import { TChallenge } from "@/types/Challenge ";
import TableSkeleton from "@/components/Global/TableSkeleton";
import { useAppSelector } from "@/redux/store";
import { useCurrentUser } from "@/redux/authSlice";

export default function ChallengeTable({
  companySlug,
}: {
  companySlug?: string;
}) {
  const t = useTranslations("Challenges");
  const params = useSearchParams();

  const user = useAppSelector(useCurrentUser);
  const role = user?.role;

  const page = Number(params.get("page")) || 1;

  const { data: totallBookings, isLoading } = useGetAllChallengesQuery([
    { name: "page", value: page },
    { name: "limit", value: "10" },
  ]);

  const totalPages = totallBookings?.meta?.totalPage || 1;

  const _headers = [
    { label: t("firm"), field: "firm" },
    { label: t("accountSize"), field: "accountSize" },
    { label: t("steps"), field: "steps" },
    { label: t("profitTarget"), field: "profitTarget" },
    { label: t("dailyLoss"), field: "dailyLoss" },
    { label: t("maxLoss"), field: "maxLoss" },
    { label: t("profitSplit"), field: "profitSplit" },
    { label: t("payoutFrequency"), field: "payoutFrequency" },
    { label: t("price"), field: "price" },
    role === "SUPER_ADMIN" ? { label: "action", field: "action" } : null,
  ];

  const headers = _headers.filter(
    (h): h is { label: string; field: string } => h !== null
  );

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
          {totallBookings?.data?.map((item: TChallenge, key: number) => (
            <ChallengeRow key={key} challenge={item} />
          ))}
        </TableBody>
      </Table>
      {totalPages > 1 && <Pagination totalPages={totalPages} />}
    </div>
  );
}

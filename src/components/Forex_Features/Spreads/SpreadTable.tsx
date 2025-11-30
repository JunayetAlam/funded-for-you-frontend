"use client";

import { Table, TableBody } from "@/components/ui/table";
import { companyDummyData, countriesAndCurrency } from "@/data";
import { Pagination } from "@/components/Global/Pagination";
import SortTableHeader from "@/components/Global/SortTableHeader";
import Image from "next/image";
import SpreadRow from "./SpreadRow";
import AddSpreadModal from "./AddSpreadModal";
import AddSymbolModal from "./AddSymbolModal";
import { useTranslations } from "next-intl";
import {
  useDeleteSymbolMutation,
  useGetAllSpreadQuery,
  useGetAllSymbolQuery,
} from "@/redux/api/spreadApi";
import { Button } from "@/components/ui/button";
import { Trash, Trash2 } from "lucide-react";
import { useAppSelector } from "@/redux/store";
import { useCurrentUser } from "@/redux/authSlice";
import { useState } from "react";
import { toast } from "sonner";
import LoadingSpin from "./LoadingSpin";
import { TMeta } from "@/types";
import { useSearchParams } from "next/navigation";

export default function SpreadTable() {
  const t = useTranslations("Spread");
  const currentUser = useAppSelector(useCurrentUser);
  const userRole = currentUser?.role;
  const searchParams = useSearchParams();
  const page = searchParams.get("page") || "1";
  const category = searchParams.get("category") || "";

  const queries = [
    { name: "page", value: page },
    { name: "limit", value: 10 },
    { name: "type", value: category },
  ];

  const { data: spreadData } = useGetAllSpreadQuery(queries);
  const { data: symbolData } = useGetAllSymbolQuery();
  const [deletingSymbolId, setDeletingSymbolId] = useState<string | null>(null);
  const [deleteSymbol, { isLoading: isSymbolDeleting }] =
    useDeleteSymbolMutation();

  const meta: TMeta = spreadData?.meta;

  const symbols = symbolData?.data || [];
  const currencies = countriesAndCurrency(symbols);
  const handleDelete = async (id: string) => {
    setDeletingSymbolId(id);
    try {
      const response = await deleteSymbol(id).unwrap();
      toast.success(response?.message || t("toast.success"));
    } catch (error: any) {
      toast.error(error?.data?.message || t("toast.error"));
    } finally {
      setDeletingSymbolId(null);
    }
  };

  const currencyWithLabel = currencies.map((item) => {
    const components = (
      <div className="flex gap-2 items-center">
        <div className="flex flex-col justify-center items-center gap-1">
          <div className="flex gap-1">
            {item.countries.map((item) => (
              <div
                key={item.currency}
                className="w-5 h-5 rounded-full overflow-hidden relative"
              >
                <Image
                  src={item.flag}
                  alt="image"
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <p className="text-[11px]!">
            {item.countries.map((i) => i.currency).join("/")}
          </p>
        </div>
        {userRole === "SUPER_ADMIN" && (
          <Button onClick={() => handleDelete(item.id)}>
            {isSymbolDeleting && deletingSymbolId === item.id ? (
              <LoadingSpin />
            ) : (
              <Trash2 />
            )}
          </Button>
        )}
      </div>
    );
    return {
      field: item.countries.map((i) => i.currency).join("_"),
      label: components,
      id: item.id,
    };
  });

  const currencyIds = currencyWithLabel.map((item) => item.id);
  return (
    <div className="max-w-full w-full space-y-8 overflow-hidden">
      <div className="flex items-start gap-2">
        <Table>
          <SortTableHeader
            headers={[
              { label: t("firm"), field: "firm" },
              { label: t("platform"), field: "platform" },
              ...currencyWithLabel,
            ]}
          />
          <TableBody colSpan={7}>
            {(spreadData?.data || []).map((item: any) => (
              <SpreadRow
                currencyIds={currencyIds}
                key={item.id}
                spreadItem={item}
                userRole={userRole}
              />
            ))}
          </TableBody>
        </Table>
        {userRole === "SUPER_ADMIN" && <AddSymbolModal />}
      </div>
      {userRole === "SUPER_ADMIN" && <AddSpreadModal />}
      <Pagination totalPages={meta?.totalPage} />
    </div>
  );
}

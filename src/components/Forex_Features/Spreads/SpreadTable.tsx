import { Table, TableBody } from "@/components/ui/table";
import { companyDummyData, countriesAndCurrency } from "@/data";
import { Pagination } from "@/components/Global/Pagination";
import SortTableHeader from "@/components/Global/SortTableHeader";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import SpreadRow from "./SpreadRow";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import AddSpreadModal from "./AddSpreadModal";
import AddSymbolModal from "./AddSymbolModal";

export default async function SpreadTable() {
  const t = await getTranslations("Spread");
  const initialCurrencies = [
    { id: "group1", currencies: ["USD", "GBP"] },
    { id: "group2", currencies: ["BDT", "INR", "SAR"] },
    { id: "group3", currencies: ["EUR", "CAD"] },
    { id: "group4", currencies: ["AUD", "JPY"] },
    { id: "group5", currencies: ["CHF", "SGD"] },
  ];
  const currencies = countriesAndCurrency(initialCurrencies);
  const currencyWithLabel = currencies.map((item) => {
    const components = (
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
            {companyDummyData.map((item) => (
              <SpreadRow
                currencyIds={currencyIds}
                key={item.id}
                company={item}
              />
            ))}
          </TableBody>
        </Table>
        <AddSymbolModal />
      </div>
      <AddSpreadModal />
      <Pagination totalPages={5} />
    </div>
  );
}

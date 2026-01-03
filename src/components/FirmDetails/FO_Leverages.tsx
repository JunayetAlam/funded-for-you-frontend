import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { LeverageItem, SinglePropFirm } from "@/types/firm.types";
import { getTranslations } from "next-intl/server";
import { Info } from "lucide-react";
import { Link } from "@/i18n/navigation";

export default async function FO_Leverages({
  leverages,
}: {
  leverages: LeverageItem[];
}) {
  const tSidebar = await getTranslations("FOSidebar");
  const t = await getTranslations("FirmOverview");
  const SecTitle = ({ children }: { children: React.ReactNode }) => {
    return (
      <div className="flex gap-2">
        <h2 className="font-bold text-xl md:text-2xl text-primary">
          {children}
        </h2>
        <Link href="/faq">
          <Info size={20} className="mt-0.5" />
        </Link>
      </div>
    );
  };
  const isInstantVisible = leverages.some((item) => {
    if (item.instantMin || item.instantLimit) {
      return true;
    }
    return false;
  });
  const isOneStepVisible = leverages.some((item) => {
    if (item.step1Min || item.step1Limit) {
      return true;
    }
    return false;
  });
  const isTwoStepVisible = leverages.some((item) => {
    if (item.step2Min || item.step2Limit) {
      return true;
    }
    return false;
  });
  const isThreeStepVisible = leverages.some((item) => {
    if (item.step3Min || item.step3Limit) {
      return true;
    }
    return false;
  });
  const isFourStepVisible = leverages.some((item) => {
    if (item.step4Min || item.step4Limit) {
      return true;
    }
    return false;
  });

  return (
    <section
      id="leverage"
      className="overflow-x-auto space-y-6 scroll-mt-[270px]"
    >
      <SecTitle>{tSidebar("items.leverage")}</SecTitle>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <p className="text-start" dir="">
                {t("tableHeaders.assets")}
              </p>
            </TableHead>
            {isInstantVisible && (
              <TableHead className="text-start">
                {t("tableHeaders.INSTANT")}
              </TableHead>
            )}
            {isOneStepVisible && (
              <TableHead className="text-start">
                {t("tableHeaders.oneStep")}
              </TableHead>
            )}
            {isTwoStepVisible && (
              <TableHead className="text-start">
                {t("tableHeaders.twoSteps")}
              </TableHead>
            )}
            {isThreeStepVisible && (
              <TableHead className="text-start">
                {t("tableHeaders.threeSteps")}
              </TableHead>
            )}
            {isFourStepVisible && (
              <TableHead className="text-start">
                {t("tableHeaders.fourSteps")}
              </TableHead>
            )}
          </TableRow>
        </TableHeader>
        <TableBody colSpan={5}>
          {leverages.map((item, index) => (
            <TableRow key={index}>
              <TableCell>{item.assets}</TableCell>
              {isInstantVisible && (
                <TableCell>
                  {item.instantMin}-{item.instantLimit}
                </TableCell>
              )}
              {isOneStepVisible && (
                <TableCell>
                  {item.step1Min}-{item.step1Limit}
                </TableCell>
              )}
              {isTwoStepVisible && (
                <TableCell>
                  {item.step2Min}-{item.step2Limit}
                </TableCell>
              )}
              {isThreeStepVisible && (
                <TableCell>
                  {item.step3Min}-{item.step3Limit}
                </TableCell>
              )}
              {isFourStepVisible && (
                <TableCell>
                  {item.step4Min}-{item.step4Limit}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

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

export default async function FO_Leverages({
  leverages,
}: {
  leverages: LeverageItem[];
}) {
  const t = await getTranslations("FirmOverview");
  const SecTitle = ({ children }: { children: React.ReactNode }) => {
    return (
      <h2 className="font-bold text-xl md:text-2xl text-primary">{children}</h2>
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
      dir="ltr"
      className="overflow-x-auto space-y-6 scroll-mt-[270px]"
    >
      <SecTitle>{t("sections.leverage")}</SecTitle>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t("tableHeaders.assets")}</TableHead>
            {isInstantVisible && (
              <TableHead>{t("tableHeaders.INSTANT")}</TableHead>
            )}
            {isOneStepVisible && (
              <TableHead>{t("tableHeaders.oneStep")}</TableHead>
            )}
            {isTwoStepVisible && (
              <TableHead>{t("tableHeaders.twoSteps")}</TableHead>
            )}
            {isThreeStepVisible && (
              <TableHead>{t("tableHeaders.threeSteps")}</TableHead>
            )}
            {isFourStepVisible && (
              <TableHead>{t("tableHeaders.fourSteps")}</TableHead>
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

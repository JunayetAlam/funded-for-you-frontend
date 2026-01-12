import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { LeverageItem } from "@/types/firm.types";
import { getTranslations } from "next-intl/server";
import FO_SecTitle from "./FO_SecTitle";
import { cn } from "@/lib/utils";
import { visibleText } from "@/utils/visibleText";

export default async function FO_Leverages({
  leverages,
  isArabic,
  isFutures,
}: {
  leverages: LeverageItem[];
  isArabic: boolean;
  isFutures: boolean;
}) {
  const tSidebar = await getTranslations("FOSidebar");
  const t = await getTranslations("FirmOverview");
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
      <FO_SecTitle id="what-is-leverage">
        {tSidebar("items.leverage")}
      </FO_SecTitle>
      {isFutures ? (
        <div
          className="danger-html"
          dangerouslySetInnerHTML={{
            __html: visibleText(
              isArabic,
              leverages[0]?.futureText,
              leverages[0]?.futureTextArabic
            ),
          }}
        ></div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead
                className={cn(
                  "text-start font-semibold",
                  isArabic ? "text-base" : ""
                )}
              >
                {t("tableHeaders.assets")}
              </TableHead>
              {isInstantVisible && (
                <TableHead
                  className={cn(
                    "text-start font-semibold",
                    isArabic ? "text-base" : ""
                  )}
                >
                  {t("tableHeaders.INSTANT")}
                </TableHead>
              )}
              {isOneStepVisible && (
                <TableHead
                  className={cn(
                    "text-start font-semibold",
                    isArabic ? "text-base" : ""
                  )}
                >
                  {t("tableHeaders.oneStep")}
                </TableHead>
              )}
              {isTwoStepVisible && (
                <TableHead
                  className={cn(
                    "text-start font-semibold",
                    isArabic ? "text-base" : ""
                  )}
                >
                  {t("tableHeaders.twoSteps")}
                </TableHead>
              )}
              {isThreeStepVisible && (
                <TableHead
                  className={cn(
                    "text-start font-semibold",
                    isArabic ? "text-base" : ""
                  )}
                >
                  {t("tableHeaders.threeSteps")}
                </TableHead>
              )}
              {isFourStepVisible && (
                <TableHead
                  className={cn(
                    "text-start font-semibold",
                    isArabic ? "text-base" : ""
                  )}
                >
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
      )}
    </section>
  );
}

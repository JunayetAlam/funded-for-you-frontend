"use client";

import useIsFutures from "@/hooks/useIsFutures";
import { SinglePropFirm } from "@/types/firm.types";
import { useTranslations } from "next-intl";
import { Separator } from "../ui/separator";
import { visibleText } from "@/utils/visibleText";
import { Link } from "@/i18n/navigation";
import { Info } from "lucide-react";

const SecTitle = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex gap-2">
      <h2 className="font-bold text-xl md:text-2xl text-primary">{children}</h2>
      <Link href="/faq">
        <Info size={20} className="mt-0.5" />
      </Link>
    </div>
  );
};
export function RiskManagement({
  company,
  isArabic,
  isFutures,
}: {
  company: SinglePropFirm;
  isArabic: boolean;
  isFutures: boolean;
}) {
  const tSidebar = useTranslations("FOSidebar");
  const t = useTranslations("FirmOverview");
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section id="risk-management" className="space-y-6 scroll-mt-[270px]">
        <SecTitle>{tSidebar("items.riskManagement")}</SecTitle>
        {company?.riskManagement && (
          <div className="text-sm md:text-base">
            <div
              className="danger-html"
              dangerouslySetInnerHTML={{
                __html: visibleText(
                  isArabic,
                  company?.riskManagement,
                  company?.riskManagementArabic
                ),
              }}
            ></div>
          </div>
        )}
      </section>
      <Separator />
    </>
  );
}

export function MinimumTradingDays({
  company,
  isArabic,
  isFutures,
}: {
  company: SinglePropFirm;
  isArabic: boolean;
  isFutures: boolean;
}) {
  const tSidebar = useTranslations("FOSidebar");
  const t = useTranslations("FirmOverview");
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section
        id="minimum-trading-days"
        className="space-y-6 scroll-mt-[270px]"
      >
        <SecTitle>{tSidebar("items.minimumTradingDays")}</SecTitle>
        {company?.minimumTradingDays && (
          <ul className="space-y-2 pl-5">
            {company?.minimumTradingDays.map((item, idx) => {
              return (
                <li className="list-disc" key={idx}>
                  {visibleText(isArabic, item.type, item.typeArabic)}:{" "}
                  {isArabic ? item.arabicText : item.englishText}
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <Separator />
    </>
  );
}

export function ProfitShare({
  company,
  isArabic,
  isFutures,
}: {
  company: SinglePropFirm;
  isArabic: boolean;
  isFutures: boolean;
}) {
  const t = useTranslations("FirmOverview");
  const tSidebar = useTranslations("FOSidebar");
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section id="profit-share" className="space-y-6 scroll-mt-[270px]">
        <SecTitle>{tSidebar("items.profitShare")}</SecTitle>
        <div
          className="danger-html"
          dangerouslySetInnerHTML={{
            __html: visibleText(
              isArabic,
              company?.profitShare,
              company?.profitShareArabic
            ),
          }}
        ></div>
      </section>
      <Separator />
    </>
  );
}

export function ScaleUpPlan({
  company,
  isArabic,
  isFutures,
}: {
  company: SinglePropFirm;
  isArabic: boolean;
  isFutures: boolean;
}) {
  const tSidebar = useTranslations("FOSidebar");
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section id="scale-up-plan" className="space-y-6 scroll-mt-[270px]">
        <SecTitle>{tSidebar("items.scaleUpPlan")}</SecTitle>
        <div className="space-y-5">
          {company?.scaleupPlans.map((item, idx) => {
            return (
              <div key={idx} className="space-y-2">
                <h4>{visibleText(isArabic, item.type, item.typeArabic)}</h4>
                <div
                  className="danger-html"
                  dangerouslySetInnerHTML={{
                    __html: visibleText(isArabic, item.rules, item.rulesArabic),
                  }}
                ></div>
              </div>
            );
          })}
        </div>
      </section>
      <Separator />
    </>
  );
}

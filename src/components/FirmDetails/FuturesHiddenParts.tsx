"use client";

import useIsFutures from "@/hooks/useIsFutures";
import { SinglePropFirm } from "@/types/firm.types";
import { useTranslations } from "next-intl";
import { Separator } from "../ui/separator";

const SecTitle = ({ children }: { children: React.ReactNode }) => {
  return (
    <h2 className="font-bold text-xs md:text-2xl text-primary">{children}</h2>
  );
};
export function RiskManagement({ company }: { company: SinglePropFirm }) {
  const isFutures = useIsFutures();
  const t = useTranslations("FirmOverview");
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section id="risk-management" className="space-y-6 scroll-mt-[270px]">
        <SecTitle>{t("sections.riskManagement")}</SecTitle>
        {company?.riskManagement && (
          <div className="text-sm md:text-base">
            <div
              className="danger-html"
              dir="ltr"
              dangerouslySetInnerHTML={{
                __html: company?.riskManagement,
              }}
            ></div>
          </div>
        )}
      </section>
      <Separator />
    </>
  );
}

export function MinimumTradingDays({ company }: { company: SinglePropFirm }) {
  const t = useTranslations("FirmOverview");
  const isFutures = useIsFutures();
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section
        id="minimum-trading-days"
        className="space-y-6 scroll-mt-[270px]"
      >
        <SecTitle>{t("sections.minimumTradingDays")}</SecTitle>
        {company?.minimumTradingDays && (
          <ul dir="ltr" className="space-y-2 pl-5">
            {company?.minimumTradingDays.map((item, idx) => {
              return (
                <li className="list-disc" key={idx}>
                  {item.type}: {item.days ? item.days + " Days" : "N/A"}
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

export function ProfitShare({ company }: { company: SinglePropFirm }) {
  const t = useTranslations("FirmOverview");
  const isFutures = useIsFutures();
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section id="profit-share" className="space-y-6 scroll-mt-[270px]">
        <SecTitle>{t("sections.profitShare")}</SecTitle>
        <div
          className="danger-html"
          dir="ltr"
          dangerouslySetInnerHTML={{
            __html: company?.profitShare,
          }}
        ></div>
      </section>
      <Separator />
    </>
  );
}

export function ScaleUpPlan({ company }: { company: SinglePropFirm }) {
  const t = useTranslations("FirmOverview");
  const isFutures = useIsFutures();
  if (isFutures) {
    return null;
  }
  return (
    <>
      <section id="scale-up-plan" className="space-y-6 scroll-mt-[270px]">
        <SecTitle>{t("sections.scaleUpPlan")}</SecTitle>
        <div className="space-y-5">
          {company?.scaleupPlans.map((item, idx) => {
            return (
              <div key={idx} className="space-y-2">
                <h4 dir="ltr">{item.type}</h4>
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: item.rules,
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

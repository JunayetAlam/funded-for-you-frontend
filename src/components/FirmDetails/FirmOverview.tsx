import { Badge } from "@/components/ui/badge";
import { countries, drawDowns } from "@/data";
import { SinglePropFirm } from "@/types/firm.types";
import Image from "next/image";
import { Separator } from "../ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import FO_Sidebar from "./FO_Sidebar";
import { formatCurrencyShort } from "@/lib/formatCurrencyShort ";
import { serverApi } from "@/lib/serverAxios";
import { getTranslations } from "next-intl/server";

export default async function FirmOverview({ slug }: { slug: string }) {
  const t = await getTranslations("FirmOverview");
  const { data } = await serverApi.get<{ data: SinglePropFirm }>(
    `/firms/${slug}?formData=true`
  );

  const company = data?.data as SinglePropFirm;

  const SecTitle = ({ children }: { children: React.ReactNode }) => {
    return <h2 className="font-bold text-xs md:text-2xl">{children}</h2>;
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">{t("title")}</h1>

      <div className="flex gap-8 relative flex-col lg:flex-row">
        {/* Sidebar Navigation */}
        <div className="sticky top-37 h-max bg-background z-20">
          <FO_Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Firm Overview */}
          <section id="firm-overview" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.firmOverview")}</SecTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium mb-3">
                  {t("labels.broker")}
                </h3>
                <BadgeList items={company?.brokers} />
              </div>
              <div>
                <h3 className="text-sm font-medium mb-3">
                  {t("labels.platform")}
                </h3>
                <BadgeList items={company?.platforms} />
              </div>
              <div>
                <h3 className="text-sm font-medium mb-3">
                  {t("labels.paymentMethods")}
                </h3>
                <BadgeList items={company?.paymentMethods} />
              </div>
              <div>
                <h3 className="text-sm font-medium mb-3">
                  {t("labels.payoutMethods")}
                </h3>
                <BadgeList items={company?.payoutMethods} />
              </div>
              <div>
                <h2 className="text-sm font-medium mb-3">
                  {t("labels.instruments")}
                </h2>
                <BadgeList
                  items={company?.typeOfInstruments?.map((instrument) => ({
                    title: instrument,
                  }))}
                />
              </div>
              <div>
                <h2 className="text-sm font-medium mb-3">
                  {t("labels.assets")}
                </h2>
                <BadgeList
                  items={(company?.leverages || []).map((leverage) => ({
                    title: leverage.assets,
                  }))}
                />
              </div>
            </div>
          </section>

          <Separator />

          {/* Leverage */}
          <section
            id="leverage"
            className="overflow-x-auto space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.leverage")}</SecTitle>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("tableHeaders.assets")}</TableHead>
                  <TableHead>{t("tableHeaders.INSTANT")}</TableHead>
                  <TableHead>{t("tableHeaders.oneStep")}</TableHead>
                  <TableHead>{t("tableHeaders.twoSteps")}</TableHead>
                  <TableHead>{t("tableHeaders.threeSteps")}</TableHead>
                  <TableHead>{t("tableHeaders.fourSteps")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody colSpan={5}>
                {company?.leverages.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.assets}</TableCell>
                    <TableCell>
                      {item.instantMin}-{item.instantLimit}
                    </TableCell>
                    <TableCell>
                      {item.step1Min}-{item.step1Limit}
                    </TableCell>
                    <TableCell>
                      {item.step2Min}-{item.step2Limit}
                    </TableCell>
                    <TableCell>
                      {item.step3Min}-{item.step3Limit}
                    </TableCell>
                    <TableCell>
                      {item.step4Min}-{item.step4Limit}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </section>

          <Separator />

          {/* Commissions */}
          <section id="commissions" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.commissions")}</SecTitle>
            <div className="grid grid-cols-2 gap-5">
              {company?.leverages.map((item, idx) => {
                return (
                  <div
                    key={idx}
                    className="bg-foreground/10 py-2 px-3 rounded-lg border border-border"
                  >
                    <h4 className="text-foreground/80">{item.assets}</h4>
                    <p>{item.commission || "-"}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <Separator />

          {/* Account Sizes */}
          <section
            id="account-sizes"
            className="overflow-x-auto space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.accountSizes")}</SecTitle>
            <ul dir="ltr" className="space-y-2 pl-5">
              {company?.accountSizes.map((item, idx) => {
                return (
                  <li className="list-disc" key={idx}>
                    {item.type}: {formatCurrencyShort(item.min)} -{" "}
                    {formatCurrencyShort(item.max)}
                  </li>
                );
              })}
            </ul>
          </section>
          <Separator />

          {/* Max Allocation */}
          <section
            id="max-allocation"
            className="overflow-x-auto space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.maxAllocation")}</SecTitle>
            <div>
              <ul className="space-y-2 pl-5">
                <li dir="ltr">
                  {t("sections.allocationText")}{" "}
                  {formatCurrencyShort(company?.maxAllocation || 0)}
                </li>
                {company?.allocationRules && (
                  <div className="text-sm md:text-base">
                    <div
                      className="danger-html"
                      dir="ltr"
                      dangerouslySetInnerHTML={{
                        __html: company?.allocationRules,
                      }}
                    ></div>
                  </div>
                )}
              </ul>
            </div>
          </section>
          <Separator />

          {/* dailyMaxLoss */}
          <section
            id="daily-maximum-loss"
            className="overflow-x-auto space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.dailyMaxLoss")}</SecTitle>
            <ul dir="ltr" className="space-y-2 pl-5">
              {company?.dailyMaxLoss.map((item, idx) => {
                return (
                  <li className="list-disc" key={idx}>
                    {item.type}: {formatCurrencyShort(item.dailyLoss)} -{" "}
                    {formatCurrencyShort(item.maxLoss)}
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Draw down */}
          <section
            id="drawdown"
            className="overflow-x-auto space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.drawdown")}</SecTitle>
            <BadgeList
              items={company?.drawDowns?.map((d) => ({
                title: drawDowns.find((dd) => dd.value === d)?.name || "",
              }))}
            />
          </section>
          <Separator />

          {/* Risk Management */}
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

          {/* Consistency Rules */}
          <section
            id="consistency-rules"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.consistencyRules")}</SecTitle>
            {company?.consistencyRules && (
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.consistencyRules,
                  }}
                ></div>
              </div>
            )}
          </section>

          <Separator />

          {/* Minimum Trading days */}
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

          {/* news Trading */}
          <section id="news-trading" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.newsTrading")}</SecTitle>
            <div>
              <h2 className="text-lg font-semibold">{t("sections.allowed")}</h2>
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.newsTradingAllowedRules,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold">
                {t("sections.notAllowed")}
              </h2>
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.newsTradingNotAllowedRules,
                  }}
                ></div>
              </div>
            </div>
          </section>

          <Separator />

          {/* overnightAndWeekendsHolding */}
          <section
            id="overnight-weekends-holding"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.overnightWeekendsHolding")}</SecTitle>
            <div
              className="danger-html"
              dir="ltr"
              dangerouslySetInnerHTML={{
                __html: company?.overnightAndWeekendsHolding,
              }}
            ></div>
          </section>

          <Separator />

          {/* Copy Trading */}
          <section id="copy-trading" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.copyTrading")}</SecTitle>
            <div>
              <h2 className="text-lg font-semibold">{t("sections.allowed")}</h2>
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.copyTradingAllowedRules,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold">
                {t("sections.notAllowed")}
              </h2>
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.copyTradingNotAllowedRules,
                  }}
                ></div>
              </div>
            </div>
          </section>

          <Separator />

          {/* Experts */}
          <section id="experts" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.experts")}</SecTitle>
            <div>
              <h2 className="text-lg font-semibold">{t("sections.allowed")}</h2>
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.expertsAllowedRules,
                  }}
                ></div>
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold">
                {t("sections.notAllowed")}
              </h2>
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.expertsNotAllowedRules,
                  }}
                ></div>
              </div>
            </div>
          </section>

          <Separator />

          {/* vpn-vps */}
          <section id="vpn-vps" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.vpnVps")}</SecTitle>
            <div
              className="danger-html"
              dir="ltr"
              dangerouslySetInnerHTML={{
                __html: company?.vpnVps,
              }}
            ></div>
          </section>
          <Separator />

          {/* profite-share */}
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

          {/* Payout Policy */}
          <section id="payout-policy" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.payoutPolicy")}</SecTitle>
            {company?.payoutPolicy && (
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.payoutPolicy,
                  }}
                ></div>
              </div>
            )}
          </section>

          <Separator />

          {/* Scale up plan */}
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

          {/* inatctivity rules*/}
          <section
            id="inactivity-rules"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.inactivityRules")}</SecTitle>
            {company?.inactivityRules && (
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.inactivityRules,
                  }}
                ></div>
              </div>
            )}
          </section>
          <Separator />

          {/* prohabited strategies*/}
          <section
            id="prohibited-strategies"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.prohibitedStrategies")}</SecTitle>
            {company?.prohibitedStrategies && (
              <div className="text-sm md:text-base">
                <div
                  className="danger-html"
                  dir="ltr"
                  dangerouslySetInnerHTML={{
                    __html: company?.prohibitedStrategies,
                  }}
                ></div>
              </div>
            )}
          </section>
          <Separator />

          {/* //restricted Countries  */}
          <section
            id="restricted-countries"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.restrictedCountries")}</SecTitle>
            <div className="flex flex-wrap gap-1 z-10">
              {(company?.restrictedCountries || [])
                .map((item) =>
                  countries.find((country) => country.country === item)
                )
                .filter((item) => item !== undefined)
                .map((item) => (
                  <div
                    key={item.country}
                    className="flex items-center gap-1 bg-muted px-2 py-1.5 rounded text-xs"
                  >
                    {item.flag && (
                      <div className="w-6 h-4 relative overflow-hidden">
                        <Image
                          src={item.flag}
                          alt={item.country}
                          width={24}
                          height={16}
                          className="object-cover"
                        />
                      </div>
                    )}
                    <span className="font-semibold">{item.country}</span>
                  </div>
                ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function BadgeList({ items }: { items: { title: string; logoUrl?: any }[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items?.map((item, i) => (
        <Badge
          key={i}
          variant={"secondary"}
          className="px-3 py-1 gap-2 bg-primary/15"
        >
          {item.logoUrl && (
            <Image
              src={item.logoUrl}
              alt={item.title}
              width={16}
              height={16}
              className="rounded-full object-cover"
            />
          )}
          <span className="text-xs font-medium">{item.title}</span>
        </Badge>
      ))}
    </div>
  );
}

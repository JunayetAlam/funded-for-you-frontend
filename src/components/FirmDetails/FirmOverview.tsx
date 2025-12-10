"use client";
import { Badge } from "@/components/ui/badge";
import { countries, drawDowns } from "@/data";
import { useGetSingleFirmQuery } from "@/redux/api/firms.api";
import { SinglePropFirm } from "@/types/firm.types";
import { useTranslations } from "next-intl";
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

export default function FirmOverview({ slug }: { slug: string }) {
  const t = useTranslations("FirmOverview");

  const { data } = useGetSingleFirmQuery(slug);

  const company = data?.data as SinglePropFirm;

  const SecTitle = ({ children }: { children: React.ReactNode }) => {
    return <h2 className="font-bold text-xs md:text-2xl">{children}</h2>;
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">{t("title")}</h1>

      <div className="flex gap-8 relative flex-col lg:flex-row">
        {/* Sidebar Navigation */}
        <div className="sticky top-37 lg:top-1/3 h-max bg-background z-20">
          <FO_Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Firm Overview */}
          <section id="firm-overview" className="space-y-6 scroll-mt-[270px]">
            <SecTitle>{t("sections.firmOverview")}</SecTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <SecTitle>{t("labels.broker")}</SecTitle>
                <BadgeList items={company?.brokers} />
              </div>
              <div>
                <SecTitle>{t("labels.platform")}</SecTitle>
                <BadgeList items={company?.platforms} />
              </div>
              <div>
                <SecTitle>{t("labels.paymentMethods")}</SecTitle>
                <BadgeList items={company?.paymentMethods} />
              </div>
              <div>
                <h3 className="text-sm font-medium mb-3">
                  {t("labels.payoutMethods")}
                </h3>
                <BadgeList items={company?.payoutMethods} />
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
          {/* <section
            id="account-sizes"
            className="overflow-x-auto space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.accountSizes")}</SecTitle>
          </section>
          <Separator /> */}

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

          {/* Consistency Rules */}
          <section
            id="consistency-rules"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.consistencyRules")}</SecTitle>
            {company?.firmRules && (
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

          {/* Instruments and Assets */}
          <section
            id="instruments-and-assets"
            className="space-y-6 scroll-mt-[270px]"
          >
            <SecTitle>{t("sections.instrumentsAndAssets")}</SecTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

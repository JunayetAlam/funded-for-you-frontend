"use client";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

import { StepsEnum } from "@/schema/firms.schema";
import { FieldValues } from "react-hook-form";
import CustomForm from "../Forms/CustomForm";
import { countries } from "@/data";

import { useEffect, useState } from "react";

import {
  AccountSize,
  DailyMaxLoss,
  Leverage,
  MinimumTradingDaysType,
  ScaleupPlans as ScaleupPlansType,
} from "@/types/firm.types";
import useIsFutures from "@/hooks/useIsFutures";
import { handleRTKMutation } from "@/utils/handleRTKMutation";
import { Pencil, X } from "lucide-react";
import {
  useGetSingleFirmQuery,
  useUpdateFirmMutation,
} from "@/redux/api/firms.api";
import { htmlToLexical } from "@/lib/htmlToLexical";
import FirmForm from "./FirmForm";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";

interface EditFirmDialogProps {
  firmId: string;
}

export const EditFirmDialog = ({ firmId }: EditFirmDialogProps) => {
  const t = useTranslations("FirmManagement");
  const [open, setOpen] = useState(false);
  const [updateFirm, { isLoading: isUpdating }] = useUpdateFirmMutation();
  const { data: firmData, isLoading: isFetchingFirm } = useGetSingleFirmQuery(
    { id: firmId, queryParams: [{ name: "formData", value: "true" }] },
    { skip: !open }
  );

  const [showOffer, setShowOffer] = useState(false);
  const [defaultValues, setDefaultValues] = useState<any>(null);

  useEffect(() => {
    if (firmData?.data) {
      const firm = firmData.data;

      // Check if offer exists
      if (firm.offerPercentage || firm.offerCode) {
        setShowOffer(true);
      }

      // Set default values
      setDefaultValues({
        logoUrl: firm.logoUrl || "",
        title: firm.title || "",
        yearsInOperation: firm.yearsInOperation || 0,
        dateEstablished: firm.dateEstablished
          ? new Date(firm.dateEstablished).toISOString().split("T")[0]
          : undefined,
        ceo: firm.ceo || "",
        offerPercentage: firm.offerPercentage || undefined,
        offerCode: firm.offerCode || "",
        isPopular: firm.isPopular ? "true" : "false",
        affiliateLink: firm.affiliateLink || "",
        maxAllocation: firm.maxAllocation || 0,
        country: firm.country || "",
        brokers: firm.brokers?.map((b: any) => b.id || b) || [],
        platforms: firm.platforms?.map((p: any) => p.id || p) || [],
        paymentMethods:
          firm.paymentMethods?.map((pm: any) => pm.id || pm) || [],
        payoutMethods: firm.payoutMethods?.map((pm: any) => pm.id || pm) || [],
        restrictedCountries: firm.restrictedCountries || [],
        countries: firm.countries || [],
        typeOfInstruments: firm.typeOfInstruments || [],
        drawDowns: firm.drawDowns || [],
        otherFeatures: firm.otherFeatures || [],
        programTypes: firm.programTypes || [StepsEnum.STEP1],
        leverages: firm.leverages || [],

        accountSizes: firm.accountSizes || [],
        dailyMaxLoss: firm.dailyMaxLoss || [],
        minimumTradingDays: firm.minimumTradingDays || [],
        scaleupPlans:
          (firm.scaleupPlans as ScaleupPlansType[]).map((item: any) => {
            return {
              ...item,
              rules: htmlToLexical(item.rules) || "",
              rulesArabic: htmlToLexical(item.rulesArabic) || "",
            };
          }) || [],

        allocationRules: htmlToLexical(firm.allocationRules) || "",
        newsTradingAllowedRules:
          htmlToLexical(firm.newsTradingAllowedRules) || "",
        newsTradingNotAllowedRules:
          htmlToLexical(firm.newsTradingNotAllowedRules) || "",
        overnightAndWeekendsHolding:
          htmlToLexical(firm.overnightAndWeekendsHolding) || "",
        copyTradingAllowedRules:
          htmlToLexical(firm.copyTradingAllowedRules) || "",
        copyTradingNotAllowedRules:
          htmlToLexical(firm.copyTradingNotAllowedRules) || "",
        expertsAllowedRules: htmlToLexical(firm.expertsAllowedRules) || "",
        expertsNotAllowedRules:
          htmlToLexical(firm.expertsNotAllowedRules) || "",
        payoutPolicy: htmlToLexical(firm.payoutPolicy) || "",
        consistencyRules: htmlToLexical(firm.consistencyRules) || "",
        riskManagement: htmlToLexical(firm.riskManagement) || "",
        vpnVps: htmlToLexical(firm.vpnVps) || "",
        profitShare: htmlToLexical(firm.profitShare) || "",
        inactivityRules: htmlToLexical(firm.inactivityRules) || "",
        prohibitedStrategies: htmlToLexical(firm.prohibitedStrategies) || "",

        payoutPolicyArabic: htmlToLexical(firm.payoutPolicyArabic) || "",
        consistencyRulesArabic:
          htmlToLexical(firm.consistencyRulesArabic) || "",
        allocationRulesArabic: htmlToLexical(firm.allocationRulesArabic) || "",
        newsTradingAllowedRulesArabic:
          htmlToLexical(firm.newsTradingAllowedRulesArabic) || "",
        newsTradingNotAllowedRulesArabic:
          htmlToLexical(firm.newsTradingNotAllowedRulesArabic) || "",
        overnightAndWeekendsHoldingArabic:
          htmlToLexical(firm.overnightAndWeekendsHoldingArabic) || "",
        copyTradingAllowedRulesArabic:
          htmlToLexical(firm.copyTradingAllowedRulesArabic) || "",
        copyTradingNotAllowedRulesArabic:
          htmlToLexical(firm.copyTradingNotAllowedRulesArabic) || "",
        expertsAllowedRulesArabic:
          htmlToLexical(firm.expertsAllowedRulesArabic) || "",
        expertsNotAllowedRulesArabic:
          htmlToLexical(firm.expertsNotAllowedRulesArabic) || "",
        riskManagementArabic: htmlToLexical(firm.riskManagementArabic) || "",
        vpnVpsArabic: htmlToLexical(firm.vpnVpsArabic) || "",
        profitShareArabic: htmlToLexical(firm.profitShareArabic) || "",
        inactivityRulesArabic: htmlToLexical(firm.inactivityRulesArabic) || "",
        prohibitedStrategiesArabic:
          htmlToLexical(firm.prohibitedStrategiesArabic) || "",
      });
    }
  }, [firmData]);

  const handleSubmit = async (data: FieldValues) => {
    const formData = {
      title: data.title,
      yearsInOperation: Number(data.yearsInOperation),
      dateEstablished: new Date(data.dateEstablished),
      ceo: data.ceo,
      hidden: false,
      brokers: data.brokers,
      platforms: data.platforms,
      paymentMethods: data.paymentMethods,
      payoutMethods: data.payoutMethods,
      restrictedCountries: data.restrictedCountries,
      countries: countries
        .filter((c) => !data.restrictedCountries.includes(c.country))
        .map((item) => item.country),
      typeOfInstruments: data.typeOfInstruments,
      drawDowns: data.drawDowns,
      otherFeatures: data.otherFeatures,
      programTypes: data.programTypes,
      affiliateLink: data.affiliateLink,
      maxAllocation: Number(data.maxAllocation),
      payoutPolicy: data.payoutPolicy,
      consistencyRules: data.consistencyRules,
      country: data.country,
      isPopular: data.isPopular === "true" ? true : false,
      leverages: data.leverages.map((item: Leverage) => ({
        id: item.id || undefined,
        assets: item.assets,
        commission: item.commission,
        commissionArabic: item.commissionArabic,
        step1Min: Number(item.step1Min),
        step1Limit: Number(item.step1Limit),
        step2Min: Number(item.step2Min),
        step2Limit: Number(item.step2Limit),
        step3Min: Number(item.step3Min),
        step3Limit: Number(item.step3Limit),
        step4Min: Number(item.step4Min),
        step4Limit: Number(item.step4Limit),
        instantMin: Number(item.instantMin),
        instantLimit: Number(item.instantLimit),
      })),
      ...(showOffer && {
        offerPercentage: Number(data.offerPercentage) || 0,
        offerCode: data.offerCode || "",
      }),
      accountSizes: (data.accountSizes as AccountSize[]).map((item) => {
        return {
          ...item,
          min: Number(item.min),
          max: Number(item.max),
        };
      }),
      dailyMaxLoss: (data.dailyMaxLoss as DailyMaxLoss[]).map((item) => {
        return {
          ...item,
          dailyLoss: Number(item.dailyLoss),
          maxLoss: Number(item.maxLoss),
        };
      }),
      minimumTradingDays: (
        data.minimumTradingDays as MinimumTradingDaysType[]
      ).map((item) => {
        return {
          ...item,
          days: Number(item.days),
        };
      }),
      scaleupPlans: data.scaleupPlans,
      allocationRules: data.allocationRules,
      newsTradingAllowedRules: data.newsTradingAllowedRules,
      newsTradingNotAllowedRules: data.newsTradingNotAllowedRules,
      overnightAndWeekendsHolding: data.overnightAndWeekendsHolding,
      copyTradingAllowedRules: data.copyTradingAllowedRules,
      copyTradingNotAllowedRules: data.copyTradingNotAllowedRules,
      expertsAllowedRules: data.expertsAllowedRules,
      expertsNotAllowedRules: data.expertsNotAllowedRules,
      riskManagement: data.riskManagement,
      vpnVps: data.vpnVps,
      profitShare: data.profitShare,
      inactivityRules: data.inactivityRules,
      prohibitedStrategies: data.prohibitedStrategies,

      payoutPolicyArabic: data.payoutPolicyArabic,
      consistencyRulesArabic: data.consistencyRulesArabic,
      allocationRulesArabic: data.allocationRulesArabic,
      newsTradingAllowedRulesArabic: data.newsTradingAllowedRulesArabic,
      newsTradingNotAllowedRulesArabic: data.newsTradingNotAllowedRulesArabic,
      overnightAndWeekendsHoldingArabic: data.overnightAndWeekendsHoldingArabic,
      copyTradingAllowedRulesArabic: data.copyTradingAllowedRulesArabic,
      copyTradingNotAllowedRulesArabic: data.copyTradingNotAllowedRulesArabic,
      expertsAllowedRulesArabic: data.expertsAllowedRulesArabic,
      expertsNotAllowedRulesArabic: data.expertsNotAllowedRulesArabic,
      riskManagementArabic: data.riskManagementArabic,
      vpnVpsArabic: data.vpnVpsArabic,
      profitShareArabic: data.profitShareArabic,
      inactivityRulesArabic: data.inactivityRulesArabic,
      prohibitedStrategiesArabic: data.prohibitedStrategiesArabic,
    };

    const sendingData = new FormData();
    sendingData.append("data", JSON.stringify(formData));

    // Only append logo if a new file is provided
    if (data.logoUrl instanceof File) {
      sendingData.append("logo", data.logoUrl);
    }

    const toastId = toast.loading("Updating firm...");

    try {
      await updateFirm({ id: firmId, data: sendingData }).unwrap();
      setOpen(false);
      toast.success("Firm updated successfully", { id: toastId });
    } catch (error) {
      toast.error("Failed to update firm", { id: toastId });
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button linearClassName="w-9 h-9" variant="outline" size="icon">
          <Pencil className="h-4 w-4" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-full md:container! h-[85vh] overflow-y-auto pt-0">
        <div className="flex justify-between items-center sticky top-0 right-0 bg-background z-50 py-4">
          <AlertDialogHeader>
            <AlertDialogTitle>{t("editFirm")}</AlertDialogTitle>
          </AlertDialogHeader>
          <Button
            size={"icon"}
            variant={"outline2"}
            onClick={() => setOpen(false)}
            className=""
          >
            <X />
          </Button>
        </div>

        <AlertDialogDescription>
          {isFetchingFirm ? (
            <div className="flex items-center justify-center py-8">
              <p>Loading firm data...</p>
            </div>
          ) : defaultValues ? (
            <CustomForm
              onSubmit={handleSubmit}
              defaultValues={defaultValues}
              className="space-y-6 py-4"
            >
              <FirmForm
                open={open}
                logoUrl={firmData.data.logoUrl}
                showOffer={showOffer}
                setShowOffer={setShowOffer}
              />
              <Button
                disabled={isUpdating}
                type="submit"
                className="w-full h-11"
              >
                {isUpdating ? t("updatingFirm") : t("updateFirm")}
              </Button>
            </CustomForm>
          ) : null}
        </AlertDialogDescription>
      </AlertDialogContent>
    </AlertDialog>
  );
};

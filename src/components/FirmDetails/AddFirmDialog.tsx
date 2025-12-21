"use client";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FirmTypeEnum, StepsEnum } from "@/schema/firms.schema";
import { FieldValues } from "react-hook-form";
import CustomForm from "../Forms/CustomForm";
import { countries } from "@/data";
import { useState } from "react";
import {
  AccountSize,
  DailyMaxLoss,
  Leverage,
  MinimumTradingDaysType,
} from "@/types/firm.types";
import useIsFutures from "@/hooks/useIsFutures";
import { useCreateFirmMutation } from "@/redux/api/firms.api";
import { handleRTKMutation } from "@/utils/handleRTKMutation";

import FirmForm from "./FirmForm";
import { toast } from "sonner";

export const defaultValues = {
  logoUrl: "",
  firmType: FirmTypeEnum.FOREX,
  title: "",
  yearsInOperation: 0,
  dateEstablished: undefined,
  ceo: "",
  offerPercentage: undefined,
  offerCode: "",
  isPopular: "false",
  affiliateLink: "",
  maxAllocation: 0,
  country: "",

  brokers: [],
  platforms: [],
  paymentMethods: [],
  payoutMethods: [],
  restrictedCountries: [],
  typeOfInstruments: [],
  drawDowns: [],
  otherFeatures: [],
  programTypes: [StepsEnum.STEP1],

  leverages: [],
  accountSizes: [],
  dailyMaxLoss: [],
  minimumTradingDays: [],
  scaleupPlans: [],

  allocationRules: "",
  newsTradingAllowedRules: "",
  newsTradingNotAllowedRules: "",
  overnightAndWeekendsHolding: "",
  copyTradingAllowedRules: "",
  copyTradingNotAllowedRules: "",
  expertsAllowedRules: "",
  expertsNotAllowedRules: "",
  riskManagement: "",
  vpnVps: "",
  profitShare: "",
  inactivityRules: "",
  prohibitedStrategies: "",

  payoutPolicyArabic: "",
  consistencyRulesArabic: "",
  allocationRulesArabic: "",
  newsTradingAllowedRulesArabic: "",
  newsTradingNotAllowedRulesArabic: "",
  overnightAndWeekendsHoldingArabic: "",
  copyTradingAllowedRulesArabic: "",
  copyTradingNotAllowedRulesArabic: "",
  expertsAllowedRulesArabic: "",
  expertsNotAllowedRulesArabic: "",
  riskManagementArabic: "",
  vpnVpsArabic: "",
  profitShareArabic: "",
  inactivityRulesArabic: "",
  prohibitedStrategiesArabic: "",
};

export const AddFirmDialog = () => {
  const t = useTranslations("FirmManagement");
  const [open, setOpen] = useState(false);
  const [createFirm, { isLoading }] = useCreateFirmMutation();
  const isFutures = useIsFutures();
  const [showOffer, setShowOffer] = useState(false);

  const handleSubmit = async (data: FieldValues) => {
    const formData = {
      firmType: isFutures ? "FUTURES" : "FOREX",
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
      leverages: (data.leverages || []).map((item: Leverage) => ({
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
        (data.minimumTradingDays || []) as MinimumTradingDaysType[]
      ).map((item) => {
        return {
          ...item,
          days: Number(item.days),
        };
      }),
      scaleupPlans: data.scaleupPlans || [],
      allocationRules: data.allocationRules,
      newsTradingAllowedRules: data.newsTradingAllowedRules,
      newsTradingNotAllowedRules: data.newsTradingNotAllowedRules,
      overnightAndWeekendsHolding: data.overnightAndWeekendsHolding,
      copyTradingAllowedRules: data.copyTradingAllowedRules,
      copyTradingNotAllowedRules: data.copyTradingNotAllowedRules,
      expertsAllowedRules: data.expertsAllowedRules,
      expertsNotAllowedRules: data.expertsNotAllowedRules,
      riskManagement: data.riskManagement || "",
      vpnVps: data.vpnVps,
      profitShare: data.profitShare || "",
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
    sendingData.append("logo", data.logoUrl);
    const toastId = toast.loading("Creating firm...");
    try {
      await createFirm(sendingData).unwrap();
      setOpen(false);
      toast.success("Firm created successfully", { id: toastId });
    } catch (error) {
      toast.error("Failed to create firm", { id: toastId });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>{t("addFirm")}</Button>
      </DialogTrigger>
      <DialogContent className="max-w-full md:container! h-[85vh] overflow-y-auto  ">
        <DialogHeader>
          <DialogTitle>{t("addNewFirm")}</DialogTitle>
        </DialogHeader>
        <CustomForm
          onSubmit={handleSubmit}
          defaultValues={defaultValues}
          className="space-y-6 py-4"
        >
          <FirmForm
            open={open}
            showOffer={showOffer}
            setShowOffer={setShowOffer}
          />
          <Button disabled={isLoading} type="submit" className="w-full h-11">
            {isLoading ? t("creatingFirm") : t("createFirm")}
          </Button>
        </CustomForm>
      </DialogContent>
    </Dialog>
  );
};

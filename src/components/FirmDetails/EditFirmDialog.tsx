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
import CustomInput from "../Forms/CustomInput";
import { countries } from "@/data";
import CustomComboBoxMultiple from "../Forms/CustomComboBoxMultiple";
import { useEffect, useState } from "react";
import { Toggle } from "../ui/toggle";
import CustomSelect from "../Forms/CustomSelect";
import { useGetAllPaymentMethodQuery } from "@/redux/api/paymentMethodApi";
import { useGetAllPlatformQuery } from "@/redux/api/platformApi";
import { useGetBrokersQuery } from "@/redux/api/brokerApi";
import { Broker } from "@/types/broker.type";
import { Platform } from "@/types";
import { PaymentMethod } from "@/types/payment-method";
import RichTextEditor from "../Forms/RichTextEditor";
import Leverages from "./Leverages";
import { Leverage } from "@/types/firm.types";
import useIsFutures from "@/hooks/useIsFutures";
import BMImageUpload from "../Overview/BrokerManagement/BMImageUpload";

import { toast } from "sonner";
import { handleRTKMutation } from "@/utils/handleRTKMutation";
import { Pencil } from "lucide-react";
import {
  useGetSingleFirmQuery,
  useUpdateFirmMutation,
} from "@/redux/api/firms.api";
import { htmlToLexical } from "@/lib/htmlToLexical";

const programTypes = [
  { name: "1 Step", value: "STEP1" },
  { name: "2 Step", value: "STEP2" },
  { name: "3 Step", value: "STEP3" },
  { name: "4 Step", value: "STEP4" },
  { name: "Instant", value: "INSTANT" },
];

const drawDowns = [
  { name: "Balance Based", value: "Balance Based" },
  { name: "Equity Based", value: "Equity Based" },
  { name: "Trailing EOD", value: "Trailing EOD" },
  { name: "Trailing Intraday", value: "Trailing Intraday" },
  { name: "Smart DD", value: "Smart DD" },
];

const otherFeatures = [
  { name: "Expert Advisor", value: "Expert Advisor" },
  { name: "News Trading", value: "News Trading" },
  { name: "Overnight Holding", value: "Overnight Holding" },
  { name: "Weekend Holding", value: "Weekend Holding" },
  { name: "Swap Free Account", value: "Swap Free Account" },
  { name: "Trade Copying", value: "Trade Copying" },
];

const propFirmInstrumentTypes = [
  { name: "Forex", value: "Forex" },
  { name: "CFD", value: "CFD" },
  { name: "Stocks", value: "Stocks" },
  { name: "Futures", value: "Futures" },
  { name: "Options", value: "Options" },
  { name: "Cryptocurrencies", value: "Cryptocurrencies" },
];

interface EditFirmDialogProps {
  firmId: string;
}

export const EditFirmDialog = ({ firmId }: EditFirmDialogProps) => {
  const t = useTranslations("FirmManagement");
  const [open, setOpen] = useState(false);
  const [updateFirm, { isLoading: isUpdating }] = useUpdateFirmMutation();
  const { data: firmData, isLoading: isFetchingFirm } = useGetSingleFirmQuery(
    firmId,
    { skip: !open }
  );

  const isFutures = useIsFutures();
  const [leverages, setLeverages] = useState<(Leverage & { id?: string })[]>(
    []
  );
  const [showOffer, setShowOffer] = useState(false);
  const [defaultValues, setDefaultValues] = useState<any>(null);

  const { data: paymentMethods, isLoading: isLoadingPaymentMethods } =
    useGetAllPaymentMethodQuery([{ name: "limit", value: 1000 }], {
      skip: !open,
    });
  const { data: platforms, isLoading: isLoadingPlatforms } =
    useGetAllPlatformQuery([{ name: "limit", value: 1000 }], { skip: !open });
  const { data: brokers, isLoading: isLoadingBrokers } = useGetBrokersQuery(
    [{ name: "limit", value: 1000 }],
    { skip: !open }
  );

  useEffect(() => {
    if (firmData?.data) {
      const firm = firmData.data;

      // Set leverages
      if (firm.leverages) {
        setLeverages(firm.leverages);
      }

      // Check if offer exists
      if (firm.offerPercentage || firm.offerCode) {
        setShowOffer(true);
      }

      // Set default values
      setDefaultValues({
        logoUrl: firm.logoUrl || "",
        firmType: firm.firmType || FirmTypeEnum.FOREX,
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

        firmRules: htmlToLexical(firm.firmRules) || "",
        payoutPolicy: htmlToLexical(firm.payoutPolicy) || "",
        consistencyRules: htmlToLexical(firm.consistencyRules) || "",

        programTypes: firm.programTypes || [StepsEnum.STEP1],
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
      countries: data.countries,
      typeOfInstruments: data.typeOfInstruments,
      drawDowns: data.drawDowns,
      otherFeatures: data.otherFeatures,
      programTypes: data.programTypes,
      affiliateLink: data.affiliateLink,
      maxAllocation: Number(data.maxAllocation),

      firmRules: data.firmRules,
      payoutPolicy: data.payoutPolicy,
      consistencyRules: data.consistencyRules,

      country: data.country,
      isPopular: data.isPopular === "true" ? true : false,
      leverages: leverages.map((item) => ({
        id: item.id || undefined,
        assets: item.assets,
        commission: item.commission,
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
    };

    const sendingData = new FormData();
    sendingData.append("data", JSON.stringify(formData));

    // Only append logo if a new file is provided
    if (data.logoUrl instanceof File) {
      sendingData.append("logo", data.logoUrl);
    }

    const result = await handleRTKMutation(
      updateFirm({ id: firmId, data: sendingData })
    );

    if (result.success) {
      setOpen(false);
    }
  };

  const allBrokers: Broker[] = brokers?.data.brokers || [];
  const allPlatforms: Platform[] = platforms?.data.platforms || [];
  const allPaymentMethods: PaymentMethod[] = paymentMethods?.data || [];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button linearClassName="w-9 h-9" variant="outline" size="icon">
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="container! h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("editFirm")}</DialogTitle>
        </DialogHeader>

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
            {/* Basic Information Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold border-b pb-2">
                {t("basicInfo")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2"></div>
                <CustomInput
                  type="text"
                  label={t("firmTitle")}
                  name="title"
                  fieldClassName="h-11"
                  placeholder={t("firmTitlePlaceholder")}
                  required
                />
                <CustomSelect
                  name="isPopular"
                  label={t("markPopular")}
                  placeholder={t("selectStatus")}
                  options={[
                    { value: "true", label: t("yes") },
                    { value: "false", label: t("no") },
                  ]}
                />
                <CustomInput
                  type="text"
                  label={t("ceo")}
                  name="ceo"
                  fieldClassName="h-11"
                  placeholder={t("ceoPlaceholder")}
                  required
                />
                <CustomInput
                  type="number"
                  label={t("yearsInOperation")}
                  name="yearsInOperation"
                  fieldClassName="h-11"
                  placeholder={t("yearsPlaceholder")}
                  required
                />
                <CustomInput
                  type="date"
                  label={t("dateEstablished")}
                  name="dateEstablished"
                  fieldClassName="h-11"
                  placeholder={t("datePlaceholder")}
                  required
                />
                <CustomComboBoxMultiple
                  name="country"
                  mode="single"
                  label={t("primaryCountry")}
                  placeholder={t("countryPlaceholder")}
                  options={countries.map((country) => ({
                    value: country.country,
                    name: country.country,
                    image: country?.flag,
                  }))}
                  required
                />
              </div>
            </div>

            {/* Financial Information Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold border-b pb-2">
                {t("financialDetails")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CustomInput
                  type="number"
                  label={t("maxAllocation")}
                  name="maxAllocation"
                  fieldClassName="h-11"
                  placeholder={t("maxAllocationPlaceholder")}
                  required
                />
                <CustomInput
                  type="text"
                  label={t("affiliateLink")}
                  name="affiliateLink"
                  fieldClassName="h-11"
                  placeholder={t("affiliateLinkPlaceholder")}
                  required
                />
                <div className="md:col-span-2 space-y-3">
                  <Toggle
                    pressed={showOffer}
                    onPressedChange={setShowOffer}
                    variant="outline"
                    className="w-full justify-center"
                  >
                    {showOffer ? t("hideOffer") : t("addOffer")}
                  </Toggle>
                  {showOffer && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-foreground/20 rounded-lg">
                      <CustomInput
                        type="number"
                        label={t("offerPercentage")}
                        name="offerPercentage"
                        fieldClassName="h-11"
                        placeholder={t("offerPercentagePlaceholder")}
                        required
                      />
                      <CustomInput
                        type="text"
                        label={t("offerCode")}
                        name="offerCode"
                        fieldClassName="h-11"
                        placeholder={t("offerCodePlaceholder")}
                        required
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Trading Configuration Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold border-b pb-2">
                {t("tradingConfig")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CustomComboBoxMultiple
                  name="programTypes"
                  label={t("programTypes")}
                  placeholder={t("programTypesPlaceholder")}
                  options={programTypes}
                  required
                />
                <CustomComboBoxMultiple
                  name="propFirmInstrumentTypes"
                  label={t("instruments")}
                  placeholder={t("instrumentsPlaceholder")}
                  options={propFirmInstrumentTypes}
                  required
                />
                <CustomComboBoxMultiple
                  name="platforms"
                  isLoading={isLoadingPlatforms}
                  label={t("platforms")}
                  placeholder={t("platformsPlaceholder")}
                  options={allPlatforms.map((platform) => ({
                    value: platform.id,
                    image: platform.logoUrl,
                    name: platform.title,
                  }))}
                  required
                />
                <CustomComboBoxMultiple
                  name="brokers"
                  isLoading={isLoadingBrokers}
                  label={t("brokers")}
                  placeholder={t("brokersPlaceholder")}
                  options={allBrokers.map((broker) => ({
                    value: broker.id,
                    image: broker.logoUrl,
                    name: broker.title,
                  }))}
                  required
                />
              </div>
            </div>

            {/* Payment & Geographic Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold border-b pb-2">
                {t("paymentGeo")}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <CustomComboBoxMultiple
                  name="paymentMethods"
                  isLoading={isLoadingPaymentMethods}
                  label={t("paymentMethods")}
                  placeholder={t("paymentMethodsPlaceholder")}
                  options={allPaymentMethods.map((paymentMethod) => ({
                    value: paymentMethod.id,
                    name: paymentMethod.title,
                    image: paymentMethod.logoUrl,
                  }))}
                  required
                />
                <CustomComboBoxMultiple
                  name="payoutMethods"
                  isLoading={isLoadingPaymentMethods}
                  label={t("payoutMethods")}
                  placeholder={t("payoutMethodsPlaceholder")}
                  options={allPaymentMethods.map((payoutMethod) => ({
                    value: payoutMethod.id,
                    name: payoutMethod.title,
                    image: payoutMethod.logoUrl,
                  }))}
                  required
                />
                <CustomComboBoxMultiple
                  name="drawDowns"
                  label={t("drawdowns")}
                  placeholder={t("drawdownsPlaceholder")}
                  options={drawDowns.map((drawDown) => ({
                    value: drawDown.value,
                    name: drawDown.name,
                  }))}
                  required
                />
                <CustomComboBoxMultiple
                  name="otherFeatures"
                  label={t("otherFeatures")}
                  placeholder={t("otherFeaturesPlaceholder")}
                  options={otherFeatures.map((otherFeature) => ({
                    value: otherFeature.value,
                    name: otherFeature.name,
                  }))}
                  required
                />
                <CustomComboBoxMultiple
                  name="countries"
                  label={t("availableCountries")}
                  placeholder={t("availableCountriesPlaceholder")}
                  options={countries.map((country) => ({
                    value: country.country,
                    name: country.country,
                    image: country?.flag,
                  }))}
                  required
                />
                <CustomComboBoxMultiple
                  name="restrictedCountries"
                  label={t("restrictedCountries")}
                  placeholder={t("restrictedCountriesPlaceholder")}
                  options={countries.map((country) => ({
                    value: country.country,
                    name: country.country,
                    image: country?.flag,
                  }))}
                  required
                />
              </div>
            </div>

            {/* Leverages Section */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold border-b pb-2">
                {t("leverageConfig")}
              </h3>
              <Leverages leverages={leverages} setLeverages={setLeverages} />
            </div>

            {/* Policies & Rules Section */}
            <div className="space-y-4 grid grid-cols-1">
              <h3 className="text-sm font-semibold border-b pb-2">
                {t("policiesRules")}
              </h3>
              <RichTextEditor
                name="firmRules"
                label={t("firmRules")}
                required
              />
              <RichTextEditor
                name="payoutPolicy"
                label={t("payoutPolicy")}
                required
              />
              <RichTextEditor
                name="consistencyRules"
                label={t("consistencyRules")}
                required
              />
            </div>

            <Button disabled={isUpdating} type="submit" className="w-full h-11">
              {isUpdating ? t("updatingFirm") : t("updateFirm")}
            </Button>
          </CustomForm>
        ) : null}
      </DialogContent>
    </Dialog>
  );
};

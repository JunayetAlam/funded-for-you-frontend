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
import { useState } from "react";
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
import { useCreateFirmMutation } from "@/redux/api/firms.api";
import { toast } from "sonner";
import { handleRTKMutation } from "@/utils/handleRTKMutation";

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
  countries: [],
  typeOfInstruments: [],
  drawDowns: [],
  otherFeatures: [],
  firmRules: "",
  programTypes: [StepsEnum.STEP1],
};

export const AddFirmDialog = () => {
  const t = useTranslations("FirmManagement");
  const [createFirm, { isLoading }] = useCreateFirmMutation();
  const isFutures = useIsFutures();
  const [leverages, setLeverages] = useState<Leverage[]>([]);
  const { data: paymentMethods, isLoading: isLoadingPaymentMethods } =
    useGetAllPaymentMethodQuery([{ name: "limit", value: 1000 }]);
  const { data: platforms, isLoading: isLoadingPlatforms } =
    useGetAllPlatformQuery([{ name: "limit", value: 1000 }]);
  const { data: brokers, isLoading: isLoadingBrokers } = useGetBrokersQuery([
    { name: "limit", value: 1000 },
  ]);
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
      countries: data.countries,
      typeOfInstruments: data.typeOfInstruments,
      drawDowns: data.drawDowns,
      otherFeatures: data.otherFeatures,
      firmRules: data.firmRules,
      programTypes: data.programTypes,
      affiliateLink: data.affiliateLink,
      maxAllocation: Number(data.maxAllocation),
      payoutPolicy: data.payoutPolicy,
      consistencyRules: data.consistencyRules,
      country: data.country,
      isPopular: data.isPopular === "true" ? true : false,
      leverages: leverages.map((item) => ({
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
    sendingData.append("logo", data.logoUrl);
    console.log(data.logoUrl);
    await handleRTKMutation(createFirm(sendingData));
  };

  const allBrokers: Broker[] = brokers?.data.brokers || [];
  const allPlatforms: Platform[] = platforms?.data.platforms || [];
  const allPaymentMethods: PaymentMethod[] = paymentMethods?.data || [];
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{t("addFirm")}</Button>
      </DialogTrigger>
      <DialogContent className=" container! h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("addNewFirm")}</DialogTitle>
        </DialogHeader>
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
              <div className="md:col-span-2">
                <BMImageUpload />
              </div>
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
            <RichTextEditor name="firmRules" label={t("firmRules")} required />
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

          <Button disabled={isLoading} type="submit" className="w-full h-11">
            {isLoading ? t("creatingFirm") : t("createFirm")}
          </Button>
        </CustomForm>
      </DialogContent>
    </Dialog>
  );
};

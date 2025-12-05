"use client";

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
        <Button>Add new Firm</Button>
      </DialogTrigger>
      <DialogContent className=" container! h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Firm</DialogTitle>
        </DialogHeader>
        <CustomForm
          onSubmit={handleSubmit}
          defaultValues={defaultValues}
          className="space-y-6 py-4"
        >
          {/* Basic Information Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold border-b pb-2">
              Basic Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <BMImageUpload />
              </div>
              <CustomInput
                type="text"
                label="Firm Title"
                name="title"
                fieldClassName="h-11"
                placeholder="Enter firm title"
                required
              />
              <CustomSelect
                name="isPopular"
                label="Mark as Popular"
                placeholder="Select status"
                options={[
                  { value: "true", label: "Yes" },
                  { value: "false", label: "No" },
                ]}
              />
              <CustomInput
                type="text"
                label="CEO"
                name="ceo"
                fieldClassName="h-11"
                placeholder="Enter CEO name"
                required
              />
              <CustomInput
                type="number"
                label="Years in Operation"
                name="yearsInOperation"
                fieldClassName="h-11"
                placeholder="Enter years"
                required
              />
              <CustomInput
                type="date"
                label="Date Established"
                name="dateEstablished"
                fieldClassName="h-11"
                placeholder="Select date"
                required
              />
              <CustomComboBoxMultiple
                name="country"
                mode="single"
                label="Primary Country"
                placeholder="Select country"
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
              Financial Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomInput
                type="number"
                label="Max Allocation"
                name="maxAllocation"
                fieldClassName="h-11"
                placeholder="Enter max allocation"
                required
              />
              <CustomInput
                type="text"
                label="Affiliate Link"
                name="affiliateLink"
                fieldClassName="h-11"
                placeholder="Enter affiliate link"
                required
              />
              <div className="md:col-span-2 space-y-3">
                <Toggle
                  pressed={showOffer}
                  onPressedChange={setShowOffer}
                  variant="outline"
                  className="w-full justify-center"
                >
                  {showOffer ? "Hide Offer Details" : "Add Promotional Offer"}
                </Toggle>
                {showOffer && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-foreground/20 rounded-lg">
                    <CustomInput
                      type="number"
                      label="Offer Percentage"
                      name="offerPercentage"
                      fieldClassName="h-11"
                      placeholder="e.g., 10"
                      required
                    />
                    <CustomInput
                      type="text"
                      label="Offer Code"
                      name="offerCode"
                      fieldClassName="h-11"
                      placeholder="e.g., SAVE10"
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
              Trading Configuration
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomComboBoxMultiple
                name="programTypes"
                label="Program Types"
                placeholder="Select program types"
                options={programTypes}
                required
              />
              <CustomComboBoxMultiple
                name="propFirmInstrumentTypes"
                label="Instruments Available"
                placeholder="Select instruments"
                options={propFirmInstrumentTypes}
                required
              />
              <CustomComboBoxMultiple
                name="platforms"
                isLoading={isLoadingPlatforms}
                label="Trading Platforms"
                placeholder="Select platforms"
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
                label="Brokers"
                placeholder="Select brokers"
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
              Payment & Geographic Coverage
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <CustomComboBoxMultiple
                name="paymentMethods"
                isLoading={isLoadingPaymentMethods}
                label="Payment Methods"
                placeholder="Select payment methods"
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
                label="Payout Methods"
                placeholder="Select payout methods"
                options={allPaymentMethods.map((payoutMethod) => ({
                  value: payoutMethod.id,
                  name: payoutMethod.title,
                  image: payoutMethod.logoUrl,
                }))}
                required
              />
              <CustomComboBoxMultiple
                name="drawDowns"
                label="Drawdowns"
                placeholder="Select drawdowns"
                options={drawDowns.map((drawDown) => ({
                  value: drawDown.value,
                  name: drawDown.name,
                }))}
                required
              />
              <CustomComboBoxMultiple
                name="otherFeatures"
                label="Other Features"
                placeholder="Select other features"
                options={otherFeatures.map((otherFeature) => ({
                  value: otherFeature.value,
                  name: otherFeature.name,
                }))}
                required
              />
              <CustomComboBoxMultiple
                name="countries"
                label="Available Countries"
                placeholder="Select countries"
                options={countries.map((country) => ({
                  value: country.country,
                  name: country.country,
                  image: country?.flag,
                }))}
                required
              />
              <CustomComboBoxMultiple
                name="restrictedCountries"
                label="Restricted Countries"
                placeholder="Select restricted countries"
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
              Leverage Configuration
            </h3>
            <Leverages leverages={leverages} setLeverages={setLeverages} />
          </div>

          {/* Policies & Rules Section */}
          <div className="space-y-4 grid grid-cols-1">
            <h3 className="text-sm font-semibold border-b pb-2">
              Policies & Rules
            </h3>
            <RichTextEditor name="firmRules" label="Firm Rules" required />
            <RichTextEditor
              name="payoutPolicy"
              label="Payout Policy"
              required
            />
            <RichTextEditor
              name="consistencyRules"
              label="Consistency Rules"
              required
            />
          </div>

          <Button disabled={isLoading} type="submit" className="w-full h-11">
            {isLoading ? "Creating Firm..." : "Create Firm"}
          </Button>
        </CustomForm>
      </DialogContent>
    </Dialog>
  );
};

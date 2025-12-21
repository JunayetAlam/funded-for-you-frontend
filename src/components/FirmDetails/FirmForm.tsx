import CustomInput from "../Forms/CustomInput";
import {
  countries,
  drawDowns,
  otherFeatures,
  programTypes,
  propFirmInstrumentTypes,
} from "@/data";
import CustomComboBoxMultiple from "../Forms/CustomComboBoxMultiple";
import { Toggle } from "../ui/toggle";
import CustomSelect from "../Forms/CustomSelect";
import RichTextEditor from "../Forms/RichTextEditor";
import Leverages from "./Leverages";
import BMImageUpload from "../Overview/BrokerManagement/BMImageUpload";
import {
  AccountSizes,
  DailyMaxLosses,
  MinimumTradingDays,
  MonthAndYear,
  ScaleupPlans,
} from "./ExtraField";
import { useTranslations } from "next-intl";
import useIsFutures from "@/hooks/useIsFutures";
import { useGetAllPaymentMethodQuery } from "@/redux/api/paymentMethodApi";
import { useGetAllPlatformQuery } from "@/redux/api/platformApi";
import { useGetBrokersQuery } from "@/redux/api/brokerApi";
import { Broker } from "@/types/broker.type";
import { Platform } from "@/types";
import { PaymentMethod } from "@/types/payment-method";
export default function FirmForm({
  showOffer,
  setShowOffer,
  logoUrl,
  open,
}: {
  showOffer: boolean;
  setShowOffer: (value: boolean) => void;
  logoUrl?: string;
  open: boolean;
}) {
  const t = useTranslations("FirmManagement");
  const isFutures = useIsFutures();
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

  const allBrokers: Broker[] = brokers?.data.brokers || [];
  const allPlatforms: Platform[] = platforms?.data.platforms || [];
  const allPaymentMethods: PaymentMethod[] = paymentMethods?.data || [];
  return (
    <>
      {/* Basic Information Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("basicInfo")}
        </h3>
        <BMImageUpload logoUrl={logoUrl} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
          <MonthAndYear />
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="allocationRules"
            label={t("allocationRules")}
            required
          />
          <RichTextEditor
            name="allocationRulesArabic"
            label={t("allocationRulesArabic")}
            required
          />
        </div>

        {/* Offer Section */}
        <div className="space-y-3">
          <Toggle
            pressed={showOffer}
            onPressedChange={setShowOffer}
            variant="outline"
            className="w-full justify-center"
          >
            {showOffer ? t("hideOffer") : t("addOffer")}
          </Toggle>
          {showOffer && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-foreground/5 rounded-lg border">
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

      {/* Trading Configuration Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("tradingConfig")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <CustomComboBoxMultiple
            name="programTypes"
            label={t("programTypes")}
            placeholder={t("programTypesPlaceholder")}
            options={programTypes}
            required
          />
          <CustomComboBoxMultiple
            name="typeOfInstruments"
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
        </div>
      </div>

      {/* Payment & Geographic Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("paymentGeo")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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

      {/* Account Configuration */}
      <AccountSizes />
      <DailyMaxLosses />
      {!isFutures && <MinimumTradingDays />}
      {!isFutures && <ScaleupPlans />}

      {/* Leverages Section */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("leverageConfig")}
        </h3>
        <Leverages />
      </div>

      {/* News Trading Rules */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("newsTradingRules")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="newsTradingAllowedRules"
            label={t("newsTradingAllowedRules")}
            required
          />
          <RichTextEditor
            name="newsTradingAllowedRulesArabic"
            label={t("newsTradingAllowedRulesArabic")}
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="newsTradingNotAllowedRules"
            label={t("newsTradingNotAllowedRules")}
            required
          />
          <RichTextEditor
            name="newsTradingNotAllowedRulesArabic"
            label={t("newsTradingNotAllowedRulesArabic")}
            required
          />
        </div>
      </div>

      {/* Copy Trading Rules */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("copyTradingRules")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="copyTradingAllowedRules"
            label={t("copyTradingAllowedRules")}
            required
          />
          <RichTextEditor
            name="copyTradingAllowedRulesArabic"
            label={t("copyTradingAllowedRulesArabic")}
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="copyTradingNotAllowedRules"
            label={t("copyTradingNotAllowedRules")}
            required
          />
          <RichTextEditor
            name="copyTradingNotAllowedRulesArabic"
            label={t("copyTradingNotAllowedRulesArabic")}
            required
          />
        </div>
      </div>

      {/* Experts Rules */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("expertsRules")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="expertsAllowedRules"
            label={t("expertsAllowedRules")}
            required
          />
          <RichTextEditor
            name="expertsAllowedRulesArabic"
            label={t("expertsAllowedRulesArabic")}
            required
          />
          <RichTextEditor
            name="expertsNotAllowedRules"
            label={t("expertsNotAllowedRules")}
            required
          />
          <RichTextEditor
            name="expertsNotAllowedRulesArabic"
            label={t("expertsNotAllowedRulesArabic")}
            required
          />
        </div>
      </div>

      {/* Additional Policies & Rules */}
      <div className="space-y-4 grid grid-cols-1 gap-4">
        <h3 className="text-sm font-semibold border-b pb-2">
          {t("policiesRules")}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="overnightAndWeekendsHolding"
            label={t("overnightAndWeekendsHolding")}
            required
          />
          <RichTextEditor
            name="overnightAndWeekendsHoldingArabic"
            label={t("overnightAndWeekendsHoldingArabic")}
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="payoutPolicy"
            label={t("payoutPolicy")}
            required
          />
          <RichTextEditor
            name="payoutPolicyArabic"
            label={t("payoutPolicyArabic")}
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="consistencyRules"
            label={t("consistencyRules")}
            required
          />
          <RichTextEditor
            name="consistencyRulesArabic"
            label={t("consistencyRulesArabic")}
            required
          />
        </div>
        {!isFutures && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RichTextEditor
              name="riskManagement"
              label={t("riskManagement")}
              required
            />
            <RichTextEditor
              name="riskManagementArabic"
              label={t("riskManagementArabic")}
              required
            />
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor name="vpnVps" label={t("vpnVps")} required />
          <RichTextEditor
            name="vpnVpsArabic"
            label={t("vpnVpsArabic")}
            required
          />
        </div>
        {!isFutures && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <RichTextEditor
              name="profitShare"
              label={t("profitShare")}
              required
            />
            <RichTextEditor
              name="profitShareArabic"
              label={t("profitShareArabic")}
              required
            />
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <RichTextEditor
            name="inactivityRules"
            label={t("inactivityRules")}
            required
          />
          <RichTextEditor
            name="inactivityRulesArabic"
            label={t("inactivityRulesArabic")}
            required
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RichTextEditor
          name="prohibitedStrategies"
          label={t("prohibitedStrategies")}
          required
        />
        <RichTextEditor
          name="prohibitedStrategiesArabic"
          label={t("prohibitedStrategiesArabic")}
          required
        />
      </div>
    </>
  );
}

"use client";

import CustomInput from "@/components/Forms/CustomInput";
import CustomSelect from "@/components/Forms/CustomSelect";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { useCreateChallengeMutation } from "@/redux/api/challenge";
import { useGetFirmsQuery } from "@/redux/api/spreadApi";
import { useState } from "react";
import { toast } from "sonner";

type TCreateChallengeModalProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  firmOptions: { label: string; value: string }[];
  firmsLoading: boolean;
};

export default function CreateChallengeModal({
  open,
  setOpen,
  firmOptions,
  firmsLoading,
}: TCreateChallengeModalProps) {
  const t = useTranslations("CHALLENGEMANAGEMENT");
  const { data: getAllFirms } = useGetFirmsQuery();
  const [createChallenge, { isLoading }] = useCreateChallengeMutation();

  const methods = useForm({
    defaultValues: {
      firmId: "",
      title: "",
      resetType: "",
      accountSize: "",
      steps: "",
      profitTarget: [] as number[],
      dailyLoss: "",
      maxLoss: "",
      maxLostType: "",
      profitSplit: "",
      payoutFrequency: "",
      price: "",
      minTradingDays: "",
      timeLimit: "",
      maxLeverage: "",

      newsTrading: true,
      copyTrading: false,
      EAs: true,
      weekend: false,
      overnightHolding: true,
      stopLossRequired: true,
      refundableFee: false,
    },
  });

  const { handleSubmit, watch, setValue, getValues } = methods;
  const [profitInput, setProfitInput] = useState<number | "">("");

  const handleProfitKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && profitInput !== "") {
      const currentTargets = getValues("profitTarget") || [];
      setValue("profitTarget", [...currentTargets, Number(profitInput)]);
      setProfitInput("");
      e.preventDefault();
    }
  };

  const onSubmit = async (data: any) => {
    const payload = {
      ...data,
      accountSize: Number(data.accountSize),
      dailyLoss: Number(data.dailyLoss),
      maxLoss: Number(data.maxLoss),
      minTradingDays: Number(data.minTradingDays),
      price: Number(data.price),
      profitSplit: Number(data.profitSplit),
      timeLimit: Number(data.timeLimit),
    };

    try {
      await createChallenge(payload).unwrap();
      toast.success(t("challengeCreated"));
      setOpen(false);
    } catch (error: any) {
      toast.error(error?.data?.message || t("challengeCreateFailed"));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("createChallenge")}</DialogTitle>
        </DialogHeader>

        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4"
          >
            {/* Firm Select */}
            <Controller
              name="firmId"
              control={methods.control}
              render={({ field }) => (
                <CustomSelect
                  {...field}
                  label={t("firm")}
                  options={
                    getAllFirms?.data?.map((firm: any) => ({
                      label: firm.title,
                      value: firm.id,
                    })) || []
                  }
                  placeholder={
                    firmsLoading ? t("loadingFirms") : t("selectFirm")
                  }
                  required
                />
              )}
            />

            <CustomInput
              label={t("title")}
              type="text"
              name="title"
              placeholder={t("titlePlaceholder")}
            />
            <div className="col-span-full">
              <CustomInput
                label={t("affiliateLink")}
                type="text"
                name="affiliateLink"
                placeholder={t("affiliateLinkPlaceholder")}
              />
            </div>

            {/* Profit Target */}
            <div className="col-span-full">
              <label className="block text-sm font-medium mb-1">
                {t("profitTarget")}
              </label>

              <div className="flex gap-2">
                <input
                  type="number"
                  value={profitInput}
                  onChange={(e) =>
                    setProfitInput(
                      e.target.value === "" ? "" : Number(e.target.value)
                    )
                  }
                  onKeyDown={handleProfitKeyDown}
                  placeholder={t("profitTargetPlaceholder")}
                  className="w-full border rounded-3xl border-chart-1 px-3 py-2"
                />

                <button
                  type="button"
                  onClick={() => {
                    if (profitInput !== "" && !isNaN(profitInput)) {
                      setValue("profitTarget", [
                        ...getValues("profitTarget"),
                        profitInput,
                      ]);
                      setProfitInput("");
                    }
                  }}
                  className="bg-primary1 text-foreground px-4 rounded-3xl"
                >
                  {t("add")}
                </button>
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {watch("profitTarget")?.map((pt: number, idx: number) => (
                  <span
                    key={idx}
                    className="bg-primary1 text-foreground px-2 py-1 rounded flex items-center gap-1"
                  >
                    {pt}%
                    <button
                      type="button"
                      onClick={() =>
                        setValue(
                          "profitTarget",
                          getValues("profitTarget").filter(
                            (_: any, i: number) => i !== idx
                          )
                        )
                      }
                      className="text-red-500 font-bold ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Other Inputs */}
            <CustomSelect
              label={t("resetType")}
              name="resetType"
              options={[
                { label: t("daily"), value: "Daily" },
                { label: t("weekly"), value: "Weekly" },
                { label: t("monthly"), value: "Monthly" },
              ]}
            />

            <CustomInput
              label={t("accountSize")}
              name="accountSize"
              type="number"
              placeholder={t("accountSizePlaceholder")}
            />

            <CustomSelect
              label={t("steps")}
              name="steps"
              options={[
                { label: "STEP1", value: "STEP1" },
                { label: "STEP2", value: "STEP2" },
                { label: "STEP3", value: "STEP3" },
                { label: "STEP4", value: "STEP4" },
                { label: "INSTANT", value: "INSTANT" },
              ]}
            />

            <CustomInput
              label={t("dailyLoss")}
              name="dailyLoss"
              type="number"
              placeholder={t("dailyLossPlaceholder")}
            />

            <CustomInput
              label={t("maxLoss")}
              name="maxLoss"
              type="number"
              placeholder={t("maxLossPlaceholder")}
            />

            <CustomSelect
              label={t("maxLossType")}
              name="maxLostType"
              options={[
                { label: "STATIC", value: "STATIC" },
                { label: "DYNAMIC", value: "DYNAMIC" },
              ]}
            />

            <CustomInput
              label={t("profitSplit")}
              name="profitSplit"
              type="number"
              placeholder={t("profitSplitPlaceholder")}
            />

            <CustomSelect
              label={t("payoutFrequency")}
              name="payoutFrequency"
              options={[
                { label: t("ON_DEMAND"), value: "ON_DEMAND" },
                { label: t("DAYS_7"), value: "DAYS_7" },
                { label: t("DAYS_14"), value: "DAYS_14" },
                { label: t("DAYS_21"), value: "DAYS_21" },
                { label: t("DAYS_30"), value: "DAYS_30" },
                { label: t("BI_WEEKLY"), value: "BI_WEEKLY" },
                { label: t("IMMEDIATE"), value: "IMMEDIATE" },
                {
                  label: t("ON_DEMAND_THEN_EVERY_7_DAYS"),
                  value: "ON_DEMAND_THEN_EVERY_7_DAYS",
                },
              ]}
            />

            <CustomInput
              label={t("price")}
              name="price"
              type="number"
              placeholder={t("pricePlaceholder")}
            />

            <CustomInput
              label={t("minTradingDays")}
              name="minTradingDays"
              type="number"
              placeholder={t("minTradingDaysPlaceholder")}
            />

            <CustomInput
              label={t("timeLimit")}
              name="timeLimit"
              type="number"
              placeholder={t("timeLimitPlaceholder")}
            />

            <CustomInput
              label={t("maxLeverage")}
              name="maxLeverage"
              type="text"
              placeholder={t("maxLeveragePlaceholder")}
            />

            <div className="flex justify-end col-span-full mt-4">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? t("creating") : t("create")}
              </Button>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider, Controller } from "react-hook-form";
import CustomSelect from "@/components/Forms/CustomSelect";
import CustomInput from "@/components/Forms/CustomInput";
import { useTranslations } from "next-intl";
import { useGetFirmsQuery } from "@/redux/api/spreadApi";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  useGetSingleChallengeQuery,
  useUpdateChallengeMutation,
} from "@/redux/api/challenge";
import { useSearchParams } from "next/navigation";

type TCreateChallengeModalProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  challenge: any;
};

export default function EditChallengeModal({
  open,
  setOpen,
  challenge,
}: TCreateChallengeModalProps) {
  const params = useSearchParams();

  const t = useTranslations("CHALLENGEMANAGEMENT");
  const { data: getAllFirms } = useGetFirmsQuery();

  const singleData = challenge;

  const [updateChallenge, { isLoading }] = useUpdateChallengeMutation();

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
      affiliateLink: "",
    },
  });

  const { handleSubmit, watch, setValue, getValues, reset } = methods;

  const [profitInput, setProfitInput] = useState<number | "">("");

  // Load existing challenge data
  useEffect(() => {
    if (singleData) {
      const { firm, createdAt, updatedAt, ...rest } = singleData;

      reset({
        ...rest,
        firmId: firm?.id,
        accountSize: rest.accountSize?.toString(),
        dailyLoss: rest.dailyLoss?.toString(),
        maxLoss: rest.maxLoss?.toString(),
        minTradingDays: rest.minTradingDays?.toString(),
        price: rest.price?.toString(),
        profitSplit: rest.profitSplit?.toString(),
        timeLimit: rest.timeLimit?.toString(),
        affiliateLink: rest.affiliateLink,
      });
    }
  }, [singleData, reset]);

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
      profitTarget: data.profitTarget,
      firmId: data.firmId,
      affiliateLink: data.affiliateLink,
    };

    try {
      await updateChallenge({ id: challenge.id, data: payload }).unwrap();
      toast.success(t("challengeUpdated"));
      setOpen(false);
    } catch (error: any) {
      toast.error(error?.data?.message || t("challengeUpdateFailed"));
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t("editChallenge")}</DialogTitle>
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
                  required
                  placeholder={t("selectFirm")}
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
            />

            <CustomSelect
              label={t("steps")}
              name="steps"
              options={[
                { label: "STEP1", value: "STEP1" },
                { label: "STEP2", value: "STEP2" },
                { label: "STEP3", value: "STEP3" },
                { label: "STEP4", value: "STEP4" },
              ]}
            />

            <CustomInput
              label={t("dailyLoss")}
              name="dailyLoss"
              type="number"
            />

            <CustomInput label={t("maxLoss")} name="maxLoss" type="number" />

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

            <CustomInput label={t("price")} name="price" type="number" />

            <CustomInput
              label={t("minTradingDays")}
              name="minTradingDays"
              type="number"
            />

            <CustomInput
              label={t("timeLimit")}
              name="timeLimit"
              type="number"
            />

            <CustomInput
              label={t("maxLeverage")}
              name="maxLeverage"
              type="text"
            />

            <div className="flex justify-end col-span-full mt-4">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? t("updating") : t("update")}
              </Button>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}

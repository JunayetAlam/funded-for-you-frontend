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
  const t = useTranslations("Challenges");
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
      maxLostType: data.maxLostType,
      minTradingDays: Number(data.minTradingDays),
      price: Number(data.price),
      profitSplit: Number(data.profitSplit),
      profitTarget: data.profitTarget,
      refundableFee: data.refundableFee,
      timeLimit: Number(data.timeLimit),
    };

    try {
      await createChallenge(payload).unwrap();
      toast.success("Challenge created successfully!");
      setOpen(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to create challenge");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Challenge</DialogTitle>
        </DialogHeader>

        <FormProvider {...methods}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4"
          >
            {/* Firm Select with Search */}
            <Controller
              name="firmId"
              control={methods.control}
              render={({ field }) => (
                <CustomSelect
                  {...field}
                  label="Firm"
                  options={
                    getAllFirms?.data?.map((firm: any) => ({
                      label: firm.title,
                      value: firm.id,
                    })) || []
                  }
                  placeholder={
                    firmsLoading ? "Loading firms..." : "Select firm"
                  }
                  required
                />
              )}
            />

            <CustomInput
              label="Title"
              type="text"
              name="title"
              placeholder="Pro Trader Challenge"
            />

            {/* Profit Target Single Input */}
            <div className="col-span-full">
              <label className="block text-sm font-medium mb-1">
                Profit Target (%)
              </label>

              {/* Input + Add Button */}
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
                  placeholder="Type a number"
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
                  Add
                </button>
              </div>

              {/* Display Tags */}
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

            {/* Rest of the inputs */}
            <CustomSelect
              label="Reset Type"
              name="resetType"
              options={[
                { label: "Daily", value: "Daily" },
                { label: "Weekly", value: "Weekly" },
                { label: "Monthly", value: "Monthly" },
              ]}
            />

            <CustomInput
              label="Account Size"
              name="accountSize"
              type="number"
              placeholder="10000"
            />

            <CustomSelect
              label="Steps"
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
              label="Daily Loss"
              name="dailyLoss"
              type="number"
              placeholder="500"
            />

            <CustomInput
              label="Max Loss"
              name="maxLoss"
              type="number"
              placeholder="1000"
            />

            <CustomSelect
              label="Max Loss Type"
              name="maxLostType"
              options={[
                { label: "STATIC", value: "STATIC" },
                { label: "DYNAMIC", value: "DYNAMIC" },
              ]}
            />

            <CustomInput
              label="Profit Split (%)"
              name="profitSplit"
              type="number"
              placeholder="70"
            />

            <CustomSelect
              label="Payout Frequency"
              name="payoutFrequency"
              options={[
                { label: "On Demand", value: "ON_DEMAND" },
                { label: "Every 7 Days", value: "DAYS_7" },
                { label: "Every 7 Days", value: "DAYS_7" },
                { label: "Every 21 Days", value: "DAYS_21" },
                { label: "Immediate", value: "IMMEDIATE" },
                {
                  label: "On Demand Then Every 7 Days",
                  value: "ON_DEMAND_THEN_EVERY_7_DAYS",
                },
              ]}
            />

            <CustomInput
              label="Price"
              name="price"
              type="number"
              placeholder="199.99"
            />

            <CustomInput
              label="Min Trading Days"
              name="minTradingDays"
              type="number"
              placeholder="5"
            />

            <CustomInput
              label="Time Limit (Days)"
              name="timeLimit"
              type="number"
              placeholder="30"
            />

            <CustomInput
              label="Max Leverage"
              type="text"
              name="maxLeverage"
              placeholder="1:100"
            />

            <div className="flex justify-end col-span-full mt-4">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Creating..." : "Create"}
              </Button>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}

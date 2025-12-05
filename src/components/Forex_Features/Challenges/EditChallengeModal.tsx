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
};

export default function EditChallengeModal({
  open,
  setOpen,
}: TCreateChallengeModalProps) {
  const params = useSearchParams();
  const id = params.get("id");

  const t = useTranslations("Challenges");
  const { data: getAllFirms } = useGetFirmsQuery();
  const { data: getSingleData } = useGetSingleChallengeQuery(id as string);

  const singleData = getSingleData?.data;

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
    };

    try {
      await updateChallenge({ id, data: payload }).unwrap();
      toast.success("Challenge updated successfully!");
      setOpen(false);
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to update challenge");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Challenge</DialogTitle>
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
                  label="Firm"
                  options={
                    getAllFirms?.data?.map((firm: any) => ({
                      label: firm.title,
                      value: firm.id,
                    })) || []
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

            {/* Profit Target */}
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
            />

            <CustomSelect
              label="Steps"
              name="steps"
              options={[
                { label: "STEP1", value: "STEP1" },
                { label: "STEP2", value: "STEP2" },
                { label: "STEP3", value: "STEP3" },
                { label: "STEP4", value: "STEP4" },
              ]}
            />

            <CustomInput label="Daily Loss" name="dailyLoss" type="number" />

            <CustomInput label="Max Loss" name="maxLoss" type="number" />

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
            />

            <CustomSelect
              label="Payout Frequency"
              name="payoutFrequency"
              options={[
                { label: "Every 7 Days", value: "DAYS_7" },
                { label: "Every 14 Days", value: "DAYS_14" },
                { label: "Every 30 Days", value: "DAYS_30" },
              ]}
            />

            <CustomInput label="Price" name="price" type="number" />

            <CustomInput
              label="Min Trading Days"
              name="minTradingDays"
              type="number"
            />

            <CustomInput
              label="Time Limit (Days)"
              name="timeLimit"
              type="number"
            />

            <CustomInput label="Max Leverage" name="maxLeverage" type="text" />

            <div className="flex justify-end col-span-full mt-4">
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Updating..." : "Update"}
              </Button>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}

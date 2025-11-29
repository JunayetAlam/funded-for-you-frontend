"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useForm, FormProvider } from "react-hook-form";
import CustomSelect from "@/components/Forms/CustomSelect";
import CustomInput from "@/components/Forms/CustomInput";
import { useTranslations } from "next-intl";
import { useCraeteChallengeMutation } from "@/redux/api/challenge";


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

  const [createChallenge, { isLoading }] = useCraeteChallengeMutation();
  const methods = useForm({
    defaultValues: {
      firmId: "",
      title: "",
      resetType: "",
      accountSize: "",
      steps: "",
      profitTarget1: "",
      profitTarget2: "",
      dailyLoss: "",
      maxLoss: "",
      maxLossType: "",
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

  const { handleSubmit, watch } = methods;

  const onSubmit = async (data: any) => {
    try {
      const payload = {
        ...data,
        profitTarget: [Number(data.profitTarget1), Number(data.profitTarget2)],
      };
      delete payload.profitTarget1;
      delete payload.profitTarget2;

      await createChallenge(payload).unwrap();
      setOpen(false);
    } catch (err: any) {
      console.error("Failed to create challenge:", err);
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
            <CustomSelect
              name="firmId"
              label="Firm"
              options={firmOptions}
              placeholder={firmsLoading ? "Loading firms..." : "Select firm"}
              required
            />

            <CustomInput
              label="Title"
              type="text"
              name="title"
              placeholder="Pro Trader Challenge"
            />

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
              ]}
            />

            <CustomInput
              label="Profit Target Step 1 (%)"
              name="profitTarget1"
              type="number"
              placeholder="5"
            />

            <CustomInput
              label="Profit Target Step 2 (%)"
              name="profitTarget2"
              type="number"
              placeholder="10"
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
              name="maxLossType"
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
                { label: "Every 7 Days", value: "DAYS_7" },
                { label: "Every 14 Days", value: "DAYS_14" },
                { label: "Every 30 Days", value: "DAYS_30" },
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

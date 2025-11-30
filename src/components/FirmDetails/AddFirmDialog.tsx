"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FirmType_T, FirmTypeEnum } from "@/schema/firms.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { AddEditBrokerDialog } from "./AddBrokerDialog";
import { AddEditPaymentMethodDialog } from "./AddEditPaymentMethodDialog";
import { AddEditPayoutMethodDialog } from "./AddEditPayoutMethodDialog";
import { AddEditPlatformDialog } from "./AddEditPlatformDialog";

// --- Zod schema ---
const LeverageSchema = z.array(
  z.object({
    asset: z.string().min(1, "Asset is required"),
    instantLeverage: z.number().optional(),
    firstStepLeverage: z.number().optional(),
    secondStepLeverage: z.number().optional(),
    thirdStepLeverage: z.number().optional(),
  })
);

const stringArray = (fieldName: string) =>
  z.array(z.object({ id: z.uuid(), title: z.string().min(1) }));

const createFirmSchema = z.object({
  firmType: z.enum(FirmTypeEnum),
  title: z.string().min(1, "Title is required"),
  yearsInOperation: z.number().min(0, "Years in operation must be ≥ 0"),
  brokers: stringArray("Broker"),
  platforms: stringArray("Platform"),
  leverage: LeverageSchema.optional(),
  paymentMethods: stringArray("Payment method"),
  // Added payoutMethods to schema since there's a dedicated component,
  // otherwise, the setValue will fail or be meaningless for form submission.
  payoutMethods: stringArray("Payout method"),
});

type FormValues = z.infer<typeof createFirmSchema>;

export const AddFirmDialog = ({ firmType }: { firmType: FirmType_T }) => {
  const {
    control,
    handleSubmit,
    reset,
    register,
    formState,
    setValue,
    watch,
  } = // Added setValue
    useForm<FormValues>({
      resolver: zodResolver(createFirmSchema),
      defaultValues: {
        firmType: firmType,
        title: "",
        yearsInOperation: 0,
        brokers: [],
        platforms: [],
        leverage: [],
        paymentMethods: [],
        payoutMethods: [], // Added default for new field
      },
    });

  const onSubmit = (data: FormValues) => {
    toast("Firm created!", {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });
    reset();
  };

  // Type for the data expected from the dialogs (array of strings)

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Add new Firm</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Firm</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 p-2">
          {/* Title */}
          <div className="grid gap-1">
            <Label htmlFor="title">Title</Label>
            <Input {...register("title")} id="title" placeholder="Firm title" />
            {formState.errors.title && (
              <p className="text-red-600 text-sm">
                {formState.errors.title.message}
              </p>
            )}
          </div>

          {/* Years */}
          <div className="grid gap-1">
            <Label htmlFor="yearsInOperation">Years in Operation</Label>
            <Input
              {...register("yearsInOperation", { valueAsNumber: true })}
              id="yearsInOperation"
              type="number"
            />
            {formState.errors.yearsInOperation && (
              <p className="text-red-600 text-sm">
                {formState.errors.yearsInOperation.message}
              </p>
            )}
          </div>

          <div>
            <AddEditBrokerDialog
              onSelect={(newBrokers) => {
                const prev = watch("brokers") || [];
                setValue("brokers", [...prev, newBrokers], {
                  shouldValidate: true,
                });
              }}
            />

            {watch("brokers") && watch("brokers").length > 0 && (
              <ul className="mt-2 list-disc list-inside">
                {watch("brokers").map((broker, index) => (
                  <li key={index}>{broker.title}</li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <AddEditPlatformDialog
              onSelect={(newPlatforms) => {
                const prev = watch("platforms") || [];
                setValue("platforms", [...prev, newPlatforms], {
                  shouldValidate: true,
                });
              }}
            />

            {watch("platforms") && watch("platforms").length > 0 && (
              <ul className="mt-2 list-disc list-inside">
                {watch("platforms").map((platform, index) => (
                  <li key={index}>{platform.title}</li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <AddEditPaymentMethodDialog
              onSelect={(newMethods) => {
                const prev = watch("paymentMethods") || [];
                setValue("paymentMethods", [...prev, newMethods], {
                  shouldValidate: true,
                });
              }}
            />

            {watch("paymentMethods") && watch("paymentMethods").length > 0 && (
              <ul className="mt-2 list-disc list-inside">
                {watch("paymentMethods").map((method, index) => (
                  <li key={index}>{method.title}</li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <AddEditPayoutMethodDialog
              onSelect={(newPayouts) => {
                const prev = watch("payoutMethods") || [];
                setValue("payoutMethods", [...prev, newPayouts], {
                  shouldValidate: true,
                });
              }}
            />
            {watch("payoutMethods") && watch("payoutMethods").length > 0 && (
              <ul className="mt-2 list-disc list-inside">
                {watch("payoutMethods").map((payout, index) => (
                  <li key={index}>{payout.title}</li>
                ))}
              </ul>
            )}
          </div>

          <div></div>

          <DialogFooter className="grid grid-cols-2 mt-3">
            <DialogClose asChild>
              <Button className="w-full" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Save Firm</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

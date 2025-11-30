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
import { FirmTypeEnum } from "@/schema/firms.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { AddEditBrokerDialog } from "./AddBrokerDialog";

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
  z.array(z.string().min(1, `${fieldName} is required`));

const createFirmSchema = z.object({
  firmType: z.enum(FirmTypeEnum),
  title: z.string().min(1, "Title is required"),
  yearsInOperation: z.number().min(0, "Years in operation must be ≥ 0"),
  brokers: stringArray("Broker"),
  platforms: stringArray("Platform"),
  leverage: LeverageSchema.optional(),
});

type FormValues = z.infer<typeof createFirmSchema>;

export const AddFirmDialog = () => {
  const { control, handleSubmit, reset, register, formState } =
    useForm<FormValues>({
      resolver: zodResolver(createFirmSchema),
      defaultValues: {
        firmType: FirmTypeEnum.FOREX,
        title: "",
        yearsInOperation: 0,
        brokers: [""],
        platforms: [""],
        leverage: [],
      },
    });

  // Field arrays
  const brokersArray = useFieldArray({ control, name: "brokers" });
  const platformsArray = useFieldArray({ control, name: "platforms" });
  const leverageArray = useFieldArray({ control, name: "leverage" });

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

  return (
    <Dialog open={true}>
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

          {/* Brokers */}
          <AddEditBrokerDialog />

          {/* Platforms */}
          <div className="grid gap-1">
            <Label>Platforms</Label>
            {platformsArray.fields.map((field, index) => (
              <div key={field.id} className="flex gap-2 items-center">
                <Input
                  {...register(`platforms.${index}` as const)}
                  placeholder="Platform name"
                />
                <Button
                  type="button"
                  onClick={() => platformsArray.remove(index)}
                >
                  Remove
                </Button>
              </div>
            ))}
            {formState.errors.platforms?.map((err, index) => (
              <p key={index} className="text-red-600 text-sm">
                {err?.message}
              </p>
            ))}
            <Button type="button" onClick={() => platformsArray.append("")}>
              Add Platform
            </Button>
          </div>

          {/* Leverage */}
          <div className="grid gap-1">
            <Label>Leverage</Label>
            {leverageArray.fields.map((field, index) => (
              <div key={field.id} className="grid gap-1 border p-2 rounded">
                <Input
                  {...register(`leverage.${index}.asset` as const)}
                  placeholder="Asset"
                />
                {formState.errors.leverage?.[index]?.asset && (
                  <p className="text-red-600 text-sm">
                    {formState.errors.leverage[index]?.asset?.message}
                  </p>
                )}
                <Input
                  {...register(`leverage.${index}.instantLeverage` as const, {
                    valueAsNumber: true,
                  })}
                  placeholder="Instant Leverage"
                  type="number"
                />
                <Button
                  type="button"
                  onClick={() => leverageArray.remove(index)}
                >
                  Remove
                </Button>
              </div>
            ))}
            <Button
              type="button"
              onClick={() => leverageArray.append({ asset: "" })}
            >
              Add Leverage
            </Button>
          </div>

          <DialogFooter className="flex gap-2 mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save Firm</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

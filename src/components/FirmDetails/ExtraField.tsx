import { Controller, useFormContext } from "react-hook-form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import useIsArabic from "@/hooks/useIsArabic";
import {
  AccountSize,
  DailyMaxLoss,
  MinimumTradingDaysType,
  ScaleupPlans as ScaleupPlansType,
} from "@/types/firm.types";
import { Button } from "../ui/button";
import { Minus, Plus } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import RichTextEditorWithoutFormControl from "../Forms/ReachTextEditorWithoutFormControl";

export function AccountSizes() {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const isArabic = useIsArabic();
  return (
    <Controller
      name="accountSizes"
      control={control}
      rules={{ required: "This field is required" }}
      render={({ field }) => {
        const accounts = field.value as AccountSize[];
        const handleChangeValue = (
          index: number,
          key: keyof AccountSize,
          newValue: string
        ) => {
          const newAccounts = [...accounts];
          newAccounts[index] = {
            ...newAccounts[index],
            [key]: newValue,
          };
          field.onChange(newAccounts);
        };
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center gap-2">
              <h2>Account Sizes</h2>
              <Button
                onClick={() =>
                  field.onChange([
                    ...accounts,
                    {
                      type: "",
                      min: "",
                      max: "",
                      id: (accounts.length + 1).toString(),
                    },
                  ])
                }
              >
                <Plus />
              </Button>
            </div>
            {accounts.map((account, index) => (
              <Card key={index}>
                <CardContent className="space-y-4 relative pt-3">
                  <div className="flex justify-end absolute -top-3 right-5">
                    <Button
                      variant={"destructive"}
                      size={"icon"}
                      onClick={() =>
                        field.onChange(accounts.filter((_, i) => i !== index))
                      }
                    >
                      <Minus />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center gap-2">
                      <Label>Type</Label>
                    </div>
                    <Input
                      type="text"
                      placeholder="Type"
                      value={account.type}
                      onChange={(e) =>
                        handleChangeValue(index, "type", e.target.value)
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>Min</Label>
                      <Input
                        type="number"
                        placeholder="ex: 1000"
                        value={account.min}
                        onChange={(e) =>
                          handleChangeValue(index, "min", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Max</Label>
                      <Input
                        type="number"
                        placeholder="ex: 1000"
                        value={account.max}
                        onChange={(e) =>
                          handleChangeValue(index, "max", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      }}
    />
  );
}

export function DailyMaxLosses() {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <Controller
      name="dailyMaxLoss"
      control={control}
      rules={{ required: "This field is required" }}
      render={({ field }) => {
        const dailyMaxLosses = field.value as DailyMaxLoss[];
        const handleChangeValue = (
          index: number,
          key: keyof DailyMaxLoss,
          newValue: string
        ) => {
          const newDailyMaxLosses = [...dailyMaxLosses];
          newDailyMaxLosses[index] = {
            ...newDailyMaxLosses[index],
            [key]: newValue,
          };
          field.onChange(newDailyMaxLosses);
        };
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center gap-2">
              <h2>Daily Max Losses</h2>
              <Button
                onClick={() =>
                  field.onChange([
                    ...dailyMaxLosses,
                    {
                      type: "",
                      dailyLoss: "",
                      maxLoss: "",
                      id: (dailyMaxLosses.length + 1).toString(),
                    },
                  ])
                }
              >
                <Plus />
              </Button>
            </div>
            {dailyMaxLosses.map((dailyMaxLoss, index) => (
              <Card key={index}>
                <CardContent className="space-y-4 relative pt-3">
                  <div className="flex justify-end absolute -top-3 right-5">
                    <Button
                      variant={"destructive"}
                      size={"icon"}
                      onClick={() =>
                        field.onChange(
                          dailyMaxLosses.filter((_, i) => i !== index)
                        )
                      }
                    >
                      <Minus />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center gap-2">
                      <Label>Type</Label>
                    </div>
                    <Input
                      type="text"
                      placeholder="Type"
                      value={dailyMaxLoss.type}
                      onChange={(e) =>
                        handleChangeValue(index, "type", e.target.value)
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>Daily Loss</Label>
                      <Input
                        type="number"
                        placeholder="ex: 1000"
                        value={dailyMaxLoss.dailyLoss}
                        onChange={(e) =>
                          handleChangeValue(index, "dailyLoss", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Max Loss</Label>
                      <Input
                        type="number"
                        placeholder="ex: 1000"
                        value={dailyMaxLoss.maxLoss}
                        onChange={(e) =>
                          handleChangeValue(index, "maxLoss", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      }}
    />
  );
}

export function MinimumTradingDays() {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <Controller
      name="minimumTradingDays"
      control={control}
      rules={{ required: "This field is required" }}
      render={({ field }) => {
        const minimumTradingDays = field.value as MinimumTradingDaysType[];
        const handleChangeValue = (
          index: number,
          key: keyof MinimumTradingDaysType,
          newValue: string
        ) => {
          const newMinimumTradingDays = [...minimumTradingDays];
          newMinimumTradingDays[index] = {
            ...newMinimumTradingDays[index],
            [key]: newValue,
          };
          field.onChange(newMinimumTradingDays);
        };
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center gap-2">
              <h2>Minimum Trading Days</h2>
              <Button
                onClick={() =>
                  field.onChange([
                    ...minimumTradingDays,
                    {
                      type: "",
                      days: "",
                      id: (minimumTradingDays.length + 1).toString(),
                    },
                  ])
                }
              >
                <Plus />
              </Button>
            </div>
            {minimumTradingDays.map((minimumTradingDay, index) => (
              <Card key={index}>
                <CardContent className="space-y-4 relative pt-3">
                  <div className="flex justify-end absolute -top-3 right-5">
                    <Button
                      variant={"destructive"}
                      size={"icon"}
                      onClick={() =>
                        field.onChange(
                          minimumTradingDays.filter((_, i) => i !== index)
                        )
                      }
                    >
                      <Minus />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center gap-2">
                      <Label>Type</Label>
                    </div>
                    <Input
                      type="text"
                      placeholder="Type"
                      value={minimumTradingDay.type}
                      onChange={(e) =>
                        handleChangeValue(index, "type", e.target.value)
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>Days</Label>
                      <Input
                        type="number"
                        placeholder="ex: 1000"
                        value={minimumTradingDay.days}
                        onChange={(e) =>
                          handleChangeValue(index, "days", e.target.value)
                        }
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      }}
    />
  );
}

export function ScaleupPlans() {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  return (
    <Controller
      name="scaleupPlans"
      control={control}
      rules={{ required: "This field is required" }}
      render={({ field }) => {
        const scaleupPlans = field.value as ScaleupPlansType[];
        const handleChangeValue = (
          index: number,
          key: keyof ScaleupPlansType,
          newValue: string
        ) => {
          const newScaleupPlans = [...scaleupPlans];
          newScaleupPlans[index] = {
            ...newScaleupPlans[index],
            [key]: newValue,
          };
          field.onChange(newScaleupPlans);
        };
        return (
          <div className="space-y-4">
            <div className="flex justify-between items-center gap-2">
              <h2>Scaleup Plans</h2>
              <Button
                onClick={() =>
                  field.onChange([
                    ...scaleupPlans,
                    {
                      type: "",
                      rules: "",
                      id: (scaleupPlans.length + 1).toString(),
                    },
                  ])
                }
              >
                <Plus />
              </Button>
            </div>
            {scaleupPlans.map((scaleupPlan, index) => (
              <Card key={index}>
                <CardContent className="space-y-4 relative pt-3">
                  <div className="flex justify-end absolute -top-3 right-5">
                    <Button
                      variant={"destructive"}
                      size={"icon"}
                      onClick={() =>
                        field.onChange(
                          scaleupPlans.filter((_, i) => i !== index)
                        )
                      }
                    >
                      <Minus />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center gap-2">
                      <Label>Type</Label>
                    </div>
                    <Input
                      type="text"
                      placeholder="Type"
                      value={scaleupPlan.type}
                      onChange={(e) =>
                        handleChangeValue(index, "type", e.target.value)
                      }
                    />
                  </div>
                  <div className="grid grid-cols-1">
                    <RichTextEditorWithoutFormControl
                      label="Rules"
                      value={scaleupPlan.rules}
                      onChange={(value) =>
                        handleChangeValue(index, "rules", value)
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );
      }}
    />
  );
}

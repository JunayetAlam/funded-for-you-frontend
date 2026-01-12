import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Leverage } from "@/types/firm.types";
import { Card, CardContent, CardHeader } from "../ui/card";
import { X, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, useFormContext } from "react-hook-form";
import useIsFutures from "@/hooks/useIsFutures";
import RichTextEditorWithoutFormControl from "../Forms/ReachTextEditorWithoutFormControl";

export default function Leverages() {
  const t = useTranslations("LevaragesManage");
  const tSidebar = useTranslations("FOSidebar");
  const isFutures = useIsFutures();
  const { control } = useFormContext();

  const assetOptions = [
    "FX",
    "Energy",
    "Stocks",
    "Crypto",
    "Indices",
    "Metals",
    "Other Commodities",
  ];

  const steps = ["INSTANT", "STEP1", "STEP2", "STEP3", "STEP4"];

  return (
    <Controller
      name="leverages"
      control={control}
      rules={{ required: "Leverages are required" }}
      render={({ field }) => {
        const leverages = field.value as Leverage[];

        const updateLeverage = (
          index: number,
          key: keyof Leverage,
          value: string
        ) => {
          const updated = [...leverages];
          updated[index] = { ...updated[index], [key]: value };
          field.onChange(updated);
        };

        const addLeverage = () => {
          field.onChange([
            ...leverages,
            {
              assets: "",
              step1Min: "",
              step1Limit: "",
              step2Min: "",
              step2Limit: "",
              step3Min: "",
              step3Limit: "",
              step4Min: "",
              step4Limit: "",
              instantMin: "",
              instantLimit: "",
              commission: "",
              commissionArabic: "",
              futureText: "",
              futureTextArabic: "",
            },
          ]);
        };

        const removeLeverage = (index: number) => {
          field.onChange(leverages.filter((_, i) => i !== index));
        };

        return (
          <div className="space-y-4">
            {/* Header */}
            <div className="flex justify-between items-center">
              <div>
                <h4 className="text-sm font-medium">{t("leverageRules")}</h4>
                <p className="text-xs text-muted-foreground">
                  {t("defineLeverageRules")}
                </p>
              </div>
              {!isFutures && (
                <Button type="button" size="sm" onClick={addLeverage}>
                  <Plus className="h-4 w-4 mr-1" />
                  {t("addLeverage")}
                </Button>
              )}
            </div>

            {/* Cards */}
            {leverages.map((leverage, index) => (
              <Card key={index}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">
                      {leverage.assets || t("assetNotSelected")}
                    </span>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      onClick={() => removeLeverage(index)}
                      className="text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {/* Asset + Commission */}
                  <div className="grid md:grid-cols-2 gap-4">
                    {!isFutures && (
                      <div className="space-y-2">
                        <Label>{t("assetType")}</Label>
                        <Select
                          value={leverage.assets}
                          onValueChange={(v) =>
                            updateLeverage(index, "assets", v)
                          }
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder={t("selectAssetType")} />
                          </SelectTrigger>
                          <SelectContent>
                            {assetOptions.map((opt) => (
                              <SelectItem key={opt} value={opt}>
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {isFutures && (
                      <div className="md:col-span-2 space-y-4">
                        <Label>{t("futureText")}</Label>
                        <div className="grid md:grid-cols-2 gap-4">
                          <RichTextEditorWithoutFormControl
                            value={leverage.futureText}
                            label="English"
                            onChange={(value) =>
                              updateLeverage(index, "futureText", value)
                            }
                          />
                          <RichTextEditorWithoutFormControl
                            value={leverage.futureTextArabic}
                            label="Arabic"
                            onChange={(value) =>
                              updateLeverage(index, "futureTextArabic", value)
                            }
                          />
                        </div>
                      </div>
                    )}

                    <div className="md:col-span-2 space-y-4">
                      <Label>{tSidebar("items.commissions")}</Label>
                      <div className="grid md:grid-cols-2 gap-4">
                        <RichTextEditorWithoutFormControl
                          value={leverage.commission}
                          label="English"
                          onChange={(value) =>
                            updateLeverage(index, "commission", value)
                          }
                        />
                        <RichTextEditorWithoutFormControl
                          value={leverage.commissionArabic}
                          label="Arabic"
                          onChange={(value) =>
                            updateLeverage(index, "commissionArabic", value)
                          }
                        />
                      </div>
                    </div>
                  </div>

                  {/* Steps */}
                  {!isFutures && (
                    <div className="space-y-4 border-t pt-4">
                      {steps.map((step) => {
                        const key = step.toLowerCase();
                        const minKey = `${key}Min` as keyof Leverage;
                        const limitKey = `${key}Limit` as keyof Leverage;

                        return (
                          <div
                            key={step}
                            className="bg-muted/40 rounded-lg p-4 space-y-2"
                          >
                            <Label className="text-sm font-medium">
                              {t(step)}
                            </Label>
                            <div className="grid md:grid-cols-2 gap-3">
                              <Input
                                type="number"
                                placeholder={t("minAmount")}
                                value={leverage[minKey]}
                                onChange={(e) =>
                                  updateLeverage(index, minKey, e.target.value)
                                }
                              />
                              <Input
                                type="number"
                                placeholder={t("limit")}
                                value={leverage[limitKey]}
                                onChange={(e) =>
                                  updateLeverage(
                                    index,
                                    limitKey,
                                    e.target.value
                                  )
                                }
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        );
      }}
    />
  );
}

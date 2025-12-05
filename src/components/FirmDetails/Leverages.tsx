import React, { useState } from "react";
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

type LeverageKeys =
  | "step1Limit"
  | "step2Limit"
  | "step3Limit"
  | "step4Limit"
  | "instantLimit"
  | "step1Min"
  | "step2Min"
  | "step3Min"
  | "step4Min"
  | "instantMin";

const steps = ["Step 1", "Step 2", "Step 3", "Step 4", "Instant"];

export default function Leverages({
  leverages,
  setLeverages,
}: {
  leverages: Leverage[];
  setLeverages: React.Dispatch<React.SetStateAction<Leverage[]>>;
}) {
  const t = useTranslations("LevaragesManage"); // Initialize i18n

  const assetOptions = [
    "FX",
    "Energy",
    "Stocks",
    "Crypto",
    "Indices",
    "Metals",
    "Other Commodities",
  ];

  const addLeverage = () => {
    setLeverages([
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
      },
    ]);
  };

  const deleteLeverage = (index: number) => {
    setLeverages((prev) => prev.filter((_, i) => i !== index));
  };

  const updateLeverage = (index: number, field: string, value: string) => {
    setLeverages((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  return (
    <div className="space-y-4">
      {/* Header with Add Button */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-medium">{t("leverageRules")}</h4>
          <p className="text-xs text-gray-500 mt-1">
            {t("defineLeverageRules")}
          </p>
        </div>
        <Button type="button" onClick={addLeverage} size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          {t("addLeverage")}
        </Button>
      </div>

      {/* Leverage Cards */}
      {leverages.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <p className="text-sm text-gray-500 mb-4">{t("noLeverageRules")}</p>
            <Button
              type="button"
              onClick={addLeverage}
              variant="outline"
              size="sm"
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              {t("addFirstLeverageRule")}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {leverages.map((leverage, index) => (
            <Card key={index}>
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium">
                      {leverage.assets || t("assetNotSelected")}
                    </span>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteLeverage(index)}
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Asset & Commission Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor={`asset-${index}`}>
                      {t("assetType")} <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={leverage.assets}
                      onValueChange={(value) =>
                        updateLeverage(index, "assets", value)
                      }
                    >
                      <SelectTrigger className="w-full" id={`asset-${index}`}>
                        <SelectValue placeholder={t("selectAssetType")} />
                      </SelectTrigger>
                      <SelectContent>
                        {assetOptions.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`commission-${index}`}>
                      {t("commission")}{" "}
                      <span className="text-xs text-gray-500">
                        ({t("optional")})
                      </span>
                    </Label>
                    <Input
                      id={`commission-${index}`}
                      type="text"
                      placeholder={t("commissionPlaceholder")}
                      value={leverage.commission}
                      onChange={(e) =>
                        updateLeverage(index, "commission", e.target.value)
                      }
                    />
                  </div>
                </div>

                {/* Program Steps */}
                <div className="space-y-4">
                  <div className="border-t pt-4">
                    <h5 className="text-xs font-semibold uppercase tracking-wide mb-4">
                      {t("programStepLimits")}
                    </h5>
                    <div className="grid gap-4">
                      {steps.map((step) => {
                        const stepKey = step.toLowerCase().replace(" ", "");
                        const minKey = `${stepKey}Min` as LeverageKeys;
                        const limitKey = `${stepKey}Limit` as LeverageKeys;

                        return (
                          <div
                            key={step}
                            className="bg-foreground/20 rounded-lg p-4 space-y-3"
                          >
                            <Label className="text-sm font-medium">
                              {t(step)}
                            </Label>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <div className="space-y-1.5">
                                <Label
                                  htmlFor={`${stepKey}-min-${index}`}
                                  className="text-xs"
                                >
                                  {t("minAmount")}
                                </Label>
                                <Input
                                  id={`${stepKey}-min-${index}`}
                                  type="number"
                                  placeholder="e.g., 1:10"
                                  value={leverage[minKey]}
                                  onChange={(e) =>
                                    updateLeverage(
                                      index,
                                      minKey,
                                      e.target.value
                                    )
                                  }
                                  className="h-9"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <Label
                                  htmlFor={`${stepKey}-limit-${index}`}
                                  className="text-xs"
                                >
                                  {t("limit")}
                                </Label>
                                <Input
                                  id={`${stepKey}-limit-${index}`}
                                  type="number"
                                  placeholder="e.g., 1:100"
                                  value={leverage[limitKey]}
                                  onChange={(e) =>
                                    updateLeverage(
                                      index,
                                      limitKey,
                                      e.target.value
                                    )
                                  }
                                  className="h-9"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

import { Controller, useFormContext } from "react-hook-form";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import useIsArabic from "@/hooks/useIsArabic";
import {
  AccountSize,
  DailyMaxLoss,
  DrawDownText,
  MinimumTradingDaysType,
  ScaleupPlans as ScaleupPlansType,
} from "@/types/firm.types";
const drawDowns = {
  balanceBased: "Balance Based",
  equityBased: "Equity Based",
  trailingEod: "Trailing EOD",
  trailingIntraday: "Trailing Intraday",
  smartDd: "Smart DD",
} as const;
type DrawDownKey = keyof typeof drawDowns;
import { Button } from "../ui/button";
import { Minus, Plus } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import RichTextEditorWithoutFormControl from "../Forms/ReachTextEditorWithoutFormControl";
import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { updateDate } from "@/utils/updateDate";

export function AccountSizes() {
  const t = useTranslations("FirmManagement");
  const tSidebar = useTranslations("FOSidebar");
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
              <h2>{tSidebar("items.accountSizes")}</h2>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("type")}</Label>
                      </div>
                      <Input
                        type="text"
                        dir="ltr"
                        placeholder={t("type")}
                        value={account.type}
                        onChange={(e) =>
                          handleChangeValue(index, "type", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("typeArabic")}</Label>
                      </div>
                      <Input
                        type="text"
                        dir="rtl"
                        placeholder={t("typeArabic")}
                        value={account.typeArabic}
                        onChange={(e) =>
                          handleChangeValue(index, "typeArabic", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>English Text</Label>
                      <Input
                        type="text"
                        dir="ltr"
                        placeholder={"English Text"}
                        value={account.englishText}
                        onChange={(e) =>
                          handleChangeValue(
                            index,
                            "englishText",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Arabic Text</Label>
                      <Input
                        type="text"
                        dir="rtl"
                        placeholder={"Arabic Text"}
                        value={account.arabicText}
                        onChange={(e) =>
                          handleChangeValue(index, "arabicText", e.target.value)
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
  const t = useTranslations("FirmManagement");
  const tSidebar = useTranslations("FOSidebar");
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
              <h2>{tSidebar("items.dailyMaximumLoss")}</h2>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("type")}</Label>
                      </div>
                      <Input
                        type="text"
                        dir="ltr"
                        placeholder={t("type")}
                        value={dailyMaxLoss.type}
                        onChange={(e) =>
                          handleChangeValue(index, "type", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("typeArabic")}</Label>
                      </div>
                      <Input
                        type="text"
                        dir="rtl"
                        placeholder={t("typeArabic")}
                        value={dailyMaxLoss.typeArabic}
                        onChange={(e) =>
                          handleChangeValue(index, "typeArabic", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>English Text</Label>
                      <Input
                        type="text"
                        dir="ltr"
                        placeholder={"English Text"}
                        value={dailyMaxLoss.englishText}
                        onChange={(e) =>
                          handleChangeValue(
                            index,
                            "englishText",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Arabic Text</Label>
                      <Input
                        type="text"
                        dir="rtl"
                        placeholder={"Arabic Text"}
                        value={dailyMaxLoss.arabicText}
                        onChange={(e) =>
                          handleChangeValue(index, "arabicText", e.target.value)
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
  const t = useTranslations("FirmManagement");
  const tSidebar = useTranslations("FOSidebar");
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
              <h2>{tSidebar("items.minimumTradingDays")}</h2>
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("type")}</Label>
                      </div>
                      <Input
                        type="text"
                        dir="ltr"
                        placeholder={t("type")}
                        value={minimumTradingDay.type}
                        onChange={(e) =>
                          handleChangeValue(index, "type", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("typeArabic")}</Label>
                      </div>
                      <Input
                        type="text"
                        dir="rtl"
                        placeholder={t("typeArabic")}
                        value={minimumTradingDay.typeArabic}
                        onChange={(e) =>
                          handleChangeValue(index, "typeArabic", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <Label>English Text</Label>
                      <Input
                        type="text"
                        dir="ltr"
                        placeholder={t("daysPlaceholder")}
                        value={minimumTradingDay.englishText}
                        onChange={(e) =>
                          handleChangeValue(
                            index,
                            "englishText",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Arabic Text</Label>
                      <Input
                        type="text"
                        dir="rtl"
                        placeholder={t("daysPlaceholder")}
                        value={minimumTradingDay.arabicText}
                        onChange={(e) =>
                          handleChangeValue(index, "arabicText", e.target.value)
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
  const t = useTranslations("FirmManagement");
  const tSidebar = useTranslations("FOSidebar");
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
        scaleupPlans;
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
              <h2>{tSidebar("items.scaleUpPlan")}</h2>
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

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("type")}</Label>
                      </div>
                      <Input
                        type="text"
                        placeholder={t("type")}
                        value={scaleupPlan.type}
                        onChange={(e) =>
                          handleChangeValue(index, "type", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center gap-2">
                        <Label>{t("typeArabic")}</Label>
                      </div>
                      <Input
                        type="text"
                        placeholder={t("typeArabic")}
                        value={scaleupPlan.typeArabic}
                        onChange={(e) =>
                          handleChangeValue(index, "typeArabic", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <RichTextEditorWithoutFormControl
                      label={t("rules")}
                      value={scaleupPlan.rules}
                      onChange={(value) =>
                        handleChangeValue(index, "rules", value)
                      }
                    />

                    <RichTextEditorWithoutFormControl
                      label={t("rulesArabic")}
                      value={scaleupPlan.rulesArabic}
                      onChange={(value) =>
                        handleChangeValue(index, "rulesArabic", value)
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

export function MonthAndYear() {
  const t = useTranslations("FirmManagement");
  const {
    control,
    formState: { errors },
  } = useFormContext();

  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 2000 + 1 },
    (_, i) => currentYear - i
  ).map((year) => ({
    value: year.toString(),
    label: year.toString(),
  }));
  const months = [
    { label: "January", value: "01" },
    { label: "February", value: "02" },
    { label: "March", value: "03" },
    { label: "April", value: "04" },
    { label: "May", value: "05" },
    { label: "June", value: "06" },
    { label: "July", value: "07" },
    { label: "August", value: "08" },
    { label: "September", value: "09" },
    { label: "October", value: "10" },
    { label: "November", value: "11" },
    { label: "December", value: "12" },
  ];
  return (
    <>
      <Controller
        name="dateEstablished"
        control={control}
        rules={{ required: "This field is required" }}
        render={({ field }) => {
          const dateEstablished = field.value as string | null;
          const year = dateEstablished?.split("-")[0] || "";
          return (
            <div className="space-y-4">
              <Label>{t("year")}</Label>
              <Select
                value={year}
                onValueChange={(value) =>
                  field.onChange(
                    updateDate({
                      date: dateEstablished || undefined,
                      year: value,
                    })
                  )
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t("selectYear")} />
                </SelectTrigger>
                <SelectContent>
                  {years.map((opt) => (
                    <SelectItem key={opt.label} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          );
        }}
      />
      <Controller
        name="dateEstablished"
        control={control}
        rules={{ required: "This field is required" }}
        render={({ field }) => {
          const dateEstablished = field.value as string | null;
          const year = dateEstablished?.split("-")[0] || "";
          return (
            <div className="space-y-4">
              <Label>{t("month")}</Label>
              <Select
                value={dateEstablished?.split("-")[1] || ""}
                onValueChange={(value) =>
                  field.onChange(
                    updateDate({
                      date: dateEstablished || undefined,
                      month: value,
                    })
                  )
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={t("selectMonth")} />
                </SelectTrigger>
                <SelectContent>
                  {months.map((opt) => (
                    <SelectItem key={opt.label} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          );
        }}
      />
    </>
  );
}

export function DrawDownTexts() {
  const t = useTranslations("FirmManagement");
  const tSidebar = useTranslations("FOSidebar");
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <Controller
      name="drawDownTexts"
      control={control}
      rules={{ required: "This field is required" }}
      render={({ field }) => {
        const drawDownTexts = field.value as DrawDownText[];
        const handleChangeValue = (
          index: number,
          key: keyof DrawDownText,
          newValue: string
        ) => {
          const newDrawDownTexts = [...drawDownTexts];
          newDrawDownTexts[index] = {
            ...newDrawDownTexts[index],
            [key]: newValue,
          };
          field.onChange(newDrawDownTexts);
        };
        return (
          <div className="space-y-4">
            <Label>{tSidebar("items.drawdownTexts")}</Label>
            <div className="space-y-4">
              {drawDownTexts.map((drawDownText, index) => (
                <Card key={index}>
                  <CardContent className="space-y-4 relative pt-3">
                    <div className="flex justify-between items-center gap-2">
                      <Label className="font-semibold">
                        {drawDowns[drawDownText.drawdown as DrawDownKey]}
                      </Label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <div className="space-y-2">
                        <Label>English Text</Label>
                        <Input
                          type="text"
                          placeholder="English Text"
                          value={drawDownText.englishText}
                          onChange={(e) =>
                            handleChangeValue(
                              index,
                              "englishText",
                              e.target.value
                            )
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Arabic Text</Label>
                        <Input
                          type="text"
                          placeholder="Arabic Text"
                          value={drawDownText.arabicText}
                          onChange={(e) =>
                            handleChangeValue(
                              index,
                              "arabicText",
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}

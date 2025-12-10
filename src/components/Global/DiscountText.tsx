"use client";
import useIsArabic from "@/hooks/useIsArabic";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import React from "react";

export default function DiscountText({
  percentage,
  className,
  mainClassName,
}: {
  percentage: number;
  className?: string;
  mainClassName?: string;
}) {
  const t = useTranslations("Features");
  const isArabic = useIsArabic();
  return (
    <div dir="ltr" className={cn("px-4 py-2", mainClassName)}>
      {percentage}{" "}
      <span className={cn(className)} dir={isArabic ? `rtl` : `ltr`}>
        % {t("offLabel")}
      </span>
    </div>
  );
}

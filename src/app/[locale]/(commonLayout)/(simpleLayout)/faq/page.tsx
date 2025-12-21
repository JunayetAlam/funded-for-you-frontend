import FAQ from "@/components/FAQ/FAQ";
import React from "react";

export default async function page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <FAQ locale={locale} />;
}

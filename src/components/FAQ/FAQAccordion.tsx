"use client";
import { Accordion } from "../ui/accordion";
import SingleQuestion from "./SingleQuestion";
import { FAQ } from "@/types";
import { useSearchParams } from "next/navigation";

export default function FAQAccordion({
  faqData,
  isArabic,
}: {
  faqData: FAQ[];
  isArabic: boolean;
}) {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "";
  console.log(slug);
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={slug}
      className="w-full space-y-3"
    >
      {faqData.map((item) => (
        <SingleQuestion isArabic={isArabic} key={item.id} faq={item} />
      ))}
    </Accordion>
  );
}

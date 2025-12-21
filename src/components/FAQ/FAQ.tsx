import { Pencil, Trash2 } from "lucide-react";
import SectionTitle from "../Global/SectionTitle";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";
import LinearBorder from "../Global/LinearBorder";
import { FAQ } from "@/types";
import { AddFaq, DeleteFaq, EditFaq } from "./FAQForms";
import { getTranslations } from "next-intl/server";
import { serverApi } from "@/lib/serverAxios";
import { visibleText } from "@/utils/visibleText";

export default async function FAQComponent({ locale }: { locale?: string }) {
  const isArabic = locale === "ar";
  const t = await getTranslations("FAQ");
  const { data } = await serverApi.get<{ data: FAQ[] }>(`/faqs`);
  const allFaqData = data?.data || [];

  return (
    <div className="space-y-12">
      <div>
        <div className="flex items-center w-full justify-center">
          <SectionTitle
            title={t("title")}
            subtitle={t("subtitle")}
            subtitleClass="max-w-xl"
          />
        </div>
      </div>
      <div className="flex items-center w-full justify-end max-w-3xl mx-auto">
        <AddFaq />
      </div>
      <LinearBorder
        className="rounded-xl w-full max-w-3xl mx-auto overflow-visible"
        className2="rounded-xl relative overflow-visible"
      >
        <div className="p-5 bg-background relative rounded-xl">
          <div className="absolute w-50 aspect-square bg-primary/40 blur-[80px] -left-10 -top-30"></div>

          <h2 className="text-2xl font-bold mb-6 relative">
            {t("commonQuestions")}
          </h2>

          {allFaqData.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No FAQs available
            </div>
          ) : (
            <Accordion type="single" collapsible className="w-full space-y-3">
              {allFaqData.map((item) => (
                <SingleQuestion isArabic={isArabic} key={item.id} faq={item} />
              ))}
            </Accordion>
          )}
        </div>
      </LinearBorder>
    </div>
  );
}

const SingleQuestion = ({ faq, isArabic }: { faq: FAQ; isArabic: boolean }) => {
  return (
    <AccordionItem value={faq.question} className="border rounded-lg px-4">
      <div className="flex items-center gap-2">
        <AccordionTrigger className="text-left flex-1 hover:no-underline">
          {visibleText(isArabic, faq.question, faq.questionArabic)}
        </AccordionTrigger>
        <div className="flex gap-2">
          <EditFaq faq={faq}>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Pencil className="h-4 w-4" />
            </Button>
          </EditFaq>
          <DeleteFaq faq={faq}>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </DeleteFaq>
        </div>
      </div>
      <AccordionContent>
        {visibleText(isArabic, faq.answer, faq.answerArabic)}
      </AccordionContent>
    </AccordionItem>
  );
};

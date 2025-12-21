"use client";

import CustomCombobox from "@/components/Forms/CustomCombobox";
import CustomForm from "@/components/Forms/CustomForm";
import CustomInput from "@/components/Forms/CustomInput";
import CustomYesNoToggle from "@/components/Forms/CustomYesNoToggle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useGetAllFirmsQuery } from "@/redux/api/firms.api";
import { Offer, useUpdateOfferMutation } from "@/redux/api/offerApi";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { toast } from "sonner";

interface EditOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  offer: Offer;
}

export default function EditOfferModal({
  open,
  onOpenChange,
  offer,
}: EditOfferModalProps) {
  const t = useTranslations("Offers");
  const [searchTerm, setSearchTerm] = useState("");
  const [updateOffer, { isLoading: isUpdating }] = useUpdateOfferMutation();
  const { data: firmsData, isLoading: isFirmsLoading } = useGetAllFirmsQuery([
    { name: "limit", value: 50 },
    { name: "search", value: searchTerm },
  ]);
  const handleSubmit = async (data: FieldValues) => {
    try {
      const payload = {
        firmId: data.firmId,
        code: data.code,
        offerPercentage: Number(data.offerPercentage),
        isExclusive: data.isExclusive === true || data.isExclusive === "true",
        showGift: data.showGift === true || data.showGift === "true",
        text: data.text,
        textArabic: data.textArabic,
      };
      console.log({ payload, data });

      const response = await updateOffer({
        id: offer.id,
        data: payload,
      }).unwrap();

      if (response.success) {
        toast.success(response.message || t("offerUpdated"));
        onOpenChange(false);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || t("offerUpdateFailed"));
    }
  };

  const firmOptions =
    firmsData?.firms?.map((firm: any) => ({
      label: firm.title || firm.name,
      value: firm.id,
    })) || [];

  const defaultValues = {
    firmId: offer.firmId,
    code: offer.code,
    offerPercentage: offer.offerPercentage.toString(),
    isExclusive: offer.isExclusive,
    text: offer.text,
    textArabic: offer.textArabic,
    showGift: offer.showGift,
  };
  console.log(offer);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{t("editOffer")}</DialogTitle>
          <DialogDescription>{t("editOfferDescription")}</DialogDescription>
        </DialogHeader>

        <CustomForm
          onSubmit={handleSubmit}
          defaultValues={defaultValues}
          className="space-y-4"
        >
          {/* Firm Selection */}
          <CustomCombobox
            name="firmId"
            label={t("selectFirm")}
            placeholder={isFirmsLoading ? t("loadingFirms") : t("chooseFirm")}
            searchPlaceholder="Search firms..."
            emptyMessage="No firms found."
            options={firmOptions}
            required
            disabled={isFirmsLoading}
            buttonClassName="h-11"
            onSearchChange={setSearchTerm}
            isSearching={isFirmsLoading}
          />

          {/* Offer Code */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CustomInput
              type="text"
              name="code"
              label={t("offerCode")}
              placeholder={t("offerCodePlaceholder")}
              required
              fieldClassName="h-11"
            />

            {/* Offer Percentage */}
            <CustomInput
              type="number"
              name="offerPercentage"
              label={t("discountPercentage")}
              placeholder={t("discountPlaceholder")}
              required
              fieldClassName="h-11"
            />
          </div>
          <CustomInput
            type="text"
            name="text"
            label={t("text")}
            placeholder={t("textPlaceholder")}
            required
            fieldClassName="h-11"
          />
          <CustomInput
            type="textArabic"
            name="textArabic"
            label={t("textArabic")}
            placeholder={t("textArabicPlaceholder")}
            required
            fieldClassName="h-11"
          />
          <CustomYesNoToggle
            name="showGift"
            label={t("showGift")}
            //   required
          />

          {/* Is Exclusive Toggle */}
          <CustomYesNoToggle
            name="isExclusive"
            label={t("offerType")}
            //   required
          />

          <DialogFooter className="mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isUpdating}
            >
              {t("cancel")}
            </Button>
            <Button type="submit" disabled={isUpdating}>
              {isUpdating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isUpdating ? t("updating") : t("update")}
            </Button>
          </DialogFooter>
        </CustomForm>
      </DialogContent>
    </Dialog>
  );
}

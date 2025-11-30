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
import { useUpdateOfferMutation } from "@/redux/api/offerApi";
import { Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { toast } from "sonner";

interface EditOfferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  offer: {
    id: string;
    firmId: string;
    code: string;
    offerPercentage: number;
    isExclusive: boolean;
    endDate: string;
  };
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
  console.log(firmsData);
  const handleSubmit = async (data: FieldValues) => {
    try {
      const payload = {
        firmId: data.firmId,
        code: data.code,
        offerPercentage: Number(data.offerPercentage),
        isExclusive: data.isExclusive === true || data.isExclusive === "true",
        endDate: new Date(data.endDate).toISOString(),
      };
      console.log({
        id: offer.id,
        data: payload,
      });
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
    endDate: offer.endDate
      ? new Date(offer.endDate).toISOString().split("T")[0]
      : "",
  };
  console.log(defaultValues);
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
          />{" "}
          <CustomInput
            type="text"
            name="code"
            label={t("offerCode")}
            placeholder={t("offerCodePlaceholder")}
            required
            fieldClassName="h-11"
          />
          <CustomInput
            type="number"
            name="offerPercentage"
            label={t("discountPercentage")}
            placeholder={t("discountPlaceholder")}
            required
            fieldClassName="h-11"
          />
          <CustomYesNoToggle
            name="isExclusive"
            label={t("offerType")}
            required
          />
          <CustomInput
            type="date"
            name="endDate"
            label={t("endDate")}
            placeholder={t("selectEndDate")}
            required
            fieldClassName="h-11"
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

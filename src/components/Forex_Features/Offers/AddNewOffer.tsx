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
import { useCreateOfferMutation } from "@/redux/api/offerApi";
import { useCurrentUser } from "@/redux/authSlice";
import { useAppSelector } from "@/redux/store";
import { Loader2, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { toast } from "sonner";

export default function AddNewOffer() {
  const user = useAppSelector(useCurrentUser);
  const role = user?.role;
  const t = useTranslations("Offers");
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [createOffer, { isLoading: isCreating }] = useCreateOfferMutation();

  // Fetch firms with search support
  const { data: firmsData, isLoading: isFirmsLoading } = useGetAllFirmsQuery([
    { name: "limit", value: 50 },
    { name: "searchTerm", value: searchTerm },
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

      const response = await createOffer(payload).unwrap();

      if (response.success) {
        toast.success(response.message || t("offerCreated"));
        setOpen(false);
      }
    } catch (error: any) {
      toast.error(error?.data?.message || t("offerCreateFailed"));
    }
  };

  // Transform firms data for select options
  const firmOptions =
    firmsData?.firms?.map((firm: any) => ({
      label: firm.title || firm.name,
      value: firm.id,
    })) || [];

  const defaultValues = {
    firmId: "",
    code: "",
    offerPercentage: "",
    isExclusive: false,
    showGift: false,
    text: "",
    textArabic: "",
  };

  if (role !== "SUPER_ADMIN") {
    return null;
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        {t("addOffer")}
        <Plus />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>{t("addNewOffer")}</DialogTitle>
            <DialogDescription>{t("createNewOffer")}</DialogDescription>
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
                onClick={() => setOpen(false)}
                disabled={isCreating}
              >
                {t("cancel")}
              </Button>
              <Button type="submit" disabled={isCreating}>
                {isCreating && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isCreating ? t("creating") : t("create")}
              </Button>
            </DialogFooter>
          </CustomForm>
        </DialogContent>
      </Dialog>
    </>
  );
}

"use client";

import { useState } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import CustomForm from "@/components/Forms/CustomForm";
import CustomSelect from "@/components/Forms/CustomSelect";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  useGetFirmsQuery,
  useGetPlatformsQuery,
  useCreateSpreadMutation,
  useCreateSymbolMutation,
} from "@/redux/api/spreadApi";
import { Plus } from "lucide-react";
import { countries } from "@/data";
import Image from "next/image";
export type TCountry = {
  country: string;
  code: string;
  flag?: string;
  currency: string;
};
export default function AddSymbolModal() {
  const [open, setOpen] = useState(false);

  const [selectedSymbol, setSelectedSymbol] = useState<TCountry[]>([]);

  const [createSymbol, { isLoading: creating }] = useCreateSymbolMutation();

  const handleSubmit = async () => {
    const payload = selectedSymbol?.map((item) => item.country);
    try {
      await createSymbol({ countries: payload }).unwrap();
      toast.success("Spread created");
      setSelectedSymbol([]);
      setOpen(false);
    } catch (err: any) {
      const msg = err?.data?.message ?? "Failed to create spread";
      toast.error(msg);
    }
  };

  const handleCountrySelect = (value: TCountry) => {
    if (selectedSymbol.includes(value)) {
      setSelectedSymbol(selectedSymbol.filter((item) => item !== value));
      return;
    }
    setSelectedSymbol([...selectedSymbol, value]);
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="default">
            <Plus />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-2xl md:max-w-3xl lg:max-w-5xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add Symbol</DialogTitle>
          </DialogHeader>

          <div className="flex flex-wrap gap-2">
            {countries?.map((item) => (
              <Button
                onClick={() => handleCountrySelect(item)}
                key={item.flag}
                variant={
                  selectedSymbol.includes(item) ? "defaultBH" : "outline2"
                }
              >
                {item.currency}{" "}
                {item.flag && (
                  <Image
                    src={item.flag}
                    alt="image"
                    width={50}
                    height={50}
                    className="w-6"
                  />
                )}
              </Button>
            ))}
          </div>

          <Button onClick={handleSubmit} disabled={creating}>
            {creating ? "Creating..." : "Create Symbol"}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

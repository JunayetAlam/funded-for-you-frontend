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
import { set } from "zod";

export default function AddSymbolModal() {
  const [open, setOpen] = useState(false);

  const [selectedSymbol, setSelectedSymbol] = useState<string[]>([]);

  const countriesName = countries.map((c) => c.country);
  const [createSymbol, { isLoading: creating }] = useCreateSymbolMutation();

  const handleSubmit = async () => {
    try {
      await createSymbol({ countries: selectedSymbol }).unwrap();
      toast.success("Spread created");
      setSelectedSymbol([]);
      setOpen(false);
    } catch (err: any) {
      const msg = err?.data?.message ?? "Failed to create spread";
      toast.error(msg);
    }
  };

  const handleCountrySelect = (value: string) => {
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
            {countriesName.map((item) => (
              <button
                onClick={() => handleCountrySelect(item)}
                key={item}
                className={`px-2 py-1 rounded-full text-sm ${
                  selectedSymbol.includes(item)
                    ? "bg-primary border-primary"
                    : "border border-primary bg-primary/10"
                }`}
              >
                {item}
              </button>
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

"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Pencil, X, Check, ChevronsUpDown } from "lucide-react";
import { countries } from "@/data";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useUpdateSymbolMutation } from "@/redux/api/spreadApi";

export type TCountry = {
  country: string;
  code: string;
  flag?: string;
  currency: string;
};

export type TSymbol = {
  id: string;
  countries: string[];
};

interface EditSymbolModalProps {
  symbol: TSymbol;
  children?: React.ReactNode;
}

export default function EditSymbolModal({
  symbol,
  children,
}: EditSymbolModalProps) {
  const [open, setOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState<TCountry[]>([]);
  const [searchValue, setSearchValue] = useState("");

  const [updateSymbol, { isLoading: updating }] = useUpdateSymbolMutation();

  // Initialize selected countries when dialog opens or symbol changes
  useEffect(() => {
    if (open && symbol?.countries) {
      const initialSelected = countries.filter((country) =>
        symbol.countries.includes(country.country)
      );
      setSelectedSymbol(initialSelected);
    }
  }, [open, symbol]);

  const handleSubmit = async () => {
    if (selectedSymbol.length === 0) {
      toast.error("Please select at least one country");
      return;
    }

    const payload = selectedSymbol.map((item) => item.country);

    // Check if there are any changes
    const hasChanges =
      JSON.stringify(payload.sort()) !==
      JSON.stringify([...symbol.countries].sort());

    if (!hasChanges) {
      toast.info("No changes detected");
      setOpen(false);
      return;
    }

    try {
      await updateSymbol({
        id: symbol.id,
        data: { countries: payload },
      }).unwrap();
      toast.success("Symbol updated successfully");
      setOpen(false);
      setSearchValue("");
    } catch (err: any) {
      const msg = err?.data?.message ?? "Failed to update symbol";
      toast.error(msg);
    }
  };

  const handleCountrySelect = (country: TCountry) => {
    const isSelected = selectedSymbol.some(
      (item) => item.code === country.code
    );

    if (isSelected) {
      setSelectedSymbol(
        selectedSymbol.filter((item) => item.code !== country.code)
      );
    } else {
      setSelectedSymbol([...selectedSymbol, country]);
    }
  };

  const removeCountry = (countryCode: string) => {
    setSelectedSymbol(
      selectedSymbol.filter((item) => item.code !== countryCode)
    );
  };

  const clearAll = () => {
    setSelectedSymbol([]);
  };

  const resetToOriginal = () => {
    const originalSelected = countries.filter((country) =>
      symbol.countries.includes(country.country)
    );
    setSelectedSymbol(originalSelected);
    toast.info("Reset to original selection");
  };

  const handleCancel = () => {
    setOpen(false);
    setSearchValue("");
    // Reset to original when canceling
    const originalSelected = countries.filter((country) =>
      symbol.countries.includes(country.country)
    );
    setSelectedSymbol(originalSelected);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" size="icon">
            <Pencil className="w-4 h-4" />
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Edit Symbol</DialogTitle>
        </DialogHeader>

        <div className="flex-1 space-y-4 overflow-hidden flex flex-col">
          {/* Selected Countries Display */}
          {selectedSymbol.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Selected ({selectedSymbol.length})
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetToOriginal}
                    className="h-7 text-xs"
                  >
                    Reset
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAll}
                    className="h-7 text-xs"
                  >
                    Clear all
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-2 border rounded-md bg-muted/30">
                {selectedSymbol.map((country) => (
                  <Badge
                    key={country.code}
                    variant="secondary"
                    className="pl-2 pr-1 py-1.5 gap-2"
                  >
                    <div className="flex items-center gap-2">
                      {country.flag && (
                        <Image
                          src={country.flag}
                          alt={country.country}
                          width={20}
                          height={20}
                          className="w-5 h-4 object-cover rounded-sm"
                        />
                      )}
                      <span className="text-sm font-medium">
                        {country.currency}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-5 w-5 p-0 hover:bg-destructive/20"
                      onClick={() => removeCountry(country.code)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Searchable Select */}
          <div className="space-y-2">
            <p className="text-sm font-medium">Search and select countries</p>
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={popoverOpen}
                  className="w-full justify-between"
                >
                  <span className="text-muted-foreground">
                    Search countries...
                  </span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-full p-0" align="start">
                <Command>
                  <CommandInput
                    placeholder="Search by country, currency, or code..."
                    value={searchValue}
                    onValueChange={setSearchValue}
                  />
                  <CommandList>
                    <CommandEmpty>No country found.</CommandEmpty>
                    <CommandGroup className="max-h-64 overflow-auto">
                      {countries.map((country) => {
                        const isSelected = selectedSymbol.some(
                          (item) => item.code === country.code
                        );
                        return (
                          <CommandItem
                            key={country.code}
                            value={`${country.country} ${country.currency} ${country.code}`}
                            onSelect={() => handleCountrySelect(country)}
                            className="flex items-center gap-3 px-3 py-2.5"
                          >
                            <div
                              className={cn(
                                "flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                                isSelected
                                  ? "bg-primary text-primary-foreground"
                                  : "opacity-50"
                              )}
                            >
                              {isSelected && <Check className="h-3 w-3" />}
                            </div>
                            {country.flag && (
                              <Image
                                src={country.flag}
                                alt={country.country}
                                width={24}
                                height={24}
                                className="w-6 h-4 object-cover rounded-sm"
                              />
                            )}
                            <div className="flex flex-col">
                              <span className="font-medium">
                                {country.country}
                              </span>
                              <span className="text-xs text-muted-foreground">
                                {country.currency} • {country.code}
                              </span>
                            </div>
                          </CommandItem>
                        );
                      })}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-2 pt-4 border-t">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="flex-1"
            disabled={updating}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={updating || selectedSymbol.length === 0}
            className="flex-1"
          >
            {updating
              ? "Updating..."
              : `Update Symbol (${selectedSymbol.length})`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

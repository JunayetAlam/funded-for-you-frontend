"use client";

import { useState } from "react";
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
import { useCreateSymbolMutation } from "@/redux/api/spreadApi";
import { Plus, X, Check, ChevronsUpDown } from "lucide-react";
import { countries } from "@/data";
import Image from "next/image";
import { cn } from "@/lib/utils";

export type TCountry = {
  country: string;
  code: string;
  flag?: string;
  currency: string;
};

export default function AddSymbolModal() {
  const [open, setOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState<TCountry[]>([]);
  const [searchValue, setSearchValue] = useState("");

  const [createSymbol, { isLoading: creating }] = useCreateSymbolMutation();

  const handleSubmit = async () => {
    if (selectedSymbol.length === 0) {
      toast.error("Please select at least one country");
      return;
    }

    const payload = selectedSymbol.map((item) => item.country);
    try {
      await createSymbol({ countries: payload }).unwrap();
      toast.success("Symbol created successfully");
      setSelectedSymbol([]);
      setOpen(false);
      setSearchValue("");
    } catch (err: any) {
      const msg = err?.data?.message ?? "Failed to create symbol";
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

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="default" size={"icon"}>
          <Plus className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Add Symbol</DialogTitle>
        </DialogHeader>

        <div className="flex-1 space-y-4 overflow-hidden flex flex-col">
          {/* Selected Countries Display */}
          {selectedSymbol.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">
                  Selected ({selectedSymbol.length})
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAll}
                  className="h-7 text-xs"
                >
                  Clear all
                </Button>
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
            onClick={() => {
              setOpen(false);
              setSelectedSymbol([]);
              setSearchValue("");
            }}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={creating || selectedSymbol.length === 0}
            className="flex-1"
          >
            {creating
              ? "Creating..."
              : `Create Symbol (${selectedSymbol.length})`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

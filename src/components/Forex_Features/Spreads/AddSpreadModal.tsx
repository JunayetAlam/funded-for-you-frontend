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
  useGetPlatformsQuery,
  useCreateSpreadMutation,
} from "@/redux/api/spreadApi";
import { Plus } from "lucide-react";
import CustomCombobox from "@/components/Forms/CustomCombobox";
import { useGetAllFirmsQuery } from "@/redux/api/firms.api";
import useIsFutures from "@/hooks/useIsFutures";

export interface IAddSpreadModalProps {}
export default function AddSpreadModal({}: IAddSpreadModalProps) {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchTerm2, setSearchTerm2] = useState("");
  const isFutures = useIsFutures();
  const { data: firmsData, isLoading: isFirmsLoading } = useGetAllFirmsQuery([
    { name: "limit", value: 10 },
    { name: "searchTerm", value: searchTerm },
    {
      name: "firmType",
      value: isFutures ? "FUTURES" : "FOREX",
    },
  ]);

  const { data: platformsData, isLoading: platformsLoading } =
    useGetPlatformsQuery([
      { name: "limit", value: 10 },
      { name: "searchTerm", value: searchTerm2 },
    ]);
  console.log(platformsData);
  const [createSpread, { isLoading: creating }] = useCreateSpreadMutation();

  const firmOptions = (firmsData?.firms || []).map((f: any) => ({
    label: f.name ?? f.title ?? f.companyName ?? f.id,
    value: f.id,
  }));

  const platformOptions = (platformsData?.data?.platforms || []).map(
    (p: any) => ({
      label: p.name ?? p.title ?? p.id,
      value: p.id,
    })
  );

  const typeOptions = [
    { label: "Popular", value: "POPULAR" },
    { label: "Forex", value: "FOREX" },
    { label: "Crypto", value: "CRYPTO" },
    { label: "Indices", value: "INDICES" },
    { label: "Metals", value: "METALS" },
  ];

  const handleSubmit = async (data: any, _methods?: any) => {
    try {
      await createSpread(data).unwrap();
      toast.success("Spread created");
      setOpen(false);
    } catch (err: any) {
      const msg = err?.data?.message ?? "Failed to create spread";
      toast.error(msg);
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="default">
            <Plus />
          </Button>
        </DialogTrigger>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add Spread</DialogTitle>
          </DialogHeader>

          <CustomForm
            onSubmit={handleSubmit}
            defaultValues={{ firmId: "", platformId: "", type: "POPULAR" }}
          >
            <div className="space-y-4">
              <CustomCombobox
                name="firmId"
                label="Select Firm"
                placeholder={
                  isFirmsLoading ? "Loading firms..." : "Choose firm"
                }
                searchPlaceholder="Search firms..."
                emptyMessage="No firms found."
                options={firmOptions}
                required
                disabled={isFirmsLoading}
                buttonClassName="h-11"
                onSearchChange={setSearchTerm}
                isSearching={isFirmsLoading}
              />

              <CustomCombobox
                name="platformId"
                label="Platform"
                placeholder={
                  platformsLoading ? "Loading platforms..." : "Select platform"
                }
                searchPlaceholder="Search platforms..."
                emptyMessage="No platforms found."
                options={platformOptions}
                required
                buttonClassName="h-11"
                onSearchChange={setSearchTerm2}
                isSearching={platformsLoading}
              />

              <CustomSelect
                name="type"
                label="Type"
                options={typeOptions}
                placeholder="Select type"
                required
              />

              <DialogFooter>
                <Button type="submit" disabled={creating}>
                  {creating ? "Creating..." : "Create"}
                </Button>
              </DialogFooter>
            </div>
          </CustomForm>
        </DialogContent>
      </Dialog>
    </div>
  );
}

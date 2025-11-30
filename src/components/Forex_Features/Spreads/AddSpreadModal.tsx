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
} from "@/redux/api/spreadApi";
import { Plus } from "lucide-react";

export interface IAddSpreadModalProps {}
export default function AddSpreadModal({}: IAddSpreadModalProps) {
  const [open, setOpen] = useState(false);

  const { data: firmsData, isLoading: firmsLoading } = useGetFirmsQuery();
  const { data: platformsData, isLoading: platformsLoading } =
    useGetPlatformsQuery([]);
  const [createSpread, { isLoading: creating }] = useCreateSpreadMutation();

  const firms = firmsData?.data;
  const platforms = platformsData?.data?.platforms;

  const firmOptions = (firms || []).map((f: any) => ({
    label: f.name ?? f.title ?? f.companyName ?? f.id,
    value: f.id,
  }));

  const platformOptions = (platforms || []).map((p: any) => ({
    label: p.name ?? p.title ?? p.id,
    value: p.id,
  }));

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
              <CustomSelect
                name="firmId"
                label="Firm"
                options={firmOptions}
                placeholder={firmsLoading ? "Loading firms..." : "Select firm"}
                required
              />

              <CustomSelect
                name="platformId"
                label="Platform"
                options={platformOptions}
                placeholder={
                  platformsLoading ? "Loading platforms..." : "Select platform"
                }
                required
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

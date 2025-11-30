"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useQueryBuilder } from "@/hooks/usePagination";
import {
  useCreateBrokerMutation,
  useGetBrokersQuery,
} from "@/redux/api/brokerApi";
import { Broker } from "@/types/firm.types";
import { handleRTKMutation } from "@/utils/handleRTKMutation";
import Image from "next/image";
import { useRef } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDebounce } from "use-debounce";
import CustomSearch from "../search-input/CustomSearch";
import { Card } from "../ui/card";
import DropzoneUploader from "../ui/file-dropzone";

// --- Zod schema for broker ---
const brokerSchema = z.object({
  id: z.string().uuid("Invalid broker ID").optional(),
  title: z.string().min(1, "Title is required"),
  broker: z
    .object({
      id: z.string().uuid("Invalid broker ID").optional(),
      title: z.string().min(1, "Title is required"),
    })
    .optional(),
});

type BrokerFormValues = z.infer<typeof brokerSchema>;

export const AddEditBrokerDialog = ({
  broker,
}: {
  broker?: BrokerFormValues;
}) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [createBroker, { isLoading }] = useCreateBrokerMutation();

  const form = useForm<BrokerFormValues>({
    resolver: zodResolver(brokerSchema),
    defaultValues: {
      id: broker?.id || undefined,
      title: broker?.title || "",
    },
  });

  // Show preview when file changes
  useEffect(() => {
    if (!logoFile) {
      setPreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(logoFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [logoFile]);

  const onSubmit = async (data: BrokerFormValues) => {
    const formData = new FormData();
    formData.append(
      "data",
      JSON.stringify({
        title: data.title,
      })
    );
    formData.append("logo", logoFile as Blob);

    await handleRTKMutation(createBroker(formData));

    form.reset();
    setDialogOpen(false);
  };

  const selectedBroker = form.watch("broker");

  return (
    <div className="flex items-center gap-3">
      {selectedBroker ? (
        <div className="p-2 relative bg-secondary rounded-md w-full">
          <p>{selectedBroker.title}</p>
          <Button
            onClick={() => {
              form.setValue("id", "");
              form.setValue("broker", undefined);
            }}
            variant={"destructive-outline"}
            size={"icon"}
            className="absolute top-1/2 -translate-y-1/2 right-1">
            <RiDeleteBin6Line />
          </Button>
        </div>
      ) : (
        <>
          {/* <BrokerSearch
            setBrokerId={(broker) => {
              form.setValue("id", broker.id);
              form.setValue("broker", broker);
            }}
          /> */}
          <CustomSearch
            onClick={() => {}}
            isLoading={false}
            data={[
              {
                name: "",
                title: "",
              },
            ]}
            render={(data) => <div>{data.name}</div>}
          />
        </>
      )}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogTrigger asChild>
          <Button>{broker ? "Edit Broker" : "Add Broker"}</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[400px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{broker ? "Edit Broker" : "Add Broker"}</DialogTitle>
          </DialogHeader>
          {/* Title */}
          <Field>
            <FieldLabel htmlFor="title">Broker Title</FieldLabel>
            <Input
              {...form.register("title")}
              id="title"
              placeholder="Enter broker name"
            />
            <FieldError
              errors={
                form.formState.errors.title ? [form.formState.errors.title] : []
              }
            />
          </Field>
          {/* Logo Upload */}
          <Field>
            <FieldLabel>Broker Logo</FieldLabel>

            {previewUrl ? (
              <div className="mt-2 relative h-30 w-auto">
                <Image
                  unoptimized
                  src={previewUrl}
                  alt="Logo Preview"
                  fill
                  className=" object-contain rounded-md border"
                />
                <Button
                  onClick={() => {
                    setLogoFile(null);
                    setPreviewUrl(null);
                  }}
                  variant={"destructive-outline"}
                  size={"icon"}
                  className="absolute top-1 right-1">
                  <RiDeleteBin6Line />
                </Button>
              </div>
            ) : (
              <DropzoneUploader
                maxFiles={1}
                accept={{ "image/*": [] }}
                onFiles={(files) => setLogoFile(files[0])}
              />
            )}
          </Field>
          <DialogFooter className="gap-2 mt-4 grid grid-cols-2">
            <DialogClose asChild>
              <Button disabled={isLoading} variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button
              isLoading={isLoading}
              type="button"
              onClick={() => form.handleSubmit(onSubmit)()} // MANUALLY triggering submit
            >
              {broker ? "Update Broker" : "Add Broker"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const BrokerSearch = ({
  setBrokerId,
}: {
  setBrokerId: (broker: Broker) => void;
}) => {
  const { getParamsWithKey, setParam } = useQueryBuilder();
  const search = getParamsWithKey("searchTerm");
  const { data, isLoading, isFetching } = useGetBrokersQuery([search]);

  const [searchTerm, setSearchTerm] = useState((search?.value as string) || "");
  const [searchDebounce] = useDebounce(searchTerm, 600);

  // Dropdown open state
  const [open, setOpen] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setParam("searchTerm", searchDebounce);
  }, [searchDebounce]);

  const brokers = data?.data?.brokers || [];

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Determine when dropdown should be open
  const shouldShowDropdown =
    open &&
    (searchTerm.length > 0 || isLoading || isFetching || brokers.length > 0);

  return (
    <div className="w-full relative z-20" ref={wrapperRef}>
      <Input
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setOpen(true); // open when typing
        }}
        onFocus={() => setOpen(true)} // open on focus
        placeholder="Search Broker by name"
        containerClass="w-full"
      />

      {shouldShowDropdown && (
        <Card className="absolute bg-card top-full mt-3 w-full gap-0 p-0 rounded-md overflow-hidden border-border shadow max-h-60 overflow-y-auto">
          {isLoading || isFetching ? (
            <p className="p-2">Loading...</p>
          ) : brokers.length > 0 ? (
            brokers.map((broker: Broker) => (
              <button
                onClick={() => {
                  setBrokerId(broker);
                  setSearchTerm(broker.title);
                  setOpen(false); // hide after selection
                }}
                type="button"
                key={broker.id}
                className="text-start bg-card py-2 px-3 border-b last:border-b-0 hover:bg-secondary">
                <p>{broker.title}</p>
              </button>
            ))
          ) : (
            <p className="p-2">No brokers found.</p>
          )}
        </Card>
      )}
    </div>
  );
};

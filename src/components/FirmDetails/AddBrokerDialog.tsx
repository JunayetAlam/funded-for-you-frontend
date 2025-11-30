"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
import Image from "next/image";
import DropzoneUploader from "../ui/file-dropzone";

// --- Zod schema for broker ---
const brokerSchema = z.object({
  id: z.string().uuid("Invalid broker ID").optional(),
  title: z.string().min(1, "Title is required"),
});

type BrokerFormValues = z.infer<typeof brokerSchema>;

export const AddEditBrokerDialog = ({
  broker,
}: {
  broker?: BrokerFormValues;
}) => {
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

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

  const onSubmit = (data: BrokerFormValues) => {
    if (!logoFile && !broker?.id) {
      toast.error("Please upload a broker logo");
      return;
    }

    // Construct FormData for API (if needed)
    const formData = new FormData();
    formData.append("data", JSON.stringify(data));
    if (logoFile) formData.append("logo", logoFile);

    // Mock submit without API
    const action = broker ? "updated" : "created";
    toast.success(`Broker ${action} successfully`, {
      description: (
        <pre className="bg-code text-code-foreground mt-2 w-[320px] overflow-x-auto rounded-md p-4">
          <code>
            {JSON.stringify({ ...data, logoFile: logoFile?.name }, null, 2)}
          </code>
        </pre>
      ),
    });

    form.reset({ title: "" });
    setLogoFile(null);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>{broker ? "Edit Broker" : "Add Broker"}</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[400px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{broker ? "Edit Broker" : "Add Broker"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 p-2">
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
              <div className="mt-2">
                <Image
                  unoptimized
                  height={500}
                  width={500}
                  src={previewUrl}
                  alt="Logo Preview"
                  className="w-24 h-24 object-cover rounded-md border"
                />
                <Button></Button>
              </div>
            ) : (
              <DropzoneUploader
                maxFiles={1}
                accept={{ "image/*": [] }}
                onFiles={(files) => setLogoFile(files[0])}
              />
            )}
          </Field>
          <DialogFooter className="flex gap-2 mt-4">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">
              {broker ? "Update Broker" : "Add Broker"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

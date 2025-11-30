"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";
import { useDeleteChallengeMutation } from "@/redux/api/challenge";
import { toast } from "sonner";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DeleteModal = ({ isOpen, onClose }: DeleteModalProps) => {
  const params = useSearchParams();
  const id = params.get("id");

  const [deleteChallange, { isLoading: isDeleting }] =
    useDeleteChallengeMutation();

  const handleDelete = async () => {
    if (!id) return toast.error("No ID found!");

    try {
      await deleteChallange(id).unwrap();
      toast.success("Challenge deleted successfully");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to delete challenge");
    } finally {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle>Delete Challenge</DialogTitle>
        </DialogHeader>
        <p className="text-sm text-muted-foreground mt-2">
          Are you sure you want to delete this challenge? This action cannot be
          undone.
        </p>
        <DialogFooter className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose} disabled={isDeleting}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default DeleteModal;

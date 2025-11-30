import { useState } from "react";
import { toast } from "sonner";

interface UseCopyToClipboardOptions {
  successMessage?: string;
  errorMessage?: string;
  resetDelay?: number;
}

export const useCopyToClipboard = (options?: UseCopyToClipboardOptions) => {
  const [isCopied, setIsCopied] = useState(false);

  const {
    successMessage = "Copied to clipboard!",
    errorMessage = "Failed to copy",
    resetDelay = 1500,
  } = options || {};

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(successMessage);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), resetDelay);
      return true;
    } catch (err) {
      toast.error(errorMessage);
      return false;
    }
  };

  return { isCopied, copyToClipboard };
};

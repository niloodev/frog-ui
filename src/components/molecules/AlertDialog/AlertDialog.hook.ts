"use client";

import { useState } from "react";

import type { AlertDialogProps } from "./AlertDialog.types";

export function useAlertDialog({
  onConfirm,
  onError,
}: Pick<AlertDialogProps, "onConfirm" | "onError">) {
  const [waiting, setWaiting] = useState(false);

  const confirm = async (close: () => void) => {
    const work = onConfirm?.();
    if (work) {
      setWaiting(true);
      try {
        await work;
      } catch (error) {
        if (!onError) throw error;
        onError(error);
        return;
      } finally {
        setWaiting(false);
      }
    }
    close();
  };

  return { waiting, confirm };
}

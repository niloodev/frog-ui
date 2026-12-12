"use client";

import { useEffect, useState } from "react";

const COPIED_FOR = 2000;

/** Copies text, says whether it worked and keeps the answer for a moment. */
export function useClipboard() {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timer = setTimeout(() => setStatus("idle"), COPIED_FOR);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
      return true;
    } catch {
      setStatus("failed");
      return false;
    }
  };

  return { status, copy };
}

"use client";

import { useEffect, useState } from "react";

const COPIED_FOR = 2000;

/** Copies text, says whether it worked. A failure stays until a copy works. */
export function useClipboard() {
  const [answer, setAnswer] = useState<{
    status: "idle" | "copied" | "failed";
  }>({ status: "idle" });

  useEffect(() => {
    if (answer.status !== "copied") return;
    const timer = setTimeout(() => setAnswer({ status: "idle" }), COPIED_FOR);
    return () => clearTimeout(timer);
  }, [answer]);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setAnswer({ status: "copied" });
      return true;
    } catch {
      setAnswer({ status: "failed" });
      return false;
    }
  };

  const forget = () => setAnswer({ status: "idle" });

  return { status: answer.status, copy, forget };
}

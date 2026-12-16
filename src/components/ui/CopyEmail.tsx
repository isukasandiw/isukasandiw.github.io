"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timeout = window.setTimeout(() => setStatus("idle"), 4500);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <div className="copy-email">
      <button className="icon-button" type="button" onClick={copy} aria-label="Copy email address" title="Copy email address">
        {status === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      </button>
      <p className={status === "idle" ? "sr-only" : "copy-email__feedback"} role="status">
        {status === "copied" && "Email copied"}
        {status === "failed" && "Copy failed. You can select the email address."}
      </p>
    </div>
  );
}

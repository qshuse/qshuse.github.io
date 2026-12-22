"use client";

import { useState } from "react";

type Props = {
  email: string;
  label: string;
  copied: string;
  error: string;
};

export function CopyEmail({ email, label, copied, error }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div>
      <button onClick={copyEmail} type="button" className="button button-secondary">
        {status === "copied" ? copied : label}
      </button>
      <span role="status" className="sr-only">
        {status === "copied" ? copied : status === "error" ? error : ""}
      </span>
      {status === "error" && <p className="mt-3 max-w-[18rem] text-sm text-muted">{error}</p>}
    </div>
  );
}


"use client";

import { useEffect, useState } from "react";

export function CopyEmail({ address, label, success, failure }: {
  address: string; label: string; success: string; failure: string;
}) {
  const [result, setResult] = useState<"copied" | "failed" | null>(null);

  useEffect(() => {
    if (!result) return;
    const timeout = window.setTimeout(() => setResult(null), result === "copied" ? 2500 : 5000);
    return () => window.clearTimeout(timeout);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setResult("copied");
    } catch {
      setResult("failed");
    }
  }

  return <>
    <button className="copy-email" type="button" onClick={copy} aria-label={label} title={label}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {result === "copied" ? <path d="m4 12 5 5L20 6" /> : <>
          <rect x="8" y="8" width="13" height="13" rx="2.5" />
          <path d="M15.5 5v-.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5" />
        </>}
      </svg>
    </button>
    <span role="status">{result === "copied" ? success : result === "failed" ? failure : ""}</span>
  </>;
}

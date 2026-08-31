"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const { t } = useLanguage();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard API unavailable — silently ignore, the email is still
      // visible and selectable on the page.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={t.ui.copy}
      className="inline-flex items-center gap-1.5 rounded-sm border border-ink-3 px-2.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-wide text-mist/80 transition-colors hover:border-gold/60 hover:text-gold"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3" /> {t.ui.copied}
        </>
      ) : (
        <>
          <Copy className="h-3 w-3" /> {t.ui.copy}
        </>
      )}
    </button>
  );
}

"use client";

import { useState } from "react";
import { Download as DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Download } from "@/content/downloads";

const WRAP = "h-auto min-h-12 w-full gap-2 whitespace-normal py-3 text-center sm:w-auto";

/** A document's button. Until its file is published, pressing it says so instead of failing */
export function DownloadButton({ item, label = item.label }: { item: Download; label?: string }) {
  const [asked, setAsked] = useState(false);
  const content = (
    <>
      <DownloadIcon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.75} />
      <span>
        {label}
        {item.file && ` (${item.file.format}, ${item.file.size})`}
      </span>
    </>
  );

  if (item.file) {
    return (
      <Button asChild variant="secondary" className={WRAP}>
        <a href={item.file.href} download>
          {content}
        </a>
      </Button>
    );
  }
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <Button type="button" variant="secondary" className={WRAP} onClick={() => setAsked(true)}>
        {content}
      </Button>
      <p role="status" className="max-w-[36ch] text-small text-haze empty:hidden">
        {asked && "This file isn’t ready yet. Please check back soon."}
      </p>
    </div>
  );
}

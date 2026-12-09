"use client";

import { useState } from "react";
import { LeadForm } from "./LeadForm";
import { L } from "@/lib/lang";

export function HomeFormTabs({ kieuCuaMacDinh }: { kieuCuaMacDinh?: string }) {
  const [tab, setTab] = useState<"sample-box" | "showroom">("sample-box");
  return (
    <div>
      <div role="tablist" aria-label={L("Chọn hình thức", "Choose an option")} className="mb-8 flex gap-0 border-b border-than-chi/20">
        {(
          [
            ["sample-box", L("Nhận hộp mẫu", "Get a sample box")],
            ["showroom", L("Tư vấn trực tiếp", "In-person consultation")],
          ] as const
        ).map(([id, ten]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`-mb-px border-b-2 px-5 py-3 text-sm font-semibold transition-colors ${
              tab === id ? "border-accent text-than-chi" : "border-transparent text-than-chi/65 hover:text-than-chi"
            }`}
          >
            {ten}
          </button>
        ))}
      </div>
      <LeadForm key={tab} loai={tab} tone="sang" kieuCuaMacDinh={kieuCuaMacDinh} />
    </div>
  );
}

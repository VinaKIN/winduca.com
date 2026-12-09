"use client";

import { useState } from "react";
import { LeadForm } from "./LeadForm";
import { L } from "@/lib/lang";

/**
 * Thân khối đăng ký ở chân trang, theo khung Winboss: trái là tiêu đề, mô tả và công tắc nhóm khách,
 * phải là các ô nhập. Hai nhóm: khách hàng cá nhân (đăng ký tư vấn) và đối tác (đăng ký hợp tác, nhận tài liệu kỹ thuật).
 */
const NHOM = [
  { id: "ca-nhan", ten: L("Khách hàng cá nhân", "Individual customers"), loai: "lien-he" as const, cta: L("Đăng ký tư vấn · Nhận giải pháp theo công trình", "Book a consultation · Get a solution for your project") },
  { id: "doi-tac", ten: L("Đối tác", "Partners"), loai: "tai-lieu" as const, cta: L("Đăng ký hợp tác · Nhận tài liệu kỹ thuật", "Apply to partner · Get technical documents") },
];

export function FormHaiNhom() {
  const [i, setI] = useState(0);
  const n = NHOM[i];
  return (
    <div className="grid gap-6 px-1 pb-1 pt-6 md:grid-cols-[0.9fr_1.3fr] md:gap-10 md:px-4 md:pt-7">
      <div>
        <h3 className="text-xl font-semibold md:text-2xl">{L("Đăng ký tham quan", "Book a visit")}</h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-than-chi/70">{L("Chúng tôi liên hệ lại để xác nhận lịch trải nghiệm và giải đáp thắc mắc của anh chị.", "We will get back to you to confirm your visit and answer your questions.")}</p>
        <div role="tablist" aria-label={L("Nhóm khách hàng", "Customer type")} className="mt-4 inline-flex rounded-full border border-than-chi/20 p-1">
          {NHOM.map((x, k) => (
            <button
              key={x.id}
              role="tab"
              type="button"
              aria-selected={i === k}
              onClick={() => setI(k)}
              className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors ${i === k ? "bg-than-chi text-white" : "text-than-chi/65 hover:text-than-chi"}`}
            >
              {x.ten}
            </button>
          ))}
        </div>
        <p className="mt-2.5 text-xs text-than-chi/65">{n.cta}</p>
      </div>
      <LeadForm key={n.id} loai={n.loai} tone="sang" gon />
    </div>
  );
}

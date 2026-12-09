"use client";

import { usePathname } from "next/navigation";
import { LANG, L, duongDanNgonNguKia } from "@/lib/lang";

/**
 * Nút chuyển ngôn ngữ EN | VI (kiểu romadio.com): viên thuốc bo tròn, ngôn ngữ đang dùng là nút trắng.
 * Hai bản site là hai bản build riêng (EN ở gốc, VI dưới /vi/) nên đổi ngôn ngữ là mở trang tương đương bằng thẻ <a> thường
 * (tải lại trang), giữ nguyên ?query và #mục.
 * kieu "toi": đặt trên nền tối/ảnh (viền trắng, nút đang chọn nền trắng chữ than chì).
 * kieu "sang": đặt trên nền sáng (viền than chì, nút đang chọn nền than chì chữ trắng).
 */
export function NutNgonNgu({ kieu = "toi", lop = "" }: { kieu?: "toi" | "sang"; lop?: string }) {
  const duongDan = usePathname() ?? "/";
  const kia = duongDanNgonNguKia(duongDan);

  const vien = kieu === "toi" ? "border-white/45 text-white" : "border-than-chi/25 text-than-chi";
  const chon = kieu === "toi" ? "bg-white text-than-chi" : "bg-than-chi text-white";
  const doan = "flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tracking-[0.06em] md:h-9 md:min-w-10 md:px-3 md:text-[13px]";

  const lienKet = (lang: "en" | "vi", nhan: string) => {
    if (lang === LANG) {
      return (
        <span aria-current="true" className={`${doan} ${chon}`}>
          {nhan}
        </span>
      );
    }
    return (
      <a
        href={kia}
        hrefLang={lang}
        lang={lang}
        aria-label={lang === "vi" ? "Tiếng Việt" : "English"}
        onClick={(e) => {
          // Giữ ?query và #mục của trang hiện tại khi sang ngôn ngữ kia.
          e.currentTarget.href = `${kia}${window.location.search}${window.location.hash}`;
        }}
        className={`${doan} transition-colors ${kieu === "toi" ? "hover:bg-white/15" : "hover:bg-than-chi/10"}`}
      >
        {nhan}
      </a>
    );
  };

  return (
    <div role="group" aria-label={L("Ngôn ngữ", "Language")} className={`flex items-center gap-0.5 rounded-full border p-0.5 md:p-1 ${vien} ${lop}`}>
      {lienKet("en", "EN")}
      {lienKet("vi", "VI")}
    </div>
  );
}

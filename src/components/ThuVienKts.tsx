"use client";

import { useState } from "react";
import { L } from "@/lib/lang";
import { KIEU_CUA } from "@/lib/site";

const TAT_CA = L("Tất cả", "All");
const CUA_TRUOT_NANG = KIEU_CUA[0].ten;

type Tep = { ten: string; kieu: string; loai: "DWG" | "BIM" | "PDF"; dinhDang: string };

/** 3 thẻ mẫu (chốt 09/11/2026). Chưa có tệp thật → mọi thẻ "Sắp có". */
const TEP: Tep[] = [
  { ten: `${L("Mặt cắt", "Cross-section")} — ${CUA_TRUOT_NANG}`, kieu: CUA_TRUOT_NANG, loai: "DWG", dinhDang: "DWG · PDF" },
  { ten: L("Mô hình BIM", "BIM model"), kieu: CUA_TRUOT_NANG, loai: "BIM", dinhDang: "RFA · IFC" },
  { ten: L("Catalog kỹ thuật", "Technical catalog"), kieu: TAT_CA, loai: "PDF", dinhDang: "PDF" },
];

export function ThuVienKts() {
  const [kieu, setKieu] = useState(TAT_CA);
  const [loai, setLoai] = useState(TAT_CA);
  const ds = TEP.filter(
    (t) => (kieu === TAT_CA || t.kieu === kieu || t.kieu === TAT_CA) && (loai === TAT_CA || t.loai === loai),
  );
  const chip = (dangChon: boolean) =>
    `inline-flex min-h-11 items-center border px-3 text-xs font-semibold transition-colors ${
      dangChon ? "border-accent bg-accent text-than-chi" : "border-than-chi/30 text-nga hover:border-accent"
    }`;
  return (
    <div>
      <div className="flex flex-wrap gap-6">
        <div>
          <p className="nhan-muc mb-3 text-than-chi/65">{L("Kiểu cửa", "Door type")}</p>
          <div className="flex flex-wrap gap-2">
            {[TAT_CA, ...KIEU_CUA.map((k) => k.ten)].map((t) => (
              <button key={t} type="button" onClick={() => setKieu(t)} aria-pressed={kieu === t} className={chip(kieu === t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="nhan-muc mb-3 text-than-chi/65">{L("Loại tệp", "File type")}</p>
          <div className="flex flex-wrap gap-2">
            {[TAT_CA, "DWG", "BIM", "PDF"].map((t) => (
              <button key={t} type="button" onClick={() => setLoai(t)} aria-pressed={loai === t} className={chip(loai === t)}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {ds.map((t) => (
          <li key={t.ten} className="border border-than-chi/20 p-6">
            <p className="nhan-muc text-than-chi/70">{t.dinhDang}</p>
            <p className="tieu-de mt-3 text-lg">{t.ten}</p>
            <p className="mt-1 text-xs text-than-chi/65">{t.kieu}</p>
            <p className="mt-6 inline-block rounded-sm border border-than-chi/30 px-2 py-1 text-xs">{L("Sắp có", "Coming soon")}</p>
          </li>
        ))}
        {ds.length === 0 && (
          <li className="border border-dashed border-than-chi/20 p-6 text-[15px] leading-relaxed text-than-chi/70 md:col-span-3">
            {L("Chưa có tệp cho lựa chọn này. Anh chị đăng ký bên dưới để được báo khi có.", "No files for this selection yet. Register below to be notified when they are available.")}
          </li>
        )}
      </ul>
    </div>
  );
}

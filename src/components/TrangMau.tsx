"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { asset } from "@/lib/asset";
import { L } from "@/lib/lang";

/**
 * Bố cục trang con theo mẫu Winboss (11/11/2026): tiêu đề giữa trang cỡ vừa, một dòng mô tả; tiêu đề mục bên trái cùng các tab lọc
 * ngăn bằng chấm tròn; đường kẻ; lưới thẻ ảnh ba cột. Chỉ dùng Roboto, tiêu đề thường (không viết hoa, không giãn chữ).
 */

export function TieuDeTrang({ tieuDe, moTa }: { tieuDe: string; moTa?: string }) {
  return (
    <header className="bg-white pb-6 pt-28 text-center md:pb-10 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <h1 className="text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-tight">{tieuDe}</h1>
        {moTa && <p className="mx-auto mt-3 max-w-2xl text-[14.5px] leading-relaxed text-than-chi/75 md:text-[15px]">{moTa}</p>}
      </div>
    </header>
  );
}

export type TheAnh = {
  id: string;
  /** Các tab mà thẻ thuộc về (ngoài "Tất cả"). */
  tab: string[];
  ten: string;
  mota: string;
  anh: string;
  pos?: string;
  href?: string;
};

export function LuoiLoc({ tieuDe, tabs, the, ghiChu, tatCa = L("Tất cả", "All"), tapChi = false }: { tieuDe: string; tabs: string[]; the: TheAnh[]; ghiChu?: ReactNode; tatCa?: string; tapChi?: boolean }) {
  const [tab, setTab] = useState(tatCa);
  const idLuoi = useId();
  const ds = tab === tatCa ? the : the.filter((t) => t.tab.includes(tab));
  const moi = [tatCa, ...tabs];
  /** Bố cục tạp chí chỉ khi xem tất cả và đúng 8 thẻ; lọc theo tab thì về lưới ba cột. */
  const tc = tapChi && tab === tatCa && ds.length === 8;

  return (
    <section className="bg-white pb-16 md:pb-24" aria-labelledby={`${idLuoi}-h`}>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id={`${idLuoi}-h`} className="text-[1.6rem] font-semibold leading-none md:text-[1.9rem]">
            {tieuDe}
          </h2>
          <div role="group" aria-label={L(`Lọc ${tieuDe.toLowerCase()}`, `Filter ${tieuDe.toLowerCase()}`)} className="flex flex-wrap items-center gap-1 rounded-[12px] bg-[#f1f3f6] p-1 text-[14px]">
            {moi.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
                className={`inline-flex min-h-10 items-center rounded-[8px] px-4 transition-colors ${tab === t ? "bg-white font-medium text-than-chi shadow-[0_1px_2px_rgba(15,17,21,0.08)]" : "text-than-chi/70 hover:text-than-chi"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <hr className="mt-4 border-0 border-t border-than-chi/15" />
        {ghiChu && <p className="mt-3 text-[13px] text-than-chi/70">{ghiChu}</p>}

        <ul className={`mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 ${tc ? "lg:grid-cols-12" : "lg:grid-cols-3"}`} role="list">
          {ds.map((t, i) => {
            /* Kiểu tạp chí: thẻ 0 lớn (6 cột, cao hai hàng), thẻ cuối ngang 6 cột, còn lại 3 cột. */
            const lon = tc && (i === 0 || i === 7);
            const lopLi = tc ? (lon ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3") + (i === 0 ? " lg:row-span-2" : "") : "";
            const noiDung = (
              <>
                <span className={`relative block overflow-hidden rounded-[12px] bg-than-chi/10 ${lon ? "aspect-[16/9] lg:aspect-auto lg:min-h-[240px] lg:flex-1" : "aspect-[4/3]"}`}>
                  <Image src={asset(t.anh)} alt="" fill quality={60} sizes={tc ? (lon ? "(min-width: 1024px) 48vw, 92vw" : "(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw") : "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"} className="object-cover" style={{ objectPosition: t.pos ?? "50% 50%" }} />
                </span>
                <span className={`mt-3 block font-semibold leading-snug transition-colors group-hover:text-accent ${i === 0 && tc ? "text-[15.5px] lg:text-[1.3rem]" : "text-[15.5px]"}`}>{t.ten}</span>
                <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-than-chi/75">{t.mota}</span>
              </>
            );
            const lopThe = `group ${tc ? "flex h-full flex-col" : "block"}`;
            return (
              <li key={t.id} className={lopLi}>
                {t.href ? (
                  <Link href={t.href} className={lopThe}>
                    {noiDung}
                  </Link>
                ) : (
                  <div className={lopThe}>{noiDung}</div>
                )}
              </li>
            );
          })}
        </ul>
        {ds.length === 0 && <p className="mt-10 text-center text-than-chi/70">{L("Chưa có nội dung trong mục này.", "Nothing in this section yet.")}</p>}
      </div>
    </section>
  );
}

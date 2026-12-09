"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";
import { Hien } from "@/components/HieuUng";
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

/** Hero toàn màn hình cho trang con: ảnh phủ kín, lớp tối nhẹ ở phía chữ, tiêu đề, mô tả, một nút chính và một nút phụ. */
export function HeroTrang({ tieuDe, moTa, anh, pos = "50% 50%", nutChinh, nutPhu }: { tieuDe: string; moTa: string; anh: string; pos?: string; nutChinh: { href: string; nhan: string }; nutPhu?: { href: string; nhan: string } }) {
  return (
    <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-than-chi text-white md:min-h-[min(86vh,820px)]">
      <Image src={asset(anh)} alt="" fill priority quality={70} sizes="100vw" className="-z-20 animate-[hero-zoom_18s_ease-out_both] object-cover motion-reduce:animate-none" style={{ objectPosition: pos }} aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/35 to-black/20 md:bg-gradient-to-r md:from-black/70 md:via-black/30 md:to-transparent" aria-hidden="true" />
      <div className="mx-auto w-full max-w-[1440px] px-5 pb-12 pt-36 md:px-10 md:pb-20">
        <h1 className="max-w-3xl text-[clamp(2rem,4.2vw,3.75rem)] font-semibold leading-[1.1] [text-wrap:balance]">{tieuDe}</h1>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/85 md:text-[17px]">{moTa}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={nutChinh.href} className="nut nut-chinh">
            {nutChinh.nhan}
          </Link>
          {nutPhu && (
            <Link href={nutPhu.href} className="nut nut-vien">
              {nutPhu.nhan}
            </Link>
          )}
        </div>
      </div>
    </section>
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

  /* Tương tác chuột: vòng "Xem" theo con trỏ và nghiêng nhẹ ảnh dưới con trỏ. Tắt trên cảm ứng và khi giảm chuyển động. */
  const conTro = useRef<HTMLDivElement>(null);
  const anhDang = useRef<HTMLElement | null>(null);
  const datLai = () => {
    anhDang.current?.style.setProperty("--rx", "0deg");
    anhDang.current?.style.setProperty("--ry", "0deg");
    anhDang.current = null;
  };
  const roiLuoi = () => {
    if (conTro.current) conTro.current.style.opacity = "0";
    datLai();
  };
  const diChuot = (e: ReactMouseEvent<HTMLUListElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const the = (e.target as HTMLElement).closest<HTMLElement>("[data-xem]");
    const vong = conTro.current;
    if (!the) {
      if (vong) vong.style.opacity = "0";
      datLai();
      return;
    }
    if (vong) {
      vong.style.opacity = "1";
      vong.style.transform = `translate(${e.clientX - 36}px, ${e.clientY - 36}px)`;
    }
    const anh = the.querySelector<HTMLElement>("[data-anh]");
    if (!anh) return;
    if (anhDang.current !== anh) datLai();
    anhDang.current = anh;
    const r = anh.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    anh.style.setProperty("--ry", `${(px * 5).toFixed(2)}deg`);
    anh.style.setProperty("--rx", `${(-py * 4).toFixed(2)}deg`);
  };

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

        <ul
          className={`mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 ${tc ? "lg:grid-cols-12" : "lg:grid-cols-3"}`}
          role="list"
          onMouseMove={diChuot}
          onMouseLeave={roiLuoi}
        >
          {ds.map((t, i) => {
            /* Kiểu tạp chí: thẻ 0 lớn (6 cột, cao hai hàng), thẻ cuối ngang 6 cột, còn lại 3 cột. */
            const lon = tc && (i === 0 || i === 7);
            const lopLi = tc ? (lon ? "sm:col-span-2 lg:col-span-6" : "lg:col-span-3") + (i === 0 ? " lg:row-span-2" : "") : "";
            const noiDung = (
              <>
                <span
                  data-anh
                  className={`relative block overflow-hidden rounded-[12px] bg-than-chi/10 [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] transition-transform duration-300 ease-out ${lon ? (i === 0 ? "aspect-[16/9] lg:aspect-auto lg:min-h-[240px] lg:flex-1" : "aspect-[16/9] lg:aspect-[2.78/1]") : "aspect-[4/3]"}`}
                >
                  <Image
                    src={asset(t.anh)}
                    alt=""
                    fill
                    quality={60}
                    sizes={tc ? (lon ? "(min-width: 1024px) 48vw, 92vw" : "(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw") : "(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw"}
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    style={{ objectPosition: t.pos ?? "50% 50%" }}
                  />
                  {t.href && (
                    <>
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" aria-hidden="true" />
                      <span className="pointer-events-none absolute bottom-4 left-4 translate-y-2 text-[13px] font-medium text-white opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none" aria-hidden="true">
                        {L("Xem giải pháp", "View solution")} →
                      </span>
                    </>
                  )}
                </span>
                <span className={`mt-3 block font-semibold leading-snug transition-colors group-hover:text-accent ${i === 0 && tc ? "text-[15.5px] lg:text-[1.3rem]" : "text-[15.5px]"}`}>{t.ten}</span>
                <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-than-chi/75">{t.mota}</span>
              </>
            );
            const lopThe = `group ${tc ? "flex h-full flex-col" : "block"}`;
            return (
              <Hien key={t.id} as="li" tre={(i % 4) * 70} className={lopLi}>
                {t.href ? (
                  <Link href={t.href} data-xem className={lopThe}>
                    {noiDung}
                  </Link>
                ) : (
                  <div className={lopThe}>{noiDung}</div>
                )}
              </Hien>
            );
          })}
        </ul>
        {/* Vòng tròn "Xem" đi theo con trỏ (chỉ máy tính, tắt khi giảm chuyển động) */}
        <div
          ref={conTro}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-50 hidden h-[72px] w-[72px] items-center justify-center rounded-full bg-white/95 text-[13px] font-medium text-than-chi opacity-0 shadow-[0_8px_24px_rgba(15,17,21,0.18)] transition-opacity duration-200 [@media(hover:hover)_and_(pointer:fine)]:flex"
        >
          {L("Xem", "View")}
        </div>
        {ds.length === 0 && <p className="mt-10 text-center text-than-chi/70">{L("Chưa có nội dung trong mục này.", "Nothing in this section yet.")}</p>}
      </div>
    </section>
  );
}

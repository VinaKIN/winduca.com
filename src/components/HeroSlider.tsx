"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";
import { L } from "@/lib/lang";
import { HERO_ANH } from "@/lib/site";
import { useMediaQuery } from "@/lib/hooks";

/**
 * Hero băng chuyền (kiểu Winboss, 11/11/2026): 2–3 slide tự chuyển, tiêu đề hoa căn giữa, 2 nút viên thuốc,
 * chấm tròn bên dưới. Tạm dừng khi rê chuột/focus; không tự chuyển nếu người dùng chọn giảm chuyển động.
 */

type Slide = {
  anh: string | null;
  dong: [string, string];
  phu: string;
  nut1: { nhan: string; href: string };
  nut2: { nhan: string; href: string };
};

const SLIDES: Slide[] = [
  {
    anh: HERO_ANH,
    dong: L(["Kiến tạo không gian", "mở ra chuẩn sống mới."], ["Shaping spaces", "that set a new standard of living."]),
    phu: L("Giải pháp cửa nhôm kính kiến trúc cao cấp, đồng bộ từ hệ nhôm, kính, phụ kiện đến thi công hoàn thiện", "Premium architectural aluminum-and-glass door solutions, coordinated from aluminum system, glass and hardware through finished installation"),
    nut1: { nhan: L("Khám phá hệ cửa", "Explore door systems"), href: "/he-cua" },
    nut2: { nhan: L("Tư vấn giải pháp", "Get a consultation"), href: "/lien-he" },
  },
  {
    anh: asset("/images/chu-nha.jpg"),
    dong: L(["Mở rộng tầm nhìn", "giữ trọn sự tĩnh lặng"], ["Widen the view", "keep the quiet"]),
    phu: L("Cửa trượt nâng khổ lớn cho biệt thự và penthouse", "Large-format lift & slide doors for villas and penthouses"),
    nut1: { nhan: L("Xem các hệ cửa", "View door systems"), href: "/he-cua" },
    nut2: { nhan: L("Nhận hộp mẫu góc nhôm", "Get a corner sample box"), href: "/trai-nghiem#sample-box" },
  },
  {
    anh: asset("/images/biet-thu-go-kinh.jpg"),
    dong: L(["Từ bản vẽ đến công trình", "một đầu mối đồng bộ"], ["From drawing to finished project", "one coordinated point of contact"]),
    phu: L("Tư vấn · Cung cấp · Thi công", "Consultation · Supply · Installation"),
    nut1: { nhan: L("Xem công trình", "View projects"), href: "/cong-trinh" },
    nut2: { nhan: L("Trở thành đối tác", "Become a partner"), href: "/hop-tac" },
  },
];

function MuiTenTron({ kieu }: { kieu: "do" | "vien" }) {
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 ${
        kieu === "do" ? "bg-accent text-white" : "bg-accent text-white"
      }`}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m9 6 6 6-6 6" />
      </svg>
    </span>
  );
}

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [tamDung, setTamDung] = useState(false);
  const giamChuyenDong = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (tamDung || giamChuyenDong) return;
    const t = setInterval(() => setI((v) => (v + 1) % SLIDES.length), 6500);
    return () => clearInterval(t);
  }, [tamDung, giamChuyenDong]);

  return (
    <section
      id="hero"
      aria-roledescription={L("băng chuyền", "carousel")}
      aria-label={L("Giới thiệu GERTIO", "Introducing GERTIO")}
      className="relative h-svh min-h-[640px] overflow-hidden nen-toi"
      onMouseEnter={() => setTamDung(true)}
      onMouseLeave={() => setTamDung(false)}
      onFocusCapture={() => setTamDung(true)}
      onBlurCapture={() => setTamDung(false)}
    >
      {SLIDES.map((s, k) => (
        <div
          key={s.dong[0]}
          role="group"
          aria-roledescription={L("slide", "slide")}
          aria-label={`${k + 1} / ${SLIDES.length}`}
          aria-hidden={k !== i}
          className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          {s.anh && <Image src={s.anh} alt={L("Không gian sống với cửa nhôm kính khổ lớn", "Living space with large-format aluminum-and-glass doors")} fill priority={k === 0} quality={60} sizes="100vw" className="object-cover" />}
          <div className="absolute inset-0 bg-than-chi/45" aria-hidden="true" />

          <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1440px] px-5 pb-[14svh] text-left text-white md:px-10 md:pb-[16svh]">
            {k === 0 ? (
              <h1 className="max-w-4xl text-[clamp(1.875rem,3.8vw,3.5rem)] font-medium leading-[1.18] [text-wrap:balance]">
                {s.dong[0]} <span className="block">{s.dong[1]}</span>
              </h1>
            ) : (
              <p className="max-w-4xl text-[clamp(1.875rem,3.8vw,3.5rem)] font-medium leading-[1.18] [text-wrap:balance]">
                {s.dong[0]} <span className="block">{s.dong[1]}</span>
              </p>
            )}
            <p className="mt-4 max-w-3xl text-sm font-light text-white/95 md:mt-5 md:text-lg">{s.phu}</p>
            <div className="mt-8 flex flex-wrap items-center justify-start gap-3 md:mt-10 md:gap-4">
              <Link
                href={s.nut1.href}
                tabIndex={k === i ? 0 : -1}
                className="group inline-flex items-center gap-4 rounded-full bg-white py-1.5 pl-7 pr-1.5 text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-than-chi transition-colors hover:bg-nga"
              >
                {s.nut1.nhan}
                <MuiTenTron kieu="do" />
              </Link>
              <Link
                href={s.nut2.href}
                tabIndex={k === i ? 0 : -1}
                className="group inline-flex items-center gap-4 rounded-full border border-white/85 py-1.5 pl-7 pr-1.5 text-[0.8125rem] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-white hover:text-than-chi"
              >
                {s.nut2.nhan}
                <MuiTenTron kieu="vien" />
              </Link>
            </div>
          </div>
          </div>
        </div>
      ))}

      {/* chấm tròn */}
      <div className="absolute inset-x-0 bottom-6 flex justify-center md:bottom-8" role="tablist" aria-label={L("Chọn slide", "Choose slide")}>
        {SLIDES.map((s, k) => (
          <button
            key={s.dong[0]}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={L(`Slide ${k + 1}`, `Slide ${k + 1}`)}
            onClick={() => setI(k)}
            className="group flex h-11 items-center justify-center px-1.5"
          >
            <span className={`block h-2.5 rounded-full transition-colors duration-300 ${k === i ? "w-6 bg-white" : "w-2.5 bg-white/50 group-hover:bg-white/80"}`} />
          </button>
        ))}
      </div>
    </section>
  );
}

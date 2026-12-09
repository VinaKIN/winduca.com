"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";
import { L } from "@/lib/lang";

/**
 * Sân khấu một mẫu cho hero /he-cua: mỗi lúc một mẫu góc đứng trên bệ tối có phản chiếu mờ, hào quang nhạt phía sau,
 * một vệt sáng champagne quét qua cạnh nhôm khi mẫu vào. Mẫu trước và sau chỉ còn là bóng mờ ở hai mép (bấm hoặc rê để chuyển).
 * Chuyển cảnh chậm (khoảng 1,2 giây). Tôn trọng "giảm chuyển động": không tự chạy, không quét sáng.
 */
export type MauNoiBat = { src: string; hang: string; ma: string };

/** Vị trí theo "khe": 0 chính giữa, 1 bóng mờ bên phải, n-1 bóng mờ bên trái, còn lại ẩn phía sau. */
const GIUA = { x: 0, y: 0, s: 1, o: 1, r: 0, b: 0, z: 30 };
const PHAI = { x: 64, y: -2, s: 0.52, o: 0.75, r: -6, b: 0, z: 10 };
const TRAI = { x: -64, y: -2, s: 0.52, o: 0.75, r: 6, b: 0, z: 10 };
const AN = { x: 0, y: -4, s: 0.7, o: 0, r: 0, b: 4, z: 0 };

export function HeroBangChuyen({ mau }: { mau: MauNoiBat[] }) {
  const n = mau.length;
  const [dang, setDang] = useState(0);
  const dungTuQuay = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!dungTuQuay.current && !document.hidden) setDang((d) => (d + 1) % n);
    }, 5600);
    return () => clearInterval(t);
  }, [n]);

  const khe = (i: number) => (i - dang + n) % n;

  return (
    <div
      className="relative mx-auto hidden h-[380px] w-full max-w-[600px] select-none sm:block lg:h-[432px]"
      onMouseEnter={() => (dungTuQuay.current = true)}
      onMouseLeave={() => (dungTuQuay.current = false)}
      role="group"
      aria-roledescription={L("băng chuyền", "carousel")}
      aria-label={L("Mẫu góc nổi bật", "Featured corner samples")}
    >
      {/* hào quang nhạt phía sau mẫu */}
      <div className="hc-hao-quang pointer-events-none absolute left-1/2 top-[8%] h-[72%] w-[86%] -translate-x-1/2" aria-hidden="true" />
      {/* bệ: đĩa sáng nhạt và hai vòng mảnh dưới chân mẫu */}
      <div className="hc-be pointer-events-none absolute inset-x-[10%] bottom-[22%] h-[17%] rounded-[50%]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-[10%] bottom-[22%] h-[17%] rounded-[50%] border border-white/15" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-[3%] bottom-[19%] h-[23%] rounded-[50%] border border-white/[0.07]" aria-hidden="true" />
      {mau.map((m, i) => {
        const k = khe(i);
        const v = k === 0 ? GIUA : k === 1 ? PHAI : k === n - 1 ? TRAI : AN;
        const chinh = k === 0;
        const nhin = k === 0 || k === 1 || k === n - 1;
        return (
          <button
            key={m.src}
            type="button"
            tabIndex={chinh ? -1 : 0}
            aria-label={`${m.hang} ${m.ma}${chinh ? L(" (đang hiển thị)", " (showing)") : ""}`}
            onFocus={() => setDang(i)}
            onClick={() => setDang(i)}
            onMouseEnter={() => nhin && !chinh && setDang(i)}
            className={`absolute left-1/2 top-[40%] w-[50%] outline-none transition-[transform,opacity,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${chinh ? "cursor-default" : "cursor-pointer"}`}
            style={{
              transform: `translate(calc(-50% + ${v.x}%), calc(-50% + ${v.y}%)) scale(${v.s}) rotate(${v.r}deg)`,
              opacity: v.o,
              zIndex: v.z,
              filter: `blur(${v.b}px)${chinh ? " drop-shadow(0 30px 40px rgba(0,0,0,0.55))" : " brightness(0.88) drop-shadow(0 16px 22px rgba(0,0,0,0.45))"}`,
              pointerEvents: nhin ? "auto" : "none",
            }}
          >
            <Image src={asset(m.src)} alt="" width={720} height={720} quality={75} sizes="30vw" priority={i < 2} className="relative h-auto w-full" aria-hidden="true" />
            {chinh && (
              <>
                {/* phản chiếu mờ trên mặt bệ */}
                <Image src={asset(m.src)} alt="" width={720} height={720} quality={40} sizes="20vw" className="hc-phan-chieu absolute left-0 top-[92%] h-auto w-full" aria-hidden="true" />
                {/* vệt sáng champagne quét qua cạnh nhôm (chỉ vẽ trong hình mẫu) */}
                <span
                  className="hc-vet-sang pointer-events-none absolute inset-0"
                  style={{ WebkitMaskImage: `url(${asset(m.src)})`, maskImage: `url(${asset(m.src)})` }}
                  aria-hidden="true"
                />
              </>
            )}
          </button>
        );
      })}
      {/* chú thích kiểu bản vẽ */}
      <div className="absolute inset-x-0 bottom-0 z-40 flex items-end justify-between gap-4 border-t border-white/15 pt-3 text-white/70">
        <div aria-live="polite">
          <p className="text-[13px] font-medium tracking-[0.02em] text-accent">FIG. {String(dang + 1).padStart(2, "0")}</p>
          <p className="mt-1 text-[13px] font-medium tracking-[0.02em] text-white">
            {mau[dang].hang} · {mau[dang].ma}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[12px] font-medium tabular-nums tracking-[0.14em]">
            {String(dang + 1).padStart(2, "0")} <i className="mx-1 inline-block h-px w-5 bg-white/40 align-middle" /> {String(n).padStart(2, "0")}
          </span>
          <span className="flex gap-1.5" aria-hidden="true">
            {mau.map((m, i) => (
              <i key={m.src} className={`h-1.5 rounded-full transition-colors duration-500 ${i === dang ? "w-5 bg-accent" : "w-1.5 bg-white/30"}`} />
            ))}
          </span>
        </div>
      </div>
    </div>
  );
}

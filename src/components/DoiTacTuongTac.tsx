"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { LeadForm } from "./LeadForm";
import { asset } from "@/lib/asset";
import { NHOM_DOI_TAC, type NhomDoiTac } from "@/lib/doi-tac";
import { L } from "@/lib/lang";

/**
 * Chọn nhóm đối tác (đại lý, nhà thầu, kiến trúc sư) và đăng ký hợp tác. Hai khối dùng chung nhóm đang chọn qua sự kiện
 * "winduca-doitac" và hash trên địa chỉ (#dealer, #contractor, #architect), để các link menu mở đúng nhóm.
 */
const SU_KIEN = "winduca-doitac";

function docHash(): NhomDoiTac["id"] | null {
  const h = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
  return NHOM_DOI_TAC.find((n) => n.id === h)?.id ?? null;
}

function useNhom(): [NhomDoiTac["id"], (id: NhomDoiTac["id"]) => void] {
  const [id, setId] = useState<NhomDoiTac["id"]>("dealer");

  useEffect(() => {
    const t = setTimeout(() => {
      const h = docHash();
      if (h) setId(h);
    }, 0);
    const khiDoi = (e: Event) => setId((e as CustomEvent<NhomDoiTac["id"]>).detail);
    const khiHash = () => {
      const h = docHash();
      if (h) setId(h);
    };
    window.addEventListener(SU_KIEN, khiDoi);
    window.addEventListener("hashchange", khiHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener(SU_KIEN, khiDoi);
      window.removeEventListener("hashchange", khiHash);
    };
  }, []);

  const chon = (n: NhomDoiTac["id"]) => {
    setId(n);
    window.dispatchEvent(new CustomEvent(SU_KIEN, { detail: n }));
  };
  return [id, chon];
}

function Cot({ tieuDe, ds }: { tieuDe: string; ds: string[] }) {
  return (
    <div>
      <p className="nhan-muc text-accent">{tieuDe}</p>
      <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-than-chi/80">
        {ds.map((x) => (
          <li key={x} className="flex items-start gap-2">
            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
            <span>{x}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Vị trí cắt ảnh banner để giữ phần chính của ảnh (bắt tay, cần cẩu, bàn vẽ). */
const VI_TRI_ANH: Record<string, string> = { dealer: "50% 78%", contractor: "50% 32%", architect: "50% 58%" };

export function ChonNhomDoiTac() {
  const [id, chon] = useNhom();
  const n = NHOM_DOI_TAC.find((x) => x.id === id) ?? NHOM_DOI_TAC[0];

  return (
    <div className="grid gap-4 lg:grid-cols-[0.75fr_1.7fr] lg:gap-8">
      <div role="tablist" aria-label={L("Nhóm đối tác", "Partner groups")} className="flex snap-x gap-3 overflow-x-auto pb-1 [scrollbar-width:none] lg:grid lg:grid-rows-3 lg:gap-4 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
        {NHOM_DOI_TAC.map((x, k) => {
          const dang = id === x.id;
          return (
            <button
              key={x.id}
              id={`tab-${x.id}`}
              type="button"
              role="tab"
              aria-selected={dang}
              aria-controls={x.id}
              onClick={() => chon(x.id)}
              className={`group relative isolate flex min-h-[88px] w-[78%] shrink-0 snap-start items-center gap-4 overflow-hidden rounded-[14px] border p-5 text-left shadow-[0_6px_22px_rgba(15,17,21,0.05)] transition-[border-color,box-shadow,transform] duration-500 sm:w-[46%] lg:w-full ${
                dang ? "border-accent lg:translate-x-1" : "border-than-chi/15 bg-white hover:border-than-chi/40"
              }`}
            >
              {/* lớp màu trượt từ trái sang khi được chọn */}
              <span
                className={`absolute inset-0 -z-10 origin-left bg-than-chi transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${dang ? "scale-x-100" : "scale-x-0"}`}
                aria-hidden="true"
              />
              <span className={`text-[2rem] font-light leading-none transition-colors duration-500 ${dang ? "text-white/90" : "text-than-chi/30 group-hover:text-accent"}`}>{String(k + 1).padStart(2, "0")}</span>
              <span className="min-w-0">
                <span className={`block text-[13px] font-medium tracking-[0.02em] transition-colors duration-500 ${dang ? "text-white/80" : "text-accent"}`}>{x.en}</span>
                <span className={`mt-1 block text-[16px] font-semibold leading-snug transition-colors duration-500 ${dang ? "text-white" : "text-than-chi"}`}>{x.ten}</span>
              </span>
              <span className={`ml-auto hidden shrink-0 transition-[opacity,transform,color] duration-500 sm:block ${dang ? "translate-x-0 text-white opacity-100" : "-translate-x-2 text-accent opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} aria-hidden="true">
                →
              </span>
            </button>
          );
        })}
      </div>

      <div id={n.id} role="tabpanel" aria-labelledby={`tab-${n.id}`} className="dau-goc overflow-hidden rounded-[6px] border border-than-chi/10 bg-white">
        <div className="relative h-[clamp(110px,17svh,160px)] bg-than-chi">
          <Image key={n.anh} src={asset(n.anh)} alt={n.ten} fill quality={60} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" style={{ objectPosition: VI_TRI_ANH[n.id] ?? "50% 50%" }} priority />
          <div className="absolute inset-0 bg-than-chi/55" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
            <p className="text-[13px] font-medium tracking-[0.02em] text-accent">{n.en}</p>
            <h3 className="mt-1 text-xl font-semibold md:text-2xl">{n.ten}</h3>
          </div>
        </div>
        <div className="p-5 md:p-6">
          <p className="max-w-2xl text-[15px] leading-relaxed text-than-chi/75">{n.tomTat}</p>
          <div className="mt-4 grid gap-5 md:grid-cols-3">
            <Cot tieuDe={L("Quyền lợi", "Benefits")} ds={n.quyenLoi} />
            <Cot tieuDe={L("Hỗ trợ kỹ thuật", "Technical support")} ds={n.kyThuat} />
            <Cot tieuDe={L("Tài liệu", "Documents")} ds={n.taiLieu} />
          </div>
          <a href="#dang-ky-tham-quan" className="nut nut-chinh mt-5">
            {L("Đăng ký hợp tác nhóm này", "Apply to partner as this group")}
          </a>
        </div>
      </div>
    </div>
  );
}

export function DangKyDoiTac() {
  const [id, chon] = useNhom();
  const n = NHOM_DOI_TAC.find((x) => x.id === id) ?? NHOM_DOI_TAC[0];

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.5fr] lg:gap-12">
      <div>
        <p className="nhan-muc text-accent">{L("Đăng ký hợp tác", "Partner sign-up")}</p>
        <h2 className="mt-3 text-[clamp(1.625rem,2.6vw,2.4rem)] font-light leading-[1.15] tracking-[-0.01em]">
          {L("Để lại thông tin, ", "Leave your details, ")}<span className="font-semibold">{L("chúng tôi liên hệ lại.", "we will get back to you.")}</span>
        </h2>
        <p className="mt-3 text-sm text-white/70">{L("Chọn nhóm của bạn. Chúng tôi không hỏi ngân sách.", "Choose your group. We do not ask about budget.")}</p>
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label={L("Nhóm hợp tác", "Partner group")}>
          {NHOM_DOI_TAC.map((x) => (
            <button
              key={x.id}
              type="button"
              role="radio"
              aria-checked={id === x.id}
              onClick={() => chon(x.id)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-xs font-semibold transition-colors ${id === x.id ? "border-accent bg-accent text-white" : "border-white/30 text-white/80 hover:border-accent"}`}
            >
              {x.ten.split(L(" và ", " and "))[0]}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-[6px] bg-nga p-5 text-than-chi md:p-6">
        <LeadForm key={n.id} loai="lien-he" tone="sang" cot={3} ghiChuMacDinh={L(`Đăng ký hợp tác, nhóm: ${n.ten}.`, `Partner sign-up, group: ${n.ten}.`)} />
      </div>
    </div>
  );
}

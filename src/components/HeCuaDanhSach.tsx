"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { asset } from "@/lib/asset";
import { BUOC, BuocDacDiem, BuocHang, BuocLoai, BuocSoSanh, KhungBuoc, ThanhBuoc } from "./HeCuaCacBuoc";
import { anhCongTrinh } from "@/lib/he-cua-cong-trinh";
import { HE_CUA_DS, TEN_HANG, TEN_HE, TEN_KET_CAU, TEN_TAG, type HeCua, type Hang } from "@/lib/he-cua-du-lieu";
import { phimNhomChon } from "@/lib/phim";
import { L } from "@/lib/lang";
import { HOTLINE, HOTLINE_TEL } from "@/lib/site";

/**
 * Danh sách hệ cửa dựng lại theo trang hệ cửa của Winboss (11/11/2026):
 * tab theo hãng có đếm, ô tìm kiếm, lọc thả xuống chọn nhiều (Hệ thống · Kết cấu · Chức năng), thẻ có ô chọn so sánh,
 * phân trang 12/8/4, thanh so sánh tối đa 3 hệ, hộp chi tiết có thư viện ảnh, đồng bộ bộ lọc lên địa chỉ trang.
 */
type Loc = { b: Hang | ""; k: string[]; f: string[]; h: string[]; q: string; p: number };
const LOC_RONG: Loc = { b: "", k: [], f: [], h: [], q: "", p: 1 };

/** Tên ngắn của loại hệ trong bộ lọc và bản tóm tắt (khóa: w d s l f v, khớp tham số URL ?h=). */
const TEN_LOAI: Record<string, string> = {
  w: L("Cửa sổ", "Window"),
  d: L("Cửa đi", "Hinged door"),
  s: L("Trượt", "Sliding"),
  l: L("Nâng trượt", "Lift & slide"),
  f: L("Xếp gấp", "Folding"),
  v: L("Vách kính", "Glass wall"),
};

const TAB_HANG: { id: Hang | ""; ten: string }[] = [
  { id: "", ten: L("Tất cả", "All") },
  { id: "n", ten: TEN_HANG.n },
  { id: "x", ten: TEN_HANG.x },
];
const NHOM_LOC = [
  { k: "h", ten: L("Hệ thống", "System"), o: [["w", TEN_LOAI.w], ["d", TEN_LOAI.d], ["s", TEN_LOAI.s], ["l", TEN_LOAI.l], ["f", TEN_LOAI.f], ["v", TEN_LOAI.v]] },
] as const;

/* ---------- Lọc và định dạng số liệu (theo logic của trang gốc) ---------- */
function khop(r: HeCua, l: Loc, boQuaHang = false) {
  if (!boQuaHang && l.b && r.hang !== l.b) return false;
  if (l.k.length && !l.k.some((k) => r.ketCau === k || r.ketCau === "tn")) return false;
  if (l.f.length && !l.f.some((f) => r.tags.includes(f))) return false;
  if (l.h.length && !l.h.some((h) => r.he.includes(h))) return false;
  if (l.q) {
    const t = `${TEN_HANG[r.hang]} ${r.ma} ${r.loai}`.toLowerCase();
    if (!t.includes(l.q.toLowerCase())) return false;
  }
  return true;
}
const so = (s: string) => (s.replace(/\([^)]*\)/g, "").match(/\d+[.,]\d+|\d+/g) ?? []) as string[];
function uVal(r: HeCua) {
  const s = r.u;
  if (!s) return "";
  if (s.startsWith("≥")) return s;
  const m = so(s);
  if (!m.length) return "";
  if (m.length === 1) return m[0];
  const a = [...m].sort((x, y) => parseFloat(x.replace(",", ".")) - parseFloat(y.replace(",", ".")));
  return a[0] === a[a.length - 1] ? a[0] : `${a[0]}–${a[a.length - 1]}`;
}
function dbVal(r: HeCua) {
  const n = r.cachAm.replace(/\s*dB/i, "").trim();
  if (!n) return "";
  return /^đến /i.test(n) ? `≤ ${n.replace(/^đến /i, "")}` : n;
}
const tenHe = (r: HeCua) => r.he.split("").map((c) => TEN_HE[c]).filter(Boolean);

/* ---------- Hình minh họa khi chưa có ảnh ---------- */
function HinhMinhHoa({ he, lop = "" }: { he: string; lop?: string }) {
  const c = he.charAt(0);
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 240 200" className={lop} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef2f5" />
          <stop offset="1" stopColor="#b4c2cb" />
        </linearGradient>
      </defs>
      <ellipse cx="120" cy="188" rx="72" ry="5" fill="#000" opacity=".08" />
      {c === "s" || c === "l" ? (
        <>
          <rect x="28" y="164" width="184" height="8" rx="2" fill="#20242a" />
          <rect x="38" y="32" width="92" height="132" rx="3" fill="#20242a" />
          <rect x="46" y="40" width="76" height="116" fill={`url(#${id})`} />
          <rect x="110" y="42" width="92" height="122" rx="3" fill="#20242a" opacity=".94" />
          <rect x="118" y="50" width="76" height="106" fill={`url(#${id})`} />
          <path d={c === "l" ? "M120 22v12m-5-5 5-5 5 5M150 22v12m-5-5 5-5 5 5" : "M142 24h34m-8-6 8 6-8 6"} fill="none" stroke="#d6202f" strokeWidth="1.4" />
        </>
      ) : c === "f" ? (
        <>
          <polygon points="36,38 92,26 92,166 36,154" fill="#20242a" />
          <polygon points="92,26 148,38 148,154 92,166" fill="#3a4048" />
          <polygon points="148,38 204,26 204,166 148,154" fill="#20242a" />
          <polygon points="46,48 82,40 82,152 46,144" fill={`url(#${id})`} />
          <polygon points="158,48 194,40 194,152 158,144" fill={`url(#${id})`} />
        </>
      ) : c === "v" ? (
        <>
          <rect x="30" y="24" width="180" height="148" fill="#20242a" />
          {[0, 1, 2].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={36 + i * 58} y={30 + j * 72} width={52} height={66} fill={`url(#${id})`} />))}
        </>
      ) : c === "d" ? (
        <>
          <rect x="74" y="16" width="92" height="162" rx="3" fill="#20242a" />
          <rect x="86" y="28" width="68" height="138" fill={`url(#${id})`} />
          <path d="M86 28H132L86 74Z" fill="#fff" opacity=".45" />
          <rect x="146" y="98" width="5" height="30" rx="2.5" fill="#d6202f" />
        </>
      ) : (
        <>
          <rect x="50" y="26" width="140" height="146" rx="3" fill="#20242a" />
          <rect x="62" y="38" width="116" height="122" fill={`url(#${id})`} />
          <path d="M62 38H128L62 104Z" fill="#fff" opacity=".45" />
          <rect x="58" y="34" width="124" height="130" fill="none" stroke="#d6202f" strokeWidth="1" />
        </>
      )}
    </svg>
  );
}

/** Nền "sân khấu" sáng cho ảnh mẫu góc: chiếu sáng giữa, tối dần ra mép, như ảnh chụp trong studio. */
const SAN_KHAU = "bg-[radial-gradient(ellipse_at_50%_36%,#ffffff_0%,#f2f5f9_50%,#dfe5ee_100%)]";

/**
 * Hệ thống chú thích trên thẻ (12/11/2026): mỗi đặc điểm là một "huy hiệu" gồm biểu tượng + nhãn ngắn, có loại để tô sắc độ và
 * chú giải đầy đủ (title) khi rê chuột. Thứ tự ưu tiên: kết cấu, chống đột nhập, kính, rồi chức năng. Thẻ chỉ hiện tối đa
 * SO_CHU_THICH huy hiệu, phần dư gộp thành "+N" (đầy đủ nằm trong hộp chi tiết) để chiều cao các thẻ luôn gọn và đều.
 */
type LoaiCT = "nhiet" | "an-ninh" | "kinh" | "tien-ich" | "thong-minh";
type ChuThich = { loai: LoaiCT; nhan: string; day: string };
const SO_CHU_THICH = 3;
const NHAN_KET_CAU: Record<string, { nhan: string; day: string }> = {
  t: { nhan: L("Cầu cách nhiệt", "Thermal break"), day: L("Có cầu cách nhiệt", "With thermal break") },
  n: { nhan: L("Không cầu nhiệt", "No thermal break"), day: L("Không có cầu cách nhiệt", "Without thermal break") },
  tn: {
    nhan: L("Cầu nhiệt tùy chọn", "Optional thermal break"),
    day: L("Có cả hai phiên bản: có và không có cầu cách nhiệt", "Both versions: with and without thermal break"),
  },
};
const LOAI_TAG: Record<string, LoaiCT> = { cn: "nhiet", an: "an-ninh", de: "tien-ich", sm: "thong-minh" };
const NHAN_TAG: Record<string, string> = { cn: L("Cách nhiệt cao", "High insulation"), an: L("An ninh cao", "High security"), de: L("Dễ tiếp cận", "Accessible"), sm: L("Thông minh", "Smart") };

function chuThichThe(r: HeCua): ChuThich[] {
  const ds: ChuThich[] = [];
  if (r.ketCau && NHAN_KET_CAU[r.ketCau]) ds.push({ loai: "nhiet", ...NHAN_KET_CAU[r.ketCau] });
  const rc = /RC\d(?:\/RC\d)?/.exec(r.chongTrom)?.[0];
  if (rc) ds.push({ loai: "an-ninh", nhan: rc, day: L(`Chống đột nhập ${r.chongTrom}`, `Burglar resistance ${r.chongTrom}`) });
  const kinh = /^Kính áp dụng:\s*(.+)$/.exec(r.ghiChu.trim());
  if (kinh) ds.push({ loai: "kinh", nhan: L(`Kính ${kinh[1].replace(/\s*mm$/, "")}`, `Glass ${kinh[1].replace(/\s*mm$/, "")}`), day: L(`Độ dày kính áp dụng: ${kinh[1]}`, `Applicable glass thickness: ${kinh[1]}`) });
  for (const t of r.tags) {
    if (t === "an" && rc) continue; // đã có huy hiệu RC
    ds.push({ loai: LOAI_TAG[t], nhan: NHAN_TAG[t], day: TEN_TAG[t] });
  }
  return ds;
}

function BieuTuongCT({ loai }: { loai: LoaiCT }) {
  const chung = { viewBox: "0 0 24 24", width: 14, height: 14, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (loai === "an-ninh")
    return (
      <svg {...chung}>
        <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  if (loai === "kinh")
    return (
      <svg {...chung}>
        <rect x="4" y="3" width="16" height="18" rx="1.5" />
        <path d="M9 3v18M15 3v18" />
      </svg>
    );
  if (loai === "thong-minh")
    return (
      <svg {...chung}>
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    );
  if (loai === "tien-ich")
    return (
      <svg {...chung}>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12h8M12 8v8" />
      </svg>
    );
  return (
    <svg {...chung}>
      <path d="M12 3v11.5a3.5 3.5 0 1 1-3 0V3a1.5 1.5 0 0 1 3 0Z" />
    </svg>
  );
}

const MAU_CT: Record<LoaiCT, string> = {
  nhiet: "bg-[#eef1f5] text-[#374151] [&>svg]:text-[#6b7280]",
  "an-ninh": "bg-[#1b1d22] text-white [&>svg]:text-white/80",
  kinh: "bg-[#eef1f5] text-[#374151] [&>svg]:text-[#6b7280]",
  "tien-ich": "bg-[#eef1f5] text-[#374151] [&>svg]:text-[#6b7280]",
  "thong-minh": "bg-accent/10 text-accent-dam [&>svg]:text-accent",
};

function HangChuThich({ r }: { r: HeCua }) {
  const ds = chuThichThe(r);
  const hien = ds.slice(0, SO_CHU_THICH);
  const du = ds.slice(SO_CHU_THICH);
  return (
    <ul className="mt-3 flex flex-wrap content-start gap-1.5" aria-label={L("Chú thích đặc điểm", "Feature labels")}>
      {hien.map((c) => (
        <li key={c.nhan} title={c.day} className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium leading-none ${MAU_CT[c.loai]}`}>
          <BieuTuongCT loai={c.loai} />
          <span className="sr-only">{c.day}. </span>
          <span aria-hidden="true">{c.nhan}</span>
        </li>
      ))}
      {du.length > 0 && (
        <li title={du.map((c) => c.day).join("; ")} className="inline-flex h-7 items-center rounded-full border border-dashed border-[#c3cad4] px-2.5 text-[12px] font-medium leading-none text-[#4b5563]">
          +{du.length}
        </li>
      )}
    </ul>
  );
}

/** Ảnh chụp (tệp có hậu tố -p<số>) phủ kín khung; ảnh render tách nền đã chuẩn hóa vuông, hiện vừa khung và có bóng dưới chân. */
const laAnhChup = (u: string) => /-p\d\.webp$/.test(u);

function AnhThe({ r, lopMau = "" }: { r: HeCua; lopMau?: string }) {
  const ten = `${TEN_HANG[r.hang]} ${r.ma}`;
  const c = r.anh.c;
  const sizes = "(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw";
  if (c[0]) {
    const chup = laAnhChup(c[0]);
    const lop = chup ? "object-cover" : "object-contain px-[10%] pb-[10%] pt-[13%]";
    return (
      <>
        {!chup && <span className="pointer-events-none absolute bottom-[11%] left-1/2 h-4 w-[40%] -translate-x-1/2 rounded-full bg-[#0f1115]/15 blur-md transition-all duration-500 group-hover:w-[46%] group-hover:bg-[#0f1115]/20" aria-hidden="true" />}
        <Image src={asset(c[0])} alt={L(`Mẫu góc ${ten}`, `Corner sample ${ten}`)} fill quality={75} sizes={sizes} className={`${lop} transition-all duration-500 ${c[1] ? "group-hover:opacity-0" : ""} ${lopMau}`} />
        {c[1] && <Image src={asset(c[1])} alt="" fill quality={75} sizes={sizes} className={`${lop} opacity-0 transition-all duration-500 group-hover:opacity-100 ${lopMau}`} aria-hidden="true" />}
      </>
    );
  }
  if (r.anh.d[0]) return <Image src={asset(r.anh.d[0])} alt={L(`Bản vẽ mặt cắt ${ten}`, `Cross-section drawing ${ten}`)} fill quality={75} sizes={sizes} className={`object-contain p-4 opacity-80 invert ${lopMau}`} />;
  return <HinhMinhHoa he={r.he} lop="h-[78%] w-[56%]" />;
}

/* ---------- Cổng: đưa phần tử cố định ra <body> (thẻ bao ngoài có backdrop-filter nên "fixed" sẽ tính sai) ---------- */
const khongDangKy = () => () => {};

function Cong({ children }: { children: ReactNode }) {
  const sanSang = useSyncExternalStore(khongDangKy, () => true, () => false);
  return sanSang ? createPortal(children, document.body) : null;
}

/* ---------- Hộp thoại dùng chung: giữ focus, Esc đóng, trả focus ---------- */
function HopThoai({ dong, tieuDe, rong = true, duoi = false, children }: { dong: () => void; tieuDe: string; rong?: boolean; duoi?: boolean; children: ReactNode }) {
  const hop = useRef<HTMLDivElement>(null);
  const nutDong = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const truoc = document.activeElement as HTMLElement | null;
    const cu = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nutDong.current?.focus();
    const phim = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.getElementById("zoom-he-cua")) return;
        return dong();
      }
      if (e.key !== "Tab" || !hop.current) return;
      const ds = Array.from(hop.current.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])")).filter((x) => !x.hasAttribute("disabled") && x.offsetParent !== null);
      if (!ds.length) return;
      const dau = ds[0];
      const cuoi = ds[ds.length - 1];
      if (e.shiftKey && document.activeElement === dau) {
        e.preventDefault();
        cuoi.focus();
      } else if (!e.shiftKey && document.activeElement === cuoi) {
        e.preventDefault();
        dau.focus();
      }
    };
    window.addEventListener("keydown", phim);
    return () => {
      window.removeEventListener("keydown", phim);
      document.body.style.overflow = cu;
      truoc?.focus();
    };
  }, [dong]);
  return (
    <div className={`fixed inset-0 z-[70] flex justify-center bg-[#0a0c0f]/70 backdrop-blur-[2px] ${duoi ? "items-end p-0" : "items-center p-4"}`} onClick={dong}>
      <div
        ref={hop}
        role="dialog"
        aria-modal="true"
        aria-label={tieuDe}
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full overflow-auto bg-white ${duoi ? "max-h-[85svh] rounded-b-none rounded-t-[22px]" : "max-h-[90svh] rounded-[22px]"} ${rong ? "max-w-[1120px] md:grid md:h-[min(620px,90svh)] md:grid-cols-[6fr_5fr] md:overflow-hidden" : "max-w-[860px]"}`}
      >
        <button ref={nutDong} type="button" onClick={dong} aria-label={L("Đóng", "Close")} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-3xl leading-none text-[#697280] hover:text-than-chi">
          <span aria-hidden="true">×</span>
        </button>
        {children}
      </div>
    </div>
  );
}

const NHAN_NHO = "text-[12px] font-bold uppercase tracking-[0.14em] text-[#697280]";

const KHONG_CONG_BO = L("Hãng chưa công bố", "Not published by the manufacturer");
const KHONG_AP_DUNG = L("Không áp dụng", "Not applicable");

/** Giá trị hiển thị cho một chỉ số: rỗng thì null, "N/A" thì "Không áp dụng". */
function giaTri(v: string): string | null {
  const t = v.trim();
  if (!t) return null;
  if (/^n\/?a$/i.test(t)) return KHONG_AP_DUNG;
  return t;
}

/**
 * Bảng chỉ số kỹ thuật theo thứ tự ưu tiên (12/11/2026): ba chỉ số chính cho quyết định chọn hệ (U-value, Cách âm, Kín nước)
 * rồi ba chỉ số bổ sung (Kín khí, Chịu gió, Chống đột nhập). Chỉ số hãng chưa công bố vẫn hiện đủ khung và ghi rõ, không bịa số.
 */
function chiSoKyThuat(r: HeCua) {
  const chinh = [
    { nhan: "U-value", mota: L("Độ truyền nhiệt", "Heat transmittance"), gt: giaTri(uVal(r)), dv: "W/m²K" },
    { nhan: L("Cách âm", "Sound insulation"), mota: L("Giảm tiếng ồn", "Noise reduction"), gt: giaTri(dbVal(r)), dv: "dB" },
    { nhan: L("Kín nước", "Watertightness"), mota: L("Chịu áp lực nước", "Water-pressure resistance"), gt: giaTri(r.kinNuoc), dv: "" },
  ];
  const them = [
    { nhan: L("Kín khí", "Air permeability"), gt: giaTri(r.kinKhi) },
    { nhan: L("Chịu gió", "Wind resistance"), gt: giaTri(r.chiuGio) },
    { nhan: L("Chống đột nhập", "Burglar resistance"), gt: giaTri(r.chongTrom) },
  ];
  const co = [...chinh, ...them].filter((x) => x.gt && x.gt !== KHONG_AP_DUNG).length;
  return { chinh, them, co };
}

function DiemDuLieu({ co }: { co: number }) {
  return (
    <p className="flex items-center gap-3 text-[12.5px] text-[#697280]">
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <i key={i} className={`h-1.5 w-5 rounded-full ${i < co ? "bg-accent" : "bg-[#dfe3e9]"}`} />
        ))}
      </span>
      <span className="whitespace-nowrap">{co}/6 {L("do hãng công bố", "published by the manufacturer")}</span>
    </p>
  );
}

/** Tên ba tab ảnh của hộp chi tiết; cũng là khóa so sánh (tenTab === ...), nên chỉ định nghĩa một lần. */
const TAB_MAU_GOC = L("Mẫu góc", "Corner sample");
const TAB_BAN_VE = L("Bản vẽ 2D", "2D drawing");
const TAB_CONG_TRINH = L("Công trình", "Projects");

type TheoDoi = { truoc: (() => void) | null; sau: (() => void) | null; viTri: string };

function CuaSoChiTiet({ r, dong, dieuHuong, dangSoSanh, doiSoSanh }: { r: HeCua; dong: () => void; dieuHuong: TheoDoi; dangSoSanh: boolean; doiSoSanh: () => void }) {
  const ctr = anhCongTrinh(r);
  const loai: [string, string[]][] = [
    [TAB_MAU_GOC, r.anh.c],
    [TAB_BAN_VE, r.anh.d],
    [TAB_CONG_TRINH, ctr.map((x) => x.src)],
  ];
  const co = loai.filter(([, l]) => l.length > 0);
  const [tab, setTab] = useState(0);
  const [k, setK] = useState(0);
  const [phong, setPhong] = useState(false);
  const khung = useRef<HTMLDivElement>(null);
  const ten = `${TEN_HANG[r.hang]} ${r.ma}`;
  const tenTab = co[tab]?.[0];
  const laBanVe = tenTab === TAB_BAN_VE;
  const laCongTrinh = tenTab === TAB_CONG_TRINH;
  const anhDang = co[tab]?.[1][k];
  const thongTin = laCongTrinh ? ctr[k] : null;
  const cs = chiSoKyThuat(r);
  const chuThich = chuThichThe(r);

  useEffect(() => {
    if (!phong) return;
    const phim = (e: KeyboardEvent) => e.key === "Escape" && setPhong(false);
    window.addEventListener("keydown", phim, true);
    return () => window.removeEventListener("keydown", phim, true);
  }, [phong]);

  // phím mũi tên: sang hệ trước/sau trong danh sách đang lọc
  const { truoc, sau } = dieuHuong;
  useEffect(() => {
    const phim = (e: KeyboardEvent) => {
      if (phong) return;
      const t = e.target as HTMLElement | null;
      if (t && /^(input|textarea|select)$/i.test(t.tagName)) return;
      if (e.key === "ArrowRight" && sau) sau();
      if (e.key === "ArrowLeft" && truoc) truoc();
    };
    window.addEventListener("keydown", phim);
    return () => window.removeEventListener("keydown", phim);
  }, [truoc, sau, phong]);

  // ánh sáng đỏ và độ nghiêng nhẹ theo chuột (chỉ chuột; tắt khi giảm chuyển động)
  function theoChuot(e: React.PointerEvent<HTMLDivElement>) {
    const el = khung.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((x - 0.5) * 5).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((0.5 - y) * 4).toFixed(2)}deg`);
  }
  function roiChuot() {
    const el = khung.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <HopThoai dong={dong} tieuDe={`${ten}, ${r.loai}`}>
      {/* ---------- KHUNG HÌNH ---------- */}
      <div
        ref={khung}
        onPointerMove={theoChuot}
        onPointerLeave={roiChuot}
        className="relative flex min-h-[320px] flex-col bg-[#0c0d10] [--gx:50%] [--gy:38%] [--rx:0deg] [--ry:0deg] md:h-full md:min-h-0"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--gx)_var(--gy),rgba(227,25,55,0.26),transparent_62%)] transition-[background] duration-300" aria-hidden="true" />
        <div className="luoi-ban-ve-toi pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <i className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-white/40" aria-hidden="true" />
        <i className="pointer-events-none absolute bottom-4 right-4 hidden h-5 w-5 border-b border-r border-white/40 md:block" aria-hidden="true" />

        {/* thanh trên: hãng + điều hướng giữa các hệ */}
        <div className="relative z-10 flex items-center justify-between gap-3 pl-5 pr-16 pt-5 md:pr-5">
          <span className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-white/75">
            <i className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            {TEN_HANG[r.hang]}
          </span>
          <div className="flex items-center gap-1.5 text-white/80">
            <span className="mr-1 text-[12px] tabular-nums tracking-[0.12em]" aria-live="polite">
              {dieuHuong.viTri}
            </span>
            {[
              { ten: L("Hệ trước", "Previous system"), ham: truoc, d: "m15 6-6 6 6 6" },
              { ten: L("Hệ sau", "Next system"), ham: sau, d: "m9 6 6 6-6 6" },
            ].map((n) => (
              <button
                key={n.ten}
                type="button"
                aria-label={n.ten}
                disabled={!n.ham}
                onClick={() => n.ham?.()}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white/60 hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={n.d} />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {anhDang ? (
          <>
            <button type="button" onClick={() => setPhong(true)} aria-label={L("Phóng to ảnh", "Zoom in")} className="relative z-10 mx-5 mt-2 block h-[clamp(240px,46svh,470px)] shrink-0 cursor-zoom-in md:h-auto md:min-h-0 md:flex-1 md:shrink [perspective:900px]">
              <span className="relative block h-full w-full transition-transform duration-300 ease-out [transform:rotateY(var(--rx))_rotateX(var(--ry))]">
                {laCongTrinh ? (
                  <Image key={anhDang} src={anhDang.startsWith("http") ? anhDang : asset(anhDang)} alt={L(`Công trình dùng hệ cửa ${TEN_HANG[r.hang]}`, `Project using the ${TEN_HANG[r.hang]} door system`)} fill quality={75} sizes="(min-width: 768px) 50vw, 92vw" unoptimized className="anh-doi rounded-[10px] object-cover" />
                ) : (
                  <Image key={anhDang} src={asset(anhDang)} alt={`${tenTab} ${ten}`} fill quality={75} sizes="(min-width: 768px) 50vw, 92vw" className={`anh-doi object-contain ${laBanVe ? "p-3 drop-shadow-[0_0_14px_rgba(230,235,244,0.18)]" : "drop-shadow-[0_26px_30px_rgba(0,0,0,0.55)]"}`} />
                )}
              </span>
            </button>
            {thongTin && (
              <p className="relative z-10 mx-5 mt-2 text-[12px] leading-snug text-white/70">
                {thongTin.chuThich} · {thongTin.dungMa ? L("Dự án có dùng hệ này theo hãng", "Project that uses this system, per the manufacturer") : L("Công trình tiêu biểu của hãng", "Featured project of the manufacturer")} · {L("Nguồn", "Source")}:{" "}
                <a href={thongTin.nguon} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                  {thongTin.tenNguon}
                </a>
              </p>
            )}
            <div className="relative z-10 mt-auto flex flex-col items-center gap-2 px-5 pb-4 pt-2 md:flex-row md:justify-between md:gap-4">
              {co.length > 1 && (
                <div role="tablist" aria-label={L("Loại hình", "Image type")} className="flex flex-wrap justify-center gap-2">
                  {co.map(([t, l], i) => (
                    <button
                      key={t}
                      type="button"
                      role="tab"
                      aria-selected={tab === i}
                      onClick={() => {
                        setTab(i);
                        setK(0);
                      }}
                      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors ${tab === i ? "border-white bg-white font-bold text-than-chi" : "border-white/25 text-white/80 hover:border-white"}`}
                    >
                      {t}
                      <span className={`text-[12px] tabular-nums ${tab === i ? "text-than-chi/60" : "text-white/50"}`}>{l.length}</span>
                    </button>
                  ))}
                </div>
              )}
              {co[tab][1].length > 1 && (
                <ul className="flex flex-wrap justify-center gap-1.5" aria-label={L("Chọn hình", "Choose an image")}>
                  {co[tab][1].map((u, i) => (
                    <li key={u}>
                      <button type="button" onClick={() => setK(i)} aria-label={L(`Hình ${i + 1}`, `Image ${i + 1}`)} aria-current={i === k} className={`relative h-11 w-14 overflow-hidden rounded-[8px] border bg-white/[0.06] transition-colors ${i === k ? "border-accent" : "border-white/20 hover:border-white/50"}`}>
                        <Image src={u.startsWith("http") ? u : asset(u)} alt="" fill quality={60} sizes="56px" unoptimized={u.startsWith("http")} className={laCongTrinh ? "object-cover" : "object-contain p-1"} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        ) : (
          <div className="relative z-10 flex flex-1 items-center justify-center">
            <HinhMinhHoa he={r.he} lop="mt-6 h-[78%] w-[70%] max-h-[300px]" />
          </div>
        )}
        {phong && anhDang && (
          <div id="zoom-he-cua" role="dialog" aria-modal="true" aria-label={L("Ảnh phóng to", "Enlarged image")} className={`fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center p-4 ${laBanVe ? "bg-[#0c0d10]" : "bg-white"}`} onClick={() => setPhong(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={anhDang.startsWith("http") ? anhDang : asset(anhDang)} alt={`${tenTab} ${ten}`} className="max-h-full max-w-full object-contain" />
            <button type="button" autoFocus aria-label={L("Đóng ảnh phóng to", "Close enlarged image")} className={`absolute right-4 top-3 flex h-11 w-11 items-center justify-center text-4xl ${laBanVe ? "text-white" : "text-than-chi"}`}>
              <span aria-hidden="true">×</span>
            </button>
          </div>
        )}
      </div>

      {/* ---------- THÔNG TIN (gọn, vừa một khung hình) ---------- */}
      <div className="flex min-h-0 flex-col p-5 md:p-7">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-accent-text">{tenHe(r).join(" / ")}</p>
        <h3 className="mt-1.5 text-[clamp(1.6rem,2.6vw,2.1rem)] font-light leading-[1.1] tracking-[-0.02em]">{r.ma}</h3>
        <p className="mt-1 truncate text-[14px] text-[#697280]">
          {r.loai}
          {r.ketCau && ` · ${TEN_KET_CAU[r.ketCau]}`}
        </p>
        {chuThich.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label={L("Chú thích đặc điểm", "Feature labels")}>
            {chuThich.slice(0, 3).map((c) => (
              <li key={c.nhan} title={c.day} className={`inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium leading-none ${MAU_CT[c.loai]}`}>
                <BieuTuongCT loai={c.loai} />
                <span className="sr-only">{c.day}. </span>
                <span aria-hidden="true">{c.nhan}</span>
              </li>
            ))}
            {chuThich.length > 3 && (
              <li title={chuThich.slice(3).map((c) => c.day).join("; ")} className="inline-flex h-7 items-center rounded-full border border-dashed border-[#c3cad4] px-2.5 text-[12px] font-medium leading-none text-[#4b5563]">
                +{chuThich.length - 3}
              </li>
            )}
          </ul>
        )}

        {/* sáu chỉ số trong một bảng: hàng trên là ba chỉ số chính, hàng dưới là ba chỉ số bổ sung */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <h4 className={`${NHAN_NHO} whitespace-nowrap`}>{L("Thông số kỹ thuật", "Technical specifications")}</h4>
          <DiemDuLieu co={cs.co} />
        </div>
        <dl className="mt-2 grid grid-cols-3 overflow-hidden rounded-[14px] border border-[#e3e7ec] bg-[linear-gradient(180deg,#fff,#f7f8fa)]">
          {cs.chinh.map((c) => (
            <div key={c.nhan} className="border-r border-[#e3e7ec] px-3.5 py-3.5 last:border-r-0">
              <dt className={NHAN_NHO}>{c.nhan}</dt>
              <dd className="mt-1">
                {c.gt ? (
                  <span className="block whitespace-nowrap text-[clamp(1.05rem,5vw,1.25rem)] font-light leading-tight tracking-[-0.02em] md:text-[1.9rem]">
                    {c.gt}
                    {c.dv && c.gt !== KHONG_AP_DUNG && <small className="ml-1 text-[12px] text-[#697280]">{c.dv}</small>}
                  </span>
                ) : (
                  <span className="block text-[12.5px] leading-snug text-[#8a93a0]">{KHONG_CONG_BO}</span>
                )}
              </dd>
            </div>
          ))}
          {cs.them.map((c) => (
            <div key={c.nhan} className="border-r border-t border-[#e3e7ec] px-3.5 py-3 last:border-r-0">
              <dt className={NHAN_NHO}>{c.nhan}</dt>
              <dd className={`mt-1 text-[14px] leading-snug ${c.gt ? "font-medium" : "text-[#8a93a0]"}`}>{c.gt ?? KHONG_CONG_BO}</dd>
            </div>
          ))}
        </dl>
        {r.ghiChu && <p className="mt-2 line-clamp-2 text-[13px] leading-snug text-[#4b5563]">{r.ghiChu}</p>}

        <p className="mt-2.5 text-[12px] leading-snug text-[#697280]">
          {r.them ? L("Tài liệu hãng cung cấp", "Manufacturer-supplied documentation") : L("Số liệu do hãng công bố", "Figures published by the manufacturer")}
          {L(", mang tính tham khảo; liên hệ để được xác nhận theo cấu hình công trình.", ", for reference only; contact us to confirm for your project configuration.")}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-4">
          <Link href="/lien-he" className="nut nut-chinh">
            {L("Nhận tư vấn", "Get a consultation")}
          </Link>
          <button type="button" onClick={doiSoSanh} aria-pressed={dangSoSanh} className={`nut ${dangSoSanh ? "nut-dac" : "nut-vien-sang"}`}>
            {dangSoSanh ? L("Đã thêm so sánh", "Added to comparison") : L("So sánh", "Compare")}
          </button>
          <a href={HOTLINE_TEL} aria-label={L(`Gọi ${HOTLINE}`, `Call ${HOTLINE}`)} className="nut nut-vien-sang !px-4">
            {L("Gọi", "Call")}
          </a>
        </div>
      </div>
    </HopThoai>
  );
}

function CuaSoSoSanh({ ds, dong }: { ds: HeCua[]; dong: () => void }) {
  const dong6: [string, (r: HeCua) => string][] = [
    ["U-value (W/m²K)", (r) => r.u],
    [L("Kín khí", "Air permeability"), (r) => r.kinKhi],
    [L("Cách âm", "Sound insulation"), (r) => r.cachAm],
    [L("Kín nước", "Watertightness"), (r) => r.kinNuoc],
    [L("Chịu gió", "Wind resistance"), (r) => r.chiuGio],
    [L("Chống đột nhập", "Burglar resistance"), (r) => r.chongTrom],
  ];
  return (
    <HopThoai dong={dong} tieuDe={L("So sánh các hệ đã chọn", "Compare selected systems")} rong={false}>
      <div className="p-6 md:p-9">
        <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-accent-text">{L("So sánh", "Compare")}</p>
        <h3 className="mt-2.5 text-[clamp(1.75rem,3vw,2.125rem)] font-light leading-[1.15] tracking-[-0.02em]">{L("Các hệ đã chọn", "Selected systems")}</h3>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr>
                <th scope="col" className="p-3 text-left font-light text-[#697280]">
                  <span className="sr-only">{L("Thông số", "Specification")}</span>
                </th>
                {ds.map((r) => (
                  <th key={r.id} scope="col" className="border-b border-[#e3e7ec] p-3 text-left font-bold">
                    <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#697280]">{TEN_HANG[r.hang]}</span>
                    {r.ma}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dong6
                .filter(([, f]) => ds.some((r) => f(r)))
                .map(([t, f]) => (
                  <tr key={t}>
                    <th scope="row" className="border-b border-[#e3e7ec] p-3 text-left font-light text-[#697280]">
                      {t}
                    </th>
                    {ds.map((r) => (
                      <td key={r.id} className="border-b border-[#e3e7ec] p-3 align-top font-light">
                        {f(r) || "—"}
                      </td>
                    ))}
                  </tr>
                ))}
              <tr>
                <th scope="row" className="border-b border-[#e3e7ec] p-3 text-left font-light text-[#697280]">
                  {L("Nhãn", "Labels")}
                </th>
                {ds.map((r) => (
                  <td key={r.id} className="border-b border-[#e3e7ec] p-3 align-top font-light">
                    {r.tags.length ? r.tags.map((t) => TEN_TAG[t]).join(" · ") : "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] leading-[1.75] text-[#697280]">
          {L(
            "Mọi số liệu do hãng công bố, điều kiện thử có thể khác nhau giữa các hệ. Liên hệ để được tư vấn theo công trình.",
            "All figures are published by the manufacturer, and test conditions may differ between systems. Contact us for advice on your project.",
          )}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/lien-he" className="nut nut-chinh">
            {L("Nhận tư vấn", "Get a consultation")}
          </Link>
          <a href={HOTLINE_TEL} className="nut nut-vien">
            {L("Gọi", "Call")} {HOTLINE}
          </a>
        </div>
      </div>
    </HopThoai>
  );
}

/* ---------- Địa chỉ trang → bộ lọc ---------- */
function docLoc(search: string): Loc {
  const p = new URLSearchParams(search);
  const ds = (k: string) => (p.get(k) ?? "").split(",").filter(Boolean);
  const b = p.get("b") as Hang | null;
  return { b: b && b in TEN_HANG ? b : "", k: ds("k"), f: ds("f"), h: ds("h"), q: p.get("q") ?? "", p: Math.max(1, Number(p.get("p")) || 1) };
}
function dangKyUrl(cb: () => void) {
  window.addEventListener("popstate", cb);
  return () => window.removeEventListener("popstate", cb);
}

/* ---------- Số thẻ mỗi trang theo cỡ màn hình: 12 / 8 / 4 ---------- */
function dangKyCo(cb: () => void) {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
}
const soThe = () => (window.innerWidth < 620 ? 4 : window.innerWidth < 850 ? 8 : 12);

function Chip({ bat, chon, children }: { bat: boolean; chon: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={bat} onClick={chon} className={`min-h-11 rounded-[8px] px-3 py-2 text-left text-[13px] ${bat ? "bg-accent font-bold text-white" : "text-[#e6e9ee] hover:bg-white/15"}`}>
      {children}
    </button>
  );
}

export function HeCuaDanhSach() {
  // Bộ lọc ban đầu đọc từ địa chỉ trang (link chia sẻ); sau khi người dùng chỉnh thì dùng bản chỉnh
  const search = useSyncExternalStore(dangKyUrl, () => window.location.search, () => "");
  const tuUrl = useMemo(() => docLoc(search), [search]);
  const [sua, setSua] = useState<Loc | null>(null);
  const loc = sua ?? tuUrl;
  const setLoc = useCallback((f: Loc | ((c: Loc) => Loc)) => setSua((c) => (typeof f === "function" ? f(c ?? tuUrl) : f)), [tuUrl]);
  const [cmp, setCmp] = useState<number[]>([]);
  const [mo, setMo] = useState<string>("");
  const [chiTiet, setChiTiet] = useState<HeCua | null>(null);
  const [soSanh, setSoSanh] = useState(false);
  const [tamLoc, setTamLoc] = useState(false);
  const [thongBao, setThongBao] = useState("");
  const [moChon, setMoChon] = useState(false);
  const [buoc, setBuoc] = useState(1);
  const dau = useRef<HTMLDivElement>(null);
  const idLoc = useId();
  const mot = useSyncExternalStore(dangKyCo, soThe, () => 12);

  // Ghi bộ lọc lên địa chỉ trang
  useEffect(() => {
    if (sua === null) return;
    const p = new URLSearchParams(window.location.search);
    for (const k of ["b", "k", "f", "h", "q", "p"]) p.delete(k);
    if (sua.b) p.set("b", sua.b);
    if (sua.k.length) p.set("k", sua.k.join(","));
    if (sua.f.length) p.set("f", sua.f.join(","));
    if (sua.h.length) p.set("h", sua.h.join(","));
    if (sua.q) p.set("q", sua.q);
    if (sua.p > 1) p.set("p", String(sua.p));
    const s = p.toString();
    window.history.replaceState(null, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
  }, [sua]);

  // Đóng danh sách thả xuống khi bấm ra ngoài hoặc nhấn Esc
  useEffect(() => {
    if (!mo) return;
    const ngoai = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-loc]")) setMo("");
    };
    const phim = (e: KeyboardEvent) => e.key === "Escape" && setMo("");
    document.addEventListener("mousedown", ngoai);
    document.addEventListener("keydown", phim);
    return () => {
      document.removeEventListener("mousedown", ngoai);
      document.removeEventListener("keydown", phim);
    };
  }, [mo]);

  const ketQua = useMemo(() => HE_CUA_DS.filter((r) => khop(r, loc)), [loc]);
  const soTrang = Math.max(1, Math.ceil(ketQua.length / mot));
  const trang = Math.min(loc.p, soTrang);
  const batDau = (trang - 1) * mot;
  const hien = ketQua.slice(batDau, batDau + mot);
  const demHang = (h: Hang | "") => HE_CUA_DS.filter((r) => khop(r, loc, true) && (h === "" || r.hang === h)).length;
  const soLoc = loc.k.length + loc.f.length + loc.h.length;
  const dangLoc = soLoc > 0 || loc.b !== "" || loc.q !== "";

  const doi = (p: Partial<Loc>) => setLoc((c) => ({ ...c, p: 1, ...p }));
  const datBuoc = (n: number) => setBuoc(Math.max(1, Math.min(5, n)));
  const bat = (k: "k" | "f" | "h", v: string) => doi({ [k]: loc[k].includes(v) ? loc[k].filter((x) => x !== v) : [...loc[k], v] });
  const chonSoSanh = useCallback((r: HeCua, co: boolean) => {
    setCmp((c) => {
      if (co) {
        if (c.length >= 3) {
          setThongBao(L("Chỉ so sánh tối đa 3 hệ.", "You can compare up to 3 systems."));
          return c;
        }
        return c.includes(r.id) ? c : [...c, r.id];
      }
      return c.filter((x) => x !== r.id);
    });
  }, []);
  const dsCmp = cmp.map((i) => HE_CUA_DS.find((r) => r.id === i)).filter((r): r is (typeof HE_CUA_DS)[number] => !!r);

  // Số hệ ở từng lựa chọn, tính theo các bộ lọc còn lại
  const dem = {
    hang: { "": demHang(""), n: demHang("n"), x: demHang("x") } as Record<string, number>,
    loai: Object.fromEntries(["w", "d", "s", "l", "f", "v"].map((m) => [m, HE_CUA_DS.filter((r) => khop(r, { ...loc, h: [] }) && r.he.includes(m)).length])) as Record<string, number>,
    ketCau: Object.fromEntries(["t", "n"].map((m) => [m, HE_CUA_DS.filter((r) => khop(r, { ...loc, k: [] }) && (r.ketCau === m || r.ketCau === "tn")).length])) as Record<string, number>,
    chucNang: Object.fromEntries(["cn", "an", "de", "sm"].map((m) => [m, HE_CUA_DS.filter((r) => khop(r, { ...loc, f: [] }) && r.tags.includes(m)).length])) as Record<string, number>,
  };
  const tomTat = [
    loc.b ? TEN_HANG[loc.b] : L("Tất cả", "All"),
    loc.h.length ? loc.h.map((m) => TEN_LOAI[m]).join(", ") : L("Tất cả", "All"),
    loc.k.length + loc.f.length + (loc.q ? 1 : 0) > 0 ? L(`${loc.k.length + loc.f.length + (loc.q ? 1 : 0)} đã chọn`, `${loc.k.length + loc.f.length + (loc.q ? 1 : 0)} selected`) : L("Tất cả", "All"),
    L(`${ketQua.length} hệ`, `${ketQua.length} systems`),
    L(`${cmp.length}/3 hệ`, `${cmp.length}/3 systems`),
  ];

  /** Điều hướng trong hộp chi tiết: sang hệ trước/sau trong danh sách đang lọc (không giới hạn trang hiện tại). */
  function dieuHuongHe(r: HeCua) {
    const i = ketQua.findIndex((x) => x.id === r.id);
    if (i < 0) return { truoc: null, sau: null, viTri: "" };
    return {
      truoc: i > 0 ? () => setChiTiet(ketQua[i - 1]) : null,
      sau: i < ketQua.length - 1 ? () => setChiTiet(ketQua[i + 1]) : null,
      viTri: `${String(i + 1).padStart(2, "0")} / ${String(ketQua.length).padStart(2, "0")}`,
    };
  }

  function sangTrang(p: number) {
    setLoc((c) => ({ ...c, p }));
    dau.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div>
      {/* Khung công cụ: tab hãng, ô tìm kiếm, lọc */}
      <div className="rounded-[18px] border border-[#e3e7ec] bg-white/95 px-4 shadow-[0_10px_34px_rgba(15,17,21,0.06)] md:px-6">
      <div ref={dau} className="flex scroll-mt-24 flex-wrap items-center justify-between gap-5 border-b border-[#eef0f4] py-3.5">
        <div role="radiogroup" aria-label={L("Lọc theo hãng", "Filter by series")} onKeyDown={phimNhomChon} className="inline-flex w-full flex-wrap gap-0.5 rounded-[12px] bg-[#f3f5f8] p-1 md:w-auto">
          {TAB_HANG.map((t) => {
            const on = loc.b === t.id;
            return (
              <button
                key={t.id || "tat-ca"}
                type="button"
                role="radio"
                aria-checked={on}
                tabIndex={on ? 0 : -1}
                onClick={() => doi({ b: t.id })}
                className={`flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[9px] px-3 py-2 text-sm md:flex-none md:px-4 ${on ? "bg-white font-bold text-than-chi shadow-[0_1px_3px_rgba(15,17,21,0.12),0_0_0_1px_#e3e7ec]" : "text-[#4b5563] hover:text-than-chi"}`}
              >
                {t.ten}
                <em className={`text-xs not-italic ${on ? "text-accent-text" : "text-[#697280]"}`}>{demHang(t.id)}</em>
              </button>
            );
          })}
        </div>
        <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-3 md:w-auto">
          <button type="button" onClick={() => setMoChon(true)} aria-haspopup="dialog" className="nut nut-chinh !min-h-11 gap-2.5 !px-5">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 6h16M7 12h10M10 18h4" />
            </svg>
            {L("Chọn hệ", "Choose a system")}
            {dangLoc && <em className="rounded-full bg-white/90 px-1.5 text-[12px] not-italic text-accent-dam">{soLoc + (loc.b ? 1 : 0)}</em>}
          </button>
          <span role="status" aria-live="polite" className="text-[13px] font-bold tracking-[0.04em] text-[#4b5563]">
            {ketQua.length} / {HE_CUA_DS.length} {L("hệ", "systems")}
          </span>
          <div className="relative min-w-0 flex-1 md:flex-none">
            <label htmlFor={`${idLoc}-q`} className="sr-only">
              {L("Tìm hệ cửa", "Search door systems")}
            </label>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697280]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" />
            </svg>
            <input
              id={`${idLoc}-q`}
              type="search"
              value={loc.q}
              onChange={(e) => doi({ q: e.target.value })}
              placeholder={L("Tìm hệ: XW70, ND120…", "Search: XW70, ND120…")}
              className="w-full rounded-[12px] border border-[#e3e7ec] bg-white py-3 pl-10 pr-3.5 text-[15px] outline-none focus:border-than-chi md:w-[280px]"
            />
          </div>
          {dangLoc && (
            <button type="button" onClick={() => setLoc(LOC_RONG)} className="min-h-11 text-[13px] text-[#697280] underline underline-offset-4 hover:text-than-chi">
              {L("× Xóa tất cả", "× Clear all")}
            </button>
          )}
        </div>
      </div>

      {/* Lọc thả xuống, chọn nhiều */}
      <div className="hidden flex-wrap items-center gap-2.5 py-4 md:flex" data-loc>
        <span className="mr-1 flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em] text-[#4b5563]">
          <i className="h-px w-4 bg-accent" aria-hidden="true" />
          {L("Lọc theo", "Filter by")}
        </span>
        {NHOM_LOC.map((g) => {
          const n = loc[g.k].length;
          const m = mo === g.k;
          return (
            <div key={g.k} className="relative">
              <button
                type="button"
                aria-expanded={m}
                aria-controls={`${idLoc}-${g.k}`}
                onClick={() => setMo(m ? "" : g.k)}
                className={`flex min-h-11 items-center gap-2 rounded-[10px] border px-4 py-2 text-[13px] ${n ? "border-than-chi bg-than-chi/5 font-bold" : "border-[#d5dbe3] bg-white hover:border-than-chi"}`}
              >
                {g.ten}
                {n > 0 && <em className="rounded-full bg-accent px-1.5 text-[12px] not-italic text-white">{n}</em>}
                <svg viewBox="0 0 12 8" className={`h-2 w-3 transition-transform ${m ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="m1 1.5 5 5 5-5" />
                </svg>
              </button>
              <div
                id={`${idLoc}-${g.k}`}
                role="group"
                aria-label={g.ten}
                hidden={!m}
                className="absolute left-0 top-[calc(100%+8px)] z-30 flex min-w-[220px] flex-col gap-0.5 rounded-[14px] bg-[#0f1115]/95 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.32)] backdrop-blur"
              >
                {g.o.map(([v, t]) => (
                  <Chip key={v} bat={loc[g.k].includes(v)} chon={() => bat(g.k, v)}>
                    {t}
                  </Chip>
                ))}
              </div>
            </div>
          );
        })}
        {soLoc > 0 && (
          <button type="button" onClick={() => doi({ k: [], f: [], h: [] })} className="min-h-11 px-2 text-[13px] text-[#697280] underline underline-offset-4 hover:text-than-chi">
            {L("Xóa lọc", "Clear filters")}
          </button>
        )}
      </div>

      </div>

      <div className="h-3 md:hidden" aria-hidden="true" />

      {/* Lưới thẻ */}
      <h2 className="sr-only">{L("Danh sách hệ cửa", "Door system list")}</h2>
      <ul key={`${loc.b}-${loc.k}-${loc.f}-${loc.h}-${loc.q}-${trang}`} className="mt-6 grid gap-x-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7">
        {hien.map((r, i) => {
          const chon = cmp.includes(r.id);
          return (
            <li key={r.id} style={{ animationDelay: `${i * 35}ms` }} className="the-hien group relative mb-5 grid grid-rows-subgrid row-span-3 gap-y-0 overflow-hidden rounded-[22px] lg:mb-7 border border-[#e3e7ec] bg-white shadow-[0_4px_18px_rgba(15,17,21,0.04)] transition-[border-color,box-shadow,transform] duration-300 focus-within:border-than-chi hover:-translate-y-1 hover:border-than-chi hover:shadow-[0_24px_50px_rgba(15,17,21,0.14)]">
              <div className={`${SAN_KHAU} relative flex aspect-[1/0.9] items-center justify-center border-b border-[#e3e7ec]`}>
                <span className="absolute left-[18px] top-4 z-[1] flex items-center gap-[7px] text-[12px] font-bold uppercase tracking-[0.2em] text-[#4b5563]">
                  <i className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                  {TEN_HANG[r.hang]}
                </span>
                <span className="goc-do pointer-events-none absolute inset-0" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <AnhThe r={r} lopMau="group-hover:scale-[1.04]" />
                <label className="absolute right-2 top-1.5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center" title={L("So sánh", "Compare")}>
                  <input type="checkbox" checked={chon} onChange={(e) => chonSoSanh(r, e.target.checked)} aria-label={L(`So sánh ${TEN_HANG[r.hang]} ${r.ma}`, `Compare ${TEN_HANG[r.hang]} ${r.ma}`)} className="peer sr-only" />
                  <span className="relative block h-7 w-7 rounded-[8px] border border-[#b6bec9] bg-white peer-checked:border-accent peer-checked:bg-accent peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-than-chi">
                    <span className={`absolute left-[9px] top-[4px] h-3 w-1.5 rotate-45 border-b-2 border-r-2 border-white ${chon ? "" : "hidden"}`} aria-hidden="true" />
                  </span>
                </label>
              </div>
              <div className="px-4 pt-4 md:px-5 md:pt-[18px]">
                <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#697280]">{r.loai}</p>
                <h3 className="mt-1.5 text-[clamp(1.0625rem,1.5vw,1.25rem)] font-bold leading-tight tracking-[-0.01em]">
                  <button type="button" onClick={() => setChiTiet(r)} aria-haspopup="dialog" className="text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none">
                    <span className="sr-only">{TEN_HANG[r.hang]} </span>
                    {r.ma}
                  </button>
                </h3>
                <HangChuThich r={r} />
              </div>
              <div className="flex items-end px-4 pb-4 pt-4 md:px-5 md:pb-5">
                <span className="inline-flex items-center gap-2 text-[13px] font-bold text-than-chi transition-colors group-hover:text-accent">
                  {L("Xem thông số", "View specifications")}
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </li>
          );
        })}
        {hien.length === 0 && (
          <li className="py-16 text-center text-[#697280] sm:col-span-2 lg:col-span-3">
            <p>{L("Chưa có hệ phù hợp với bộ lọc này.", "No systems match this filter.")}</p>
            <Link href="/lien-he" className="nut nut-chinh mt-5">
              {L("Liên hệ để được tư vấn", "Contact us for advice")}
            </Link>
          </li>
        )}
      </ul>

      {/* Phân trang */}
      {ketQua.length > 0 && (
        <nav aria-label={L("Phân trang hệ cửa", "Door system pagination")} className="mt-14 text-center">
          <p className="mb-4 text-[13px] tracking-[0.04em] text-[#697280]">
            {L("Hiển thị", "Showing")} {batDau + 1}–{Math.min(batDau + mot, ketQua.length)} / {ketQua.length} {L("hệ", "systems")}
          </p>
          {soTrang > 1 && (
            <ul className="inline-flex flex-wrap items-center justify-center gap-2">
              <li>
                <button type="button" onClick={() => sangTrang(trang - 1)} disabled={trang < 2} aria-label={L("Trang trước", "Previous page")} className="h-11 w-11 rounded-[10px] border border-[#e3e7ec] bg-white text-[15px] hover:border-than-chi disabled:opacity-35 disabled:hover:border-[#e3e7ec]">
                  ‹
                </button>
              </li>
              {Array.from({ length: soTrang }, (_, i) => i + 1).map((p) => (
                <li key={p}>
                  <button type="button" onClick={() => sangTrang(p)} aria-label={L(`Trang ${p}`, `Page ${p}`)} aria-current={p === trang ? "page" : undefined} className={`h-11 w-11 rounded-[10px] border text-[15px] ${p === trang ? "border-than-chi bg-than-chi text-white" : "border-[#e3e7ec] bg-white hover:border-than-chi"}`}>
                    {p}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={() => sangTrang(trang + 1)} disabled={trang >= soTrang} aria-label={L("Trang sau", "Next page")} className="h-11 w-11 rounded-[10px] border border-[#e3e7ec] bg-white text-[15px] hover:border-than-chi disabled:opacity-35 disabled:hover:border-[#e3e7ec]">
                  ›
                </button>
              </li>
            </ul>
          )}
        </nav>
      )}

      {/* Thanh so sánh */}
      <div role="status" aria-live="polite" className="sr-only">
        {thongBao}
      </div>
      {cmp.length > 0 && (
        <Cong>
        <div className="fixed bottom-[88px] left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-[14px] bg-than-chi py-2 pl-5 pr-2.5 text-sm text-white shadow-[0_14px_36px_rgba(0,0,0,0.3)] md:bottom-[100px]">
          <span>{L(`Đã chọn ${cmp.length}/3 hệ`, `${cmp.length}/3 systems selected`)}</span>
          <button type="button" onClick={() => setSoSanh(true)} disabled={cmp.length < 2} className="nut nut-chinh !min-h-0 !px-5 !py-2.5 disabled:opacity-50">
            {L("So sánh", "Compare")}
          </button>
          <button
            type="button"
            onClick={() => {
              setCmp([]);
              setThongBao("");
            }}
            className="min-h-11 pr-2 text-[#cfd5de] underline underline-offset-4"
          >
            {L("Bỏ chọn", "Clear selection")}
          </button>
        </div>
        </Cong>
      )}

      {/* Nút Bộ lọc cố định phía dưới (điện thoại), mở tấm chọn lọc như Winboss */}
      <Cong>
      <button
        type="button"
        onClick={() => setTamLoc(true)}
        aria-haspopup="dialog"
        className="fixed bottom-4 left-1/2 z-40 flex min-h-12 -translate-x-1/2 items-center gap-2.5 rounded-full bg-than-chi px-6 text-[14px] font-bold text-white shadow-[0_14px_36px_rgba(0,0,0,0.35)] md:hidden"
      >
        <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
        {L("Bộ lọc", "Filters")}
        {soLoc > 0 && <em className="rounded-full bg-accent px-2 py-0.5 text-[12px] not-italic">{soLoc}</em>}
      </button>
      {tamLoc && (
        <HopThoai dong={() => setTamLoc(false)} tieuDe={L("Bộ lọc hệ cửa", "Door system filters")} rong={false} duoi>
          <div className="px-5 pb-28 pt-5">
            <p className="text-[18px] font-bold">{L("Bộ lọc", "Filters")}</p>
            {NHOM_LOC.map((g) => (
              <fieldset key={g.k} className="mt-5">
                <legend className="mb-2.5 text-[12px] font-bold uppercase tracking-[0.2em] text-[#4b5563]">{g.ten}</legend>
                <div className="flex flex-wrap gap-2">
                  {g.o.map(([v, t]) => {
                    const on = loc[g.k].includes(v);
                    return (
                      <button
                        key={v}
                        type="button"
                        aria-pressed={on}
                        onClick={() => bat(g.k, v)}
                        className={`min-h-11 rounded-[10px] border px-3.5 py-2 text-[14px] ${on ? "border-accent bg-accent font-bold text-white" : "border-[#d5dbe3] bg-white text-than-chi"}`}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>
          <div className="sticky bottom-0 flex items-center gap-3 border-t border-[#e3e7ec] bg-white px-5 py-3">
            {soLoc > 0 && (
              <button type="button" onClick={() => doi({ k: [], f: [], h: [] })} className="min-h-11 text-[14px] text-[#4b5563] underline underline-offset-4">
                {L("Xóa lọc", "Clear filters")}
              </button>
            )}
            <button type="button" onClick={() => setTamLoc(false)} className="nut nut-chinh ml-auto flex-1 md:flex-none">
              {L(`Xem ${ketQua.length} hệ`, `View ${ketQua.length} systems`)}
            </button>
          </div>
        </HopThoai>
      )}
      </Cong>

      <Cong>
        {moChon && (
          <HopThoai dong={() => setMoChon(false)} tieuDe={L("Chọn hệ cửa theo 5 bước", "Choose a door system in 5 steps")} rong={false}>
            <div className="p-5 pb-6 pt-14 md:p-7 md:pt-14">
              <ThanhBuoc buoc={buoc} dat={datBuoc} tomTat={tomTat} />
              {buoc === 1 && (
                <KhungBuoc buoc={1}>
                  <BuocHang chon={loc.b} dat={(h) => doi({ b: h as Hang | "" })} dem={dem} />
                </KhungBuoc>
              )}
              {buoc === 2 && (
                <KhungBuoc buoc={2}>
                  <BuocLoai chon={loc.h} bat={(m) => bat("h", m)} dem={dem} />
                </KhungBuoc>
              )}
              {buoc === 3 && (
                <KhungBuoc buoc={3}>
                  <BuocDacDiem k={loc.k} f={loc.f} bat={bat} dem={dem} q={loc.q} doiQ={(v) => doi({ q: v })} />
                </KhungBuoc>
              )}
              {buoc === 4 && (
                <KhungBuoc buoc={4}>
                  {ketQua.length === 0 ? (
                    <p className="rounded-[16px] border border-dashed border-[#c3cad4] p-8 text-center text-[#697280]">{L("Chưa có hệ phù hợp. Quay lại để bỏ bớt lựa chọn.", "No matching systems. Go back and remove some choices.")}</p>
                  ) : (
                    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {ketQua.slice(0, 6).map((r) => (
                        <li key={r.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setMoChon(false);
                              setChiTiet(r);
                            }}
                            className="group block w-full overflow-hidden rounded-[16px] border border-[#e3e7ec] bg-white text-left transition-[border-color,box-shadow] hover:border-than-chi hover:shadow-[0_14px_34px_rgba(15,17,21,0.1)]"
                          >
                            <span className={`${SAN_KHAU} relative block aspect-[1/0.8]`}>
                              <AnhThe r={r} lopMau="group-hover:scale-[1.04]" />
                            </span>
                            <span className="block px-3.5 py-2.5">
                              <span className="block text-[12px] font-bold uppercase tracking-[0.14em] text-[#697280]">{TEN_HANG[r.hang]}</span>
                              <span className="block truncate text-[15px] font-bold">{r.ma}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setMoChon(false);
                      dau.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="nut nut-dac mt-5"
                  >
                    {L(`Xem cả ${ketQua.length} hệ trên trang`, `See all ${ketQua.length} systems on the page`)}
                  </button>
                </KhungBuoc>
              )}
              {buoc === 5 && (
                <KhungBuoc buoc={5}>
                  <BuocSoSanh
                    ds={dsCmp}
                    bo={(r) => chonSoSanh(r, false)}
                    moBang={() => {
                      setMoChon(false);
                      setSoSanh(true);
                    }}
                    veDanhSach={() => datBuoc(4)}
                  />
                </KhungBuoc>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#e3e7ec] pt-5">
                <button type="button" onClick={() => datBuoc(buoc - 1)} disabled={buoc === 1} className="nut nut-vien-sang disabled:opacity-40">
                  {L("← Quay lại", "← Back")}
                </button>
                <div className="flex flex-wrap items-center gap-3">
                  {dangLoc && (
                    <button type="button" onClick={() => setLoc(LOC_RONG)} className="min-h-11 text-[14px] text-[#4b5563] underline underline-offset-4 hover:text-than-chi">
                      {L("Xóa lựa chọn", "Clear choices")}
                    </button>
                  )}
                  {buoc < 5 ? (
                    <button type="button" onClick={() => datBuoc(buoc + 1)} className="nut nut-chinh">
                      {L("Tiếp theo", "Next")}: {BUOC[buoc].ten}
                      {buoc === 3 ? ` · ${ketQua.length} ${L("hệ", "systems")}` : ""} →
                    </button>
                  ) : (
                    <button type="button" onClick={() => setMoChon(false)} className="nut nut-dac">
                      {L("Đóng", "Close")}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </HopThoai>
        )}
        {chiTiet && (
          <CuaSoChiTiet
            key={chiTiet.id}
            r={chiTiet}
            dong={() => setChiTiet(null)}
            dieuHuong={dieuHuongHe(chiTiet)}
            dangSoSanh={cmp.includes(chiTiet.id)}
            doiSoSanh={() => chonSoSanh(chiTiet, !cmp.includes(chiTiet.id))}
          />
        )}
        {soSanh && dsCmp.length > 1 && <CuaSoSoSanh ds={dsCmp} dong={() => setSoSanh(false)} />}
      </Cong>
    </div>
  );
}

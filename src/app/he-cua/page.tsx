import type { Metadata } from "next";
import { HeCuaDanhSach } from "@/components/HeCuaDanhSach";
import { HeroBangChuyen } from "@/components/HeroBangChuyen";
import { Wrap } from "@/components/ui";
import { HE_CUA_DS, TEN_HANG } from "@/lib/he-cua-du-lieu";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Hệ cửa | GERTIO", "Door systems | GERTIO"),
  description: L(
    "Chọn hệ cửa nhôm kính theo thông số kỹ thuật: lọc theo dòng hệ và loại cửa, so sánh tối đa 3 hệ để so nhanh.",
    "Choose an aluminum door and window system by technical specification: filter by series and door type, and compare up to 3 systems side by side.",
  ),
};

/**
 * Trang Hệ cửa (thiết kế lại 11/11/2026): banner tối có ba mẫu góc nổi, rồi một khung công cụ (tab hãng, tìm kiếm, lọc),
 * lưới thẻ có sân khấu sáng cho ảnh mẫu góc, phân trang, so sánh và hộp chi tiết.
 */
const NOI_BAT = [
  { src: "/images/he-cua-gertio/gertio-xw70ou-mg.webp", hang: TEN_HANG.x, ma: "XW70OU" },
  { src: "/images/he-cua-gertio/gertio-nd120ls-mg.webp", hang: TEN_HANG.n, ma: "ND120LS" },
  { src: "/images/he-cua-gertio/gertio-xd120ss-mg.webp", hang: TEN_HANG.x, ma: "XD120SS" },
  { src: "/images/he-cua-gertio/gertio-xdf120ls-mg.webp", hang: TEN_HANG.x, ma: "XDF120LS" },
  { src: "/images/he-cua-gertio/gertio-nd70ou-mg.webp", hang: TEN_HANG.n, ma: "ND70OU" },
];

export default function HeCua() {
  const coMauGoc = HE_CUA_DS.filter((r) => r.anh.c.length > 0).length;
  return (
    <>
      <section className="hero-gradient relative overflow-hidden text-white">
        <div className="hero-phu absolute inset-0" aria-hidden="true" />
        <div className="luoi-ban-ve-toi pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="hero-duong-sang pointer-events-none absolute inset-x-0 bottom-0 h-px" aria-hidden="true" />
        <Wrap className="relative pb-10 pt-28 md:pb-12 md:pt-36">
          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div>
              <p className="nhan-muc text-accent">{L("Hệ cửa nhôm kiến trúc · Dòng N · Dòng X", "Architectural aluminum door systems · N Series · X Series")}</p>
              <h1 className="mt-3 max-w-3xl text-[clamp(1.875rem,3.6vw,3.25rem)] font-bold leading-[1.15] [text-wrap:balance]">
                {L("Chọn hệ cửa theo thông số kỹ thuật", "Choose a door system by technical specification")}
              </h1>
              <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-white/80 md:text-lg">
                {L(
                  "Lọc theo dòng hệ và loại cửa. Mỗi hệ có ảnh mẫu góc 3D và bản vẽ mặt cắt 2D; thông số hiển thị khi GERTIO công bố.",
                  "Filter by series and door type. Each system has a 3D corner sample image and a 2D cross-section drawing; specifications appear once GERTIO publishes them.",
                )}
              </p>
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-6">
                {[
                  [String(HE_CUA_DS.length), L("hệ cửa", "door systems")],
                  ["2", L("dòng hệ", "series")],
                  ...(coMauGoc === HE_CUA_DS.length ? [] : [[String(coMauGoc), L("hệ có mẫu góc 3D", "systems with 3D corner samples")]]),
                ].map(([so, nhan]) => (
                  <div key={nhan}>
                    <dd className="text-3xl font-light tabular-nums md:text-4xl">{so}</dd>
                    <dt className="mt-1 text-[13px] font-medium text-white/60">{nhan}</dt>
                  </div>
                ))}
              </dl>
              {coMauGoc === HE_CUA_DS.length && (
                <p className="mt-4 text-[13px] text-white/60">{L("Mọi hệ đều có ảnh mẫu góc 3D", "Every system has a 3D corner sample")}</p>
              )}
            </div>
            <HeroBangChuyen mau={NOI_BAT} />
          </div>
        </Wrap>
      </section>

      <section className="nen-sang luoi-ban-ve">
        <Wrap className="relative pb-20 pt-8 md:pb-28 md:pt-10">
          <HeCuaDanhSach />
        </Wrap>
      </section>
    </>
  );
}

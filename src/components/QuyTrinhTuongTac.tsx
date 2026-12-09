"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { KhungAnhChong, type AnhKhung } from "./KhungAnh";
import { L } from "@/lib/lang";

/**
 * Quy trình kiểm soát chất lượng tương tác (11/11/2026): bấm một bước thì ảnh và thông tin đổi theo.
 * Ảnh là ảnh minh họa; nội dung từng bước là bản nháp tham khảo, đội kỹ thuật sẽ xác nhận chi tiết.
 */
type Buoc = {
  t: string;
  m: string;
  diem: string[];
  chinh: AnhKhung;
  phu: AnhKhung;
};

const BUOC: Buoc[] = [
  {
    t: L("Kiểm tra bản vẽ", "Drawing review"),
    m: L("Rà soát bản vẽ và yêu cầu kiến trúc trước khi bóc tách.", "We review the drawings and architectural requirements before the take-off."),
    diem: L(["Đối chiếu kích thước từng ô cửa", "Xác nhận kiểu mở và hướng mở", "Ghi chú yêu cầu màu và hoàn thiện"], ["Check the size of each opening", "Confirm opening type and swing direction", "Note color and finish requirements"]),
    chinh: { src: "/images/xuong/ban-ve-chuyen-gia-v2.webp", alt: L("Chuyên viên giải thích mặt cắt trên bản vẽ", "Specialist explaining a cross-section on a drawing"), chuThich: L("Rà soát bản vẽ", "Drawing review"), so: "FIG. 01", viTri: "center 40%", diem: { x: "40%", y: "36%", nhan: L("Mặt cắt, kích thước", "Cross-section, dimensions") } },
    phu: { src: "/images/engineering/section-drawing-1.webp", alt: L("Bản vẽ mặt cắt khung cửa", "Cross-section drawing of a door frame"), viTri: "center" },
  },
  {
    t: L("Kiểm tra vật tư", "Materials check"),
    m: L("Đối chiếu hệ nhôm, kính và phụ kiện với đề xuất.", "We check the aluminum system, glass and hardware against the proposal."),
    diem: L(["Hệ nhôm đúng đề xuất", "Kính và gioăng đúng loại", "Phụ kiện đồng bộ màu với khung"], ["Aluminum system matches the proposal", "Correct glass and gasket types", "Hardware color matches the frame"]),
    chinh: { src: "/images/materials/profile-samples.webp", alt: L("Mẫu thanh nhôm profile", "Aluminum profile samples"), chuThich: L("Đối chiếu vật tư", "Materials check"), so: "FIG. 02", viTri: "center", diem: { x: "50%", y: "42%", nhan: L("Mẫu thanh nhôm", "Aluminum profile sample") } },
    phu: { src: "/images/materials/swatches.webp", alt: L("Bảng mẫu màu vật liệu", "Material color swatches"), viTri: "center" },
  },
  {
    t: L("Kiểm soát gia công", "Fabrication control"),
    m: L("Gia công theo bản vẽ và kiểm tra trước khi xuất xưởng.", "Fabricated to the drawings and inspected before leaving the workshop."),
    diem: L(["Cắt, phay, khoan theo bản vẽ", "Kiểm tra góc ép và lắp cánh", "Kiểm tra trước khi xuất xưởng"], ["Cutting, milling and drilling to the drawings", "Check corner crimping and leaf assembly", "Inspection before leaving the workshop"]),
    chinh: { src: "/images/xuong/may-khoan-nhom-v2.webp", alt: L("Gia công thanh nhôm tại xưởng", "Aluminum profile being machined in the workshop"), chuThich: L("Gia công tại xưởng", "Workshop fabrication"), so: "FIG. 03", viTri: "55% 50%", diem: { x: "46%", y: "34%", nhan: L("Đầu khoan, phay", "Drilling and milling head") } },
    phu: { src: "/images/xuong/kiem-tra-gia-cong-v2.webp", alt: L("Kiểm tra chi tiết sau gia công", "Inspecting a detail after fabrication"), viTri: "center" },
  },
  {
    t: L("Nghiệm thu", "Handover"),
    m: L("Kiểm tra vận hành và hoàn thiện tại công trình.", "We check operation and finish on site."),
    diem: L(["Chạy thử đóng mở từng cánh", "Kiểm tra độ kín và hoàn thiện", "Bàn giao và hướng dẫn sử dụng"], ["Test-run each leaf open and closed", "Check sealing and finish", "Hand over with operating instructions"]),
    chinh: { src: "/images/products/lift-slide.webp", alt: L("Cửa trượt nâng sau khi lắp đặt", "Lift & slide door after installation"), chuThich: L("Nghiệm thu tại công trình", "On-site handover"), so: "FIG. 04", viTri: "center", diem: { x: "58%", y: "46%", nhan: L("Vận hành cánh cửa", "Leaf operation") } },
    phu: { src: "/images/products/lift-slide-hover.webp", alt: L("Cửa trượt nâng nhìn từ góc khác", "Lift & slide door from another angle"), viTri: "center" },
  },
];

/** daoBen: đặt ảnh bên phải (xen kẽ với khối ảnh bên trái ở phía trên trang). */
export function QuyTrinhTuongTac({ daoBen = false }: { daoBen?: boolean }) {
  const [i, setI] = useState(0);
  const nut = useRef<(HTMLButtonElement | null)[]>([]);
  const b = BUOC[i];

  function phim(e: KeyboardEvent<HTMLButtonElement>, k: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (k + (e.key === "ArrowRight" ? 1 : BUOC.length - 1)) % BUOC.length;
    setI(n);
    nut.current[n]?.focus();
  }

  return (
    <div className={`grid gap-10 lg:gap-14 ${daoBen ? "lg:grid-cols-[1.1fr_1.1fr]" : "lg:grid-cols-[1.1fr_1.1fr]"}`}>
      {/* Ảnh: bốn khung xếp chồng trong cùng một ô, chỉ khung của bước đang chọn hiện ra */}
      <div className={`grid ${daoBen ? "lg:order-2 lg:-mr-10" : ""}`} aria-live="polite">
        {BUOC.map((x, k) => (
          <div
            key={x.t}
            aria-hidden={k !== i}
            className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out ${k === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"}`}
          >
            <KhungAnhChong chinh={x.chinh} phu={x.phu} />
          </div>
        ))}
      </div>

      <div className={`relative min-w-0 ${daoBen ? "lg:order-1" : ""}`}>
        <div className="absolute left-0 right-0 top-[1.6rem] hidden h-px bg-than-chi/20 lg:block" aria-hidden="true" />
        <div role="tablist" aria-label={L("Các bước kiểm soát chất lượng", "Quality control steps")} className="relative grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-x-6">
          {BUOC.map((x, k) => {
            const dang = k === i;
            return (
              <button
                key={x.t}
                ref={(el) => {
                  nut.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`buoc-${k}`}
                aria-selected={dang}
                aria-controls="buoc-chi-tiet"
                tabIndex={dang ? 0 : -1}
                onClick={() => setI(k)}
                onKeyDown={(e) => phim(e, k)}
                className="group flex flex-col items-start justify-start text-left"
              >
                <span
                  className={`relative z-10 flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border text-sm font-semibold transition-colors duration-300 ${
                    dang ? "border-accent bg-accent text-white" : "border-accent bg-white text-accent group-hover:bg-accent/10"
                  }`}
                >
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span className={`mt-4 block text-xl font-semibold transition-colors ${dang ? "text-than-chi" : "text-than-chi/70 group-hover:text-than-chi"}`}>{x.t}</span>
                <span className="mt-2 block text-[15px] leading-relaxed text-than-chi/70">{x.m}</span>
              </button>
            );
          })}
        </div>

        {/* Thông tin của bước đang chọn */}
        <div id="buoc-chi-tiet" role="tabpanel" aria-labelledby={`buoc-${i}`} className="dau-goc mt-8 rounded-[6px] border border-than-chi/10 bg-white p-5 md:p-6">
          <p className="nhan-muc text-accent">
            {L("Bước", "Step")} {String(i + 1).padStart(2, "0")} · {b.t}
          </p>
          <ul key={i} className="mt-4 space-y-2.5 text-[15px] text-than-chi/80">
            {b.diem.map((d) => (
              <li key={d} className="flex items-start gap-3">
                <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setI((v) => (v + BUOC.length - 1) % BUOC.length)}
              aria-label={L("Bước trước", "Previous step")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-than-chi/20 transition-colors hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 6-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setI((v) => (v + 1) % BUOC.length)}
              aria-label={L("Bước sau", "Next step")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-than-chi/20 transition-colors hover:border-accent hover:text-accent"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 6 6 6-6 6" />
              </svg>
            </button>
            <span className="text-xs text-than-chi/65">{L("Quy trình tham khảo, đội kỹ thuật sẽ xác nhận chi tiết.", "Reference process; our technical team will confirm the details.")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

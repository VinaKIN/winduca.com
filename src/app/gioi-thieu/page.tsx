import type { Metadata } from "next";
import { CrossSection } from "@/components/CrossSection";
import { GiaiPhapDongBo } from "@/components/GiaiPhapDongBo";
import { Hien, NutHut } from "@/components/HieuUng";
import { KhungAnhChong } from "@/components/KhungAnh";
import { NenAnh } from "@/components/NenAnh";
import { DoiTacKhoi } from "@/components/TrangChuKhoi";
import { QuyTrinhTuongTac } from "@/components/QuyTrinhTuongTac";
import { PageHero, Wrap } from "@/components/ui";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Giới thiệu | GERTIO", "About | GERTIO"),
  description: L(
    "GERTIO: giải pháp cửa nhôm kính kiến trúc cao cấp, đồng bộ từ hệ nhôm, kính, phụ kiện đến thi công hoàn thiện.",
    "GERTIO: premium architectural aluminum and glass door solutions, integrated from aluminum systems, glass and hardware through to finished installation.",
  ),
};

/**
 * Trang Giới thiệu thiết kế lại (10/11/2026): hero parallax + lưới bản vẽ, dấu góc khung, số thứ tự lớn,
 * hiện dần khi cuộn, danh sách kéo chuốt ngang, nút hút nhẹ. "Team & Expertise" chưa có tư liệu nên chưa dựng.
 * Nội dung Brand Story, Vision & Values, Quality Process là BẢN NHÁP chờ anh Huy duyệt.
 */
const GIA_TRI = [
  {
    t: L("Tầm nhìn", "Vision"),
    m: L(
      "Trở thành đối tác giải pháp cửa nhôm kính kiến trúc đáng tin cậy của chủ nhà, kiến trúc sư và nhà thầu.",
      "To be the trusted architectural aluminum-and-glass door partner for homeowners, architects and contractors.",
    ),
  },
  {
    t: L("Sứ mệnh", "Mission"),
    m: L(
      "Mang đến giải pháp cửa đồng bộ, đúng bản vẽ, từ tư vấn đến thi công và hậu mãi.",
      "To deliver integrated door solutions built to the drawings, from consultation through installation and after-sales.",
    ),
  },
  {
    t: L("Giá trị", "Values"),
    m: L(
      "Chính xác trong từng chi tiết. Đồng bộ từ hệ nhôm đến thi công. Minh bạch trong thông tin.",
      "Precision in every detail. Integrated from aluminum system to installation. Transparent information.",
    ),
  },
];

function NhanSo({ so, nhan }: { so: string; nhan: string }) {
  return (
    <div className="flex items-end gap-4">
      <span className="so-lon !text-[clamp(3.5rem,7vw,6rem)] leading-[0.85] ![-webkit-text-stroke:1px_rgba(227,25,55,0.55)]" aria-hidden="true">
        {so}
      </span>
      <p className="nhan-muc pb-2 text-accent">{nhan}</p>
    </div>
  );
}

export default function GioiThieu() {
  return (
    <>
      <PageHero
        congNghe
        nhan={L("Giới thiệu", "About")}
        tieuDe="GERTIO – Premium Window & Door"
        moTa={L(
          "Giải pháp cửa nhôm kính kiến trúc cao cấp, đồng bộ từ hệ nhôm, kính, phụ kiện đến thi công hoàn thiện.",
          "Premium architectural aluminum and glass door solutions, integrated from aluminum systems, glass and hardware through to finished installation.",
        )}
        anh="/images/khung-cua-nhom-xem.jpg"
      />

      {/* 01 · Câu chuyện thương hiệu */}
      <section className="luoi-ban-ve-toi nen-toi khoi-doc text-white">
        <Wrap>
          <Hien>
            <NhanSo so="01" nhan={L("Câu chuyện thương hiệu", "Brand story")} />
            <h2 className="mt-4 max-w-3xl text-[clamp(1.625rem,2.6vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em]">
              {L("Cánh cửa là một phần của", "A door is part of the")} <span className="font-semibold">{L("kiến trúc.", "architecture.")}</span>
            </h2>
          </Hien>
          <div className="mt-8 grid items-center gap-10 md:mt-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
            <Hien tre={100} className="lg:-ml-10">
              <KhungAnhChong
                vienToi
                chinh={{ src: "/images/mau-khung-nhom-den.jpg", alt: L("Chi tiết khung cửa nhôm", "Aluminum door frame detail"), chuThich: L("Khung nhôm cầu cách nhiệt", "Thermal-break aluminum frame"), so: "FIG. 01", diem: { x: "58%", y: "42%", nhan: L("Thanh cầu cách nhiệt", "Thermal break") } }}
                phu={{ src: "/images/mat-cat-khung-cua.jpg", alt: L("Mặt cắt khung cửa nhôm", "Aluminum door frame cross-section") }}
              />
            </Hien>
            <Hien tre={200} className="space-y-4">
              <p className="text-lg text-white/90">
                {L(
                  "GERTIO theo đuổi cửa nhôm kính như một thành phần của kiến trúc: đường nét mảnh, khẩu độ lớn, vận hành êm và đồng bộ từ hệ nhôm đến thi công.",
                  "GERTIO treats aluminum-and-glass doors as part of the architecture: slim lines, large spans, smooth operation and integration from the aluminum system through installation.",
                )}
              </p>
              <p className="text-base text-white/70">
                {L(
                  "Chúng tôi làm việc cùng chủ nhà, kiến trúc sư và nhà thầu để mỗi bộ cửa đúng với bản vẽ và đúng với không gian sống mà nó thuộc về.",
                  "We work with homeowners, architects and contractors so every door set matches the drawings and the living space it belongs to.",
                )}
              </p>
            </Hien>
          </div>
        </Wrap>
      </section>

      {/* 02 · Tầm nhìn & giá trị */}
      <NenAnh anh="/images/products/lift-slide.webp" viTri="center 40%">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Hien>
            <NhanSo so="02" nhan={L("Tầm nhìn & giá trị", "Vision & values")} />
            <h2 className="mt-4 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em]">{L("Điều chúng tôi theo đuổi", "What we stand for")}</h2>
            <span className="gach-do mt-5" aria-hidden="true" />
            <p className="mt-5 max-w-md text-base font-light leading-relaxed text-white/75">
              {L(
                "Ba điều dẫn dắt cách GERTIO làm việc với chủ nhà, kiến trúc sư và nhà thầu, từ bản vẽ đầu tiên đến ngày bàn giao.",
                "Three principles guide how GERTIO works with homeowners, architects and contractors, from the first drawing to handover.",
              )}
            </p>
          </Hien>
          <ul className="space-y-4">
            {GIA_TRI.map((g, i) => (
              <Hien as="li" key={g.t} tre={i * 120} className="the-kinh flex items-start gap-5 p-5 md:p-6">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/60 text-accent" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {i === 0 && <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />}
                    {i === 1 && <path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4L12 3Z" />}
                    {i === 2 && <path d="m12 3 8 5v8l-8 5-8-5V8l8-5Zm0 0v18M4 8l8 5 8-5" />}
                  </svg>
                </span>
                <span>
                  <span className="text-xl font-light tracking-[-0.005em]">{g.t}</span>
                  <span className="mt-1.5 block text-[15px] leading-relaxed text-white/70">{g.m}</span>
                </span>
              </Hien>
            ))}
          </ul>
        </div>
      </NenAnh>

      {/* 03 · Cấu tạo và giải pháp đồng bộ */}
      <CrossSection nhan={L("03 · Cấu tạo", "03 · Construction")} />
      <GiaiPhapDongBo />

      {/* 04 · Quy trình kiểm soát chất lượng */}
      <section className="luoi-ban-ve nen-sang khoi-doc">
        <Wrap>
          <Hien>
            <NhanSo so="05" nhan={L("Quy trình kiểm soát chất lượng", "Quality control process")} />
            <h2 className="mt-4 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light leading-[1.15] tracking-[-0.01em]">{L("Bốn bước từ bản vẽ đến nghiệm thu", "Four steps from drawings to acceptance")}</h2>
          </Hien>
          <div className="mt-8 md:mt-10">
            <QuyTrinhTuongTac daoBen />
          </div>
        </Wrap>
      </section>

      <DoiTacKhoi />

      {/* CTA */}
      <section className="relative overflow-hidden nen-toi khoi-doc text-white">
        <div className="luoi-ban-ve-toi pointer-events-none absolute inset-0" aria-hidden="true" />
        <Wrap className="relative">
          <Hien>
            <p className="nhan-muc text-accent">{L("Kết nối với GERTIO", "Connect with GERTIO")}</p>
            <h2 className="mt-3 max-w-3xl text-[clamp(1.75rem,3vw,2.75rem)] font-light leading-[1.12] tracking-[-0.01em]">
              {L("Cùng trao đổi về", "Let's talk about")} <span className="font-semibold">{L("công trình của bạn.", "your project.")}</span>
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <NutHut href="/lien-he" className="nut nut-chinh">
                {L("Liên hệ tư vấn", "Request a consultation")}
              </NutHut>
              <NutHut href="/giai-phap" className="nut nut-vien">
                {L("Xem giải pháp theo công trình", "See solutions by project type")}
              </NutHut>
            </div>
          </Hien>
        </Wrap>
      </section>
    </>
  );
}

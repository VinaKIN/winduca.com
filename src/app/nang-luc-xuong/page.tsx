import type { Metadata } from "next";
import Link from "next/link";
import { Hien } from "@/components/HieuUng";
import { KhungAnh, KhungAnhChong } from "@/components/KhungAnh";
import { PageHero, Section } from "@/components/ui";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Năng lực & Xưởng gia công | GERTIO", "Capability & Fabrication Workshop | GERTIO"),
  description: L(
    "Xưởng gia công GERTIO: từ bản vẽ đến bộ cửa hoàn chỉnh, gia công chính xác theo bản vẽ kiến trúc sư.",
    "The GERTIO fabrication workshop: from drawings to a complete door set, precisely fabricated to the architect's drawings.",
  ),
};

// 7 bước (chốt 09/11/2026). Chỉ mô tả định tính; không số liệu, không thiết bị, không thời gian.
const BUOC = [
  [L("Tiếp nhận bản vẽ", "Receive drawings"), L("Nhận bản vẽ kiến trúc và yêu cầu của công trình.", "We receive the architectural drawings and project requirements.")],
  [L("Bóc tách", "Quantity take-off"), L("Đội kỹ thuật bóc tách theo bản vẽ và đề xuất giải pháp.", "Our technical team takes off quantities from the drawings and proposes solutions.")],
  [L("Cắt", "Cutting"), L("Cắt thanh nhôm theo kích thước đã bóc tách.", "Aluminum profiles are cut to the sizes from the take-off.")],
  [L("Gia công", "Fabrication"), L("Gia công CNC/phay theo chi tiết từng bộ cửa.", "CNC machining and milling to the details of each door set.")],
  [L("Lắp ráp", "Assembly"), L("Ép góc, lắp ráp cánh, lắp kính và phụ kiện.", "Corner crimping, leaf assembly, glazing and hardware fitting.")],
  [L("Kiểm tra", "Inspection"), L("Kiểm tra theo quy trình của xưởng trước khi giao.", "Inspection under the workshop's procedure before delivery.")],
  [L("Đóng gói & giao", "Packing & delivery"), L("Bảo vệ bề mặt, dán dấu bảo hành và tem, giao đến công trình.", "Surfaces are protected, warranty mark and label applied, and the set is delivered to the project.")],
];

const CONG_DOAN = L(
  ["Cắt và gia công CNC/phay", "Ép góc và lắp ráp cánh", "Lắp kính và phụ kiện", "Xử lý bề mặt: anode hóa, sơn tĩnh điện"],
  ["Cutting and CNC machining/milling", "Corner crimping and leaf assembly", "Glazing and hardware fitting", "Surface treatment: anodizing, powder coating"],
);

export default function NangLucXuong() {
  return (
    <>
      <PageHero
        anhPhai="/images/xuong/xuong-chan-dung-v2.webp"
        viTriAnh="center 22%"
        chuThichAnh={L("Xưởng gia công GERTIO", "The GERTIO fabrication workshop")}
        soAnh="FIG. 00"
        nhan={L("Xưởng gia công GERTIO · Trung tâm sản xuất chính xác", "GERTIO fabrication workshop · Precision production center")}
        tieuDe={L("Mỗi bộ cửa bắt đầu từ một bản vẽ.", "Every door set starts with a drawing.")}
        moTa={L("Gia công chính xác theo bản vẽ kiến trúc sư, rồi lắp đặt tại công trình.", "Precisely fabricated to the architect's drawings, then installed on site.")}
      >
        <Link href="/danh-cho-kts#tu-van" className="nut nut-chinh">
          {L("Gửi bản vẽ, nhận bóc tách", "Send drawings, get a take-off")}
        </Link>
      </PageHero>

      <Section tone="sang" nhan={L("Từ bản vẽ đến bộ cửa", "From drawing to door set")} tieuDe={L("Bảy bước của một bộ cửa GERTIO.", "Seven steps to a GERTIO door set.")}>
        <ol className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {BUOC.map(([t, m], i) => (
            <li key={t} className="relative border-t border-accent pt-8">
              <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rotate-45 bg-accent" aria-hidden="true" />
              <span className="nhan-muc text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="tieu-de mt-3 text-lg">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-than-chi/80">{m}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="toi" nhan={L("Công đoạn tại xưởng", "In the workshop")} tieuDe={L("Những gì được làm tại xưởng.", "What we do in the workshop.")}>
        <div className="grid items-center gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Hien>
            <KhungAnhChong
              vienToi
              chinh={{ src: "/images/xuong/may-khoan-nhom-v2.webp", alt: L("Máy khoan gia công thanh nhôm", "Drilling machine fabricating an aluminum profile"), chuThich: L("Khoan, phay thanh nhôm", "Drilling and milling aluminum profiles"), viTri: "55% 50%", so: "FIG. 01", diem: { x: "46%", y: "34%", nhan: L("Đầu khoan, phay", "Drilling and milling head") } }}
              phu={{ src: "/images/xuong/kiem-tra-gia-cong-v2.webp", alt: L("Thợ kiểm tra trong lúc gia công", "Technician inspecting during fabrication"), viTri: "30% 40%" }}
            />
          </Hien>
          <ul className="space-y-3">
            {CONG_DOAN.map((c) => (
              <li key={c} className="flex items-center gap-4 the-kinh p-4 text-white md:p-5">
                <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-white/70">
          {L(
            "Thanh nhôm định hình là vật tư đầu vào; xưởng thực hiện các công đoạn gia công, lắp ráp và hoàn thiện nêu trên.",
            "Extruded aluminum profiles are the incoming material; the workshop carries out the fabrication, assembly and finishing steps listed above.",
          )}
        </p>
      </Section>

      <Section tone="sang" nhan={L("Kiểm soát chất lượng", "Quality control")} tieuDe={L("Ba điểm kiểm tra.", "Three inspection points.")}>
        <ol className="grid gap-6 md:grid-cols-3">
          {[
            [L("Nhận vật tư", "Incoming material"), L("Kiểm tra vật tư đầu vào trước khi đưa vào gia công.", "Incoming material is checked before fabrication.")],
            [L("Sau gia công", "After fabrication"), L("Kiểm tra bộ cửa sau khi gia công và lắp ráp.", "The door set is checked after fabrication and assembly.")],
            [L("Trước giao", "Before delivery"), L("Kiểm tra lần cuối trước khi đóng gói và giao.", "A final check before packing and delivery.")],
          ].map(([t, m], i) => (
            <li key={t} className="border-t border-accent pt-6">
              <span className="nhan-muc text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="tieu-de mt-3 text-lg">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-than-chi/80">{m}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-xs text-than-chi/65">
          {L("Hạng mục kiểm tra chi tiết và kết quả thử nghiệm sẽ được công bố khi có xác nhận.", "Detailed inspection items and test results will be published once confirmed.")}
        </p>
      </Section>

      <Section tone="nga" nhan={L("Bảo vệ & bảo hành", "Protection & warranty")} tieuDe={L("Đến tay anh chị trong tình trạng nguyên vẹn.", "Delivered to you in perfect condition.")}>
        <ul className="grid gap-4 md:grid-cols-3">
          {[
            [L("Màng bảo vệ kính", "Glass protective film"), L("Bề mặt kính được bảo vệ trong quá trình vận chuyển và lắp đặt.", "Glass surfaces are protected during transport and installation.")],
            [L("Băng bảo vệ thanh nhôm", "Aluminum profile protective tape"), L("Bề mặt khung nhôm được bảo vệ cho đến khi bàn giao.", "Aluminum frame surfaces are protected until handover.")],
            [L("Dấu bảo hành & tem", "Warranty mark & label"), L("Mỗi bộ cửa có dấu bảo hành và tem. Thời hạn: theo chính sách công bố.", "Every door set carries a warranty mark and label. Term: per the published policy.")],
          ].map(([t, m]) => (
            <li key={t} className="border border-than-chi/20 p-6">
              <h3 className="tieu-de text-lg">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-than-chi/80">{m}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sang" nhan={L("Tay nghề", "Craftsmanship")} tieuDe={L("Chính xác đến từng chi tiết.", "Precise down to every detail.")}>
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div>
            <p className="max-w-xl text-than-chi/80">
              {L(
                "Chúng tôi chọn sự bền bỉ thay vì phô trương. Từng bộ cửa được gia công theo bản vẽ, kiểm tra và hoàn thiện cẩn thận trước khi đến công trình.",
                "We choose durability over show. Each door set is fabricated to the drawings, then carefully inspected and finished before it reaches the project.",
              )}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/danh-cho-kts#tu-van" className="nut nut-chinh">
                {L("Gửi bản vẽ, nhận bóc tách", "Send drawings, get a take-off")}
              </Link>
              <Link href="/trai-nghiem#sample-box" className="nut nut-vien-sang">
                {L("Nhận hộp mẫu góc nhôm", "Get an aluminum corner sample box")}
              </Link>
            </div>
          </div>
<Hien>
            <KhungAnh src="/images/xuong/tay-nghe-phu-kien-v2.webp" alt={L("Kiểm tra tay nắm tại xưởng GERTIO", "Handle inspection at the GERTIO workshop")} chuThich={L("Kiểm tra bề mặt tay nắm", "Handle surface inspection")} tyLe="aspect-[16/10]" viTri="center 35%" so="FIG. 02" diem={{ x: "44%", y: "48%", nhan: L("Bề mặt tay nắm", "Handle surface") }} />
          </Hien>
        </div>
      </Section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { DichVuTruot } from "./DichVuTruot";
import { SanPhamBangChuyen } from "./SanPhamBangChuyen";
import { NhanMinhHoa, Wrap } from "./ui";
import { asset } from "@/lib/asset";
import { BAI_VIET } from "@/lib/bai-viet";
import { HE_CUA_DS } from "@/lib/he-cua-du-lieu";
import { L } from "@/lib/lang";
import { LOAI_DU_AN } from "@/lib/site";

/**
 * Các khối trang chủ theo bố cục Winboss (11/11/2026). Nội dung là của GERTIO; số liệu chưa xác nhận để "—".
 * Ảnh là ảnh stock tạm, có nhãn "Minh họa".
 */

const HERO = "/images/hero.jpg";
const NHA = "/images/chu-nha.jpg";
const BTHU = "/images/architecture/cong-trinh-05.webp";
const RESORT = "/images/architecture/cong-trinh-06.webp";
const RESORT2 = "/images/resort-ven-bien.jpg";
const NHAPHO = "/images/architecture/cong-trinh-04.webp";
const NHAO = "/images/nha-o-kinh.jpg";
const VILLA = "/images/villa-ban-cong.jpg";

function NhanDo({ children }: { children: string }) {
  return (
    <p className="nhan-muc inline-flex items-center gap-2 text-accent-text">
      <i className="kt-nhan" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Dòng quy trình 3 bước vẽ như đường kích thước; nội dung lấy từ quy trình ở trang Năng lực & Xưởng. */
function QuyTrinhDongHanh() {
  const buoc = [
    { so: "01", t: L("Tư vấn bản vẽ", "Drawing consultation"), m: L("Nhận bản vẽ kiến trúc và yêu cầu của công trình.", "We receive your architectural drawings and project requirements.") },
    { so: "02", t: L("Bóc tách & gia công", "Take-off & fabrication"), m: L("Bóc tách, cắt và gia công theo từng bộ cửa.", "Quantity take-off, cutting and fabrication for each door set.") },
    { so: "03", t: L("Lắp đặt & giao", "Installation & delivery"), m: L("Lắp ráp, kiểm tra và giao đến công trình.", "Assembly, inspection and delivery to site.") },
  ];
  return (
    <div className="mt-8 max-w-xl md:mt-10">
      <p className="text-[12px] font-medium tracking-[0.02em] text-than-chi/55">{L("Quy trình đồng hành", "How we work with you")}</p>
      <ol className="relative mt-4 grid gap-6 sm:grid-cols-3 sm:gap-5">
        {/* đường kích thước: vạch đầu mút và đường nối các bước */}
        <i className="pointer-events-none absolute left-0 right-0 top-[7px] hidden h-px bg-than-chi/20 sm:block" aria-hidden="true" />
        <i className="pointer-events-none absolute right-0 top-[2px] hidden h-[11px] w-px bg-than-chi/30 sm:block" aria-hidden="true" />
        {buoc.map((b) => (
          <li key={b.so} className="relative">
            <span className="relative z-10 block h-[15px] w-[15px] rounded-full border border-accent bg-[#ffffff]">
              <i className="absolute inset-[3px] rounded-full bg-accent" aria-hidden="true" />
            </span>
            <p className="mt-3 text-[12px] font-medium tabular-nums text-than-chi/45">{b.so}</p>
            <p className="mt-1 font-semibold leading-snug">{b.t}</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-than-chi/70">{b.m}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function MuiTenDo() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

/* ---------- Giới thiệu ---------- */
export function GioiThieuKhoi() {
  const giaTri = [
    { so: "01", t: L("Kỹ thuật chuẩn châu Âu", "European-standard engineering"), m: L("Lấy cảm hứng từ tiêu chuẩn châu Âu, ưu tiên độ chính xác và độ bền.", "Inspired by European standards, with precision and durability first.") },
    { so: "02", t: L("Giải pháp đồng bộ", "Integrated solutions"), m: L("Từ hệ nhôm, kính, phụ kiện đến thi công: một đầu mối đồng bộ.", "From aluminum system, glass and hardware to installation: one coordinated point of contact.") },
    { so: "03", t: L("Chính xác theo bản vẽ", "Built to your drawings"), m: L("Cửa khổ lớn, đường nét mảnh, hoàn thiện theo bản vẽ kiến trúc sư.", "Large-format doors with slim lines, finished to the architect drawings.") },
  ];
  return (
    <section
      className="mat-nga luoi-ban-ve khoi-doc overflow-hidden"
      style={{ background: "radial-gradient(60% 70% at 18% 50%, #fffdf9 0%, rgba(255,253,249,0) 70%), linear-gradient(135deg, #f8f4ed 0%, #ece3d4 100%)" }}
    >
      <Wrap>
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="relative pb-4 pr-4 md:pb-5 md:pr-5">
            {/* bệ lệch phía sau ảnh: tấm champagne và viền mảnh */}
            <div className="pointer-events-none absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] border border-[#b9a27a]/50 bg-[#d9c9ab]/25 md:translate-x-5 md:translate-y-5" aria-hidden="true" />
            <figure className="relative h-[clamp(380px,60svh,520px)] overflow-hidden rounded-[28px] shadow-[0_40px_70px_-36px_rgba(35,31,32,0.55)] md:h-[clamp(420px,68svh,600px)]">
            <Image src={asset("/images/intro-chi-tiet.jpg")} alt={L("Cửa trượt kính khổ lớn mở ra khu vườn trong biệt thự hiện đại", "Large-format glass sliding door opening onto the garden of a modern villa")} fill quality={75} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
            {/* thẻ kính mờ ở đáy ảnh */}
            <figcaption className="absolute inset-x-3 bottom-3 rounded-[20px] border border-white/15 bg-than-chi/60 p-5 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl md:inset-x-4 md:bottom-4 md:p-6">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em]">
                <i className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                {L("Cửa nhôm kiến trúc", "Architectural aluminum doors")}
              </p>
              <p className="mt-3 text-[17px] font-light leading-snug md:text-lg">{L("Cửa khổ lớn, đường nét mảnh, mở ra khu vườn và nâng cấp không gian sống.", "Large-format doors with slim lines that open to the garden and elevate everyday living.")}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4">
                <p className="text-[14px] text-white/75">
                  <span className="font-semibold text-white">{HE_CUA_DS.length} {L("hệ cửa", "door systems")}</span>
                  <span className="mx-2 text-white/40">|</span>
                  {L("Dòng N · Dòng X", "N Series · X Series")}
                </p>
                <Link href="/he-cua" className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-4 py-2 text-[14px] font-medium transition-colors hover:bg-white hover:text-than-chi">
                  {L(`Xem ${HE_CUA_DS.length} hệ`, `View all ${HE_CUA_DS.length} systems`)} <MuiTenDo />
                </Link>
              </div>
            </figcaption>
          </figure>
          </div>

          <div>
            <NhanDo>{L("Giới thiệu", "About")}</NhanDo>
            <h2 className="mt-0.5 text-[clamp(1.5rem,2.8vw,2.25rem)] font-light tracking-[-0.01em] leading-[1.05]">
              {L("Không chỉ là một hệ cửa.", "More than a door system.")}
              <span className="block font-semibold">{L("Đó là giải pháp kiến trúc đồng bộ.", "It is an integrated architectural solution.")}</span>
            </h2>
            <p className="mt-4 hidden max-w-xl text-base text-than-chi/75 sm:block">
              {L(
                "GERTIO mang đến giải pháp cửa nhôm kính cao cấp cho biệt thự, penthouse và các công trình cao cấp, từ tư vấn bản vẽ đến thi công hoàn thiện.",
                "GERTIO delivers premium aluminum-and-glass door solutions for villas, penthouses and other high-end projects, from drawing consultation through finished installation.",
              )}
            </p>
            <ul className="mt-6 space-y-4">
              {giaTri.map((d) => (
                <li key={d.so} className="flex gap-5 border-t border-inox pt-4">
                  <span className="w-6 pt-0.5 text-[13px] font-medium tabular-nums text-than-chi/45">{d.so}</span>
                  <div>
                    <p className="font-semibold">{d.t}</p>
                    <p className="mt-1 hidden text-[15px] leading-relaxed text-than-chi/70 sm:block">{d.m}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/gioi-thieu" className="nut nut-chinh mt-7">
              {L("Về chúng tôi", "About us")} <MuiTenDo />
            </Link>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- Sản phẩm nổi bật ---------- */
export function SanPhamKhoi() {
  return (
    <section className="overflow-hidden nen-nga khoi-doc">
      <div className="text-center">
        <NhanDo>{L("Sản phẩm", "Products")}</NhanDo>
        <h2 className="mt-0.5 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light tracking-[-0.01em] leading-[1.05]">{L("Hệ cửa nổi bật", "Featured door systems")}</h2>
      </div>
      <div className="mt-5">
        <SanPhamBangChuyen />
      </div>
    </section>
  );
}

/* ---------- Dịch vụ + số liệu ---------- */
export function DichVuKhoi() {
  const dv = [
    { so: "01", t: L("Tư vấn giải pháp kiến trúc, thiết kế", "Architectural and design consultation"), m: L("Đội kỹ thuật cùng kiến trúc sư chọn kiểu cửa phù hợp từng công trình.", "Our technical team works with architects to choose the right door type for each project."), anh: "/images/giai-phap/biet-thu-2.webp", pos: "50% 50%" },
    { so: "02", t: L("Cung cấp và lắp đặt", "Supply and installation"), m: L("Cung cấp hệ nhôm, phụ kiện và thi công, kiểm soát chất lượng đến khi nghiệm thu.", "We supply the aluminum system and hardware, install it, and control quality through to handover."), anh: NHA, pos: "70% 50%" },
    { so: "03", t: L("Dịch vụ hậu mãi", "After-sales service"), m: L("Bảo trì, hiệu chỉnh và hỗ trợ sau bàn giao.", "Maintenance, adjustment and support after handover."), anh: RESORT2, pos: "50% 50%" },
    { so: "04", t: L("Hỗ trợ đối tác", "Partner support"), m: L("Đào tạo kỹ thuật và bán hàng cho đại lý, nhà thầu.", "Technical and sales training for dealers and contractors."), anh: NHAO, pos: "50% 78%" },
  ];
  return (
    <section className="nen-sang khoi-doc">
      <Wrap>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <NhanDo>{L("Dịch vụ", "Services")}</NhanDo>
            <h2 className="mt-0.5 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light tracking-[-0.01em] leading-[1.05]">{L("Danh sách các dịch vụ", "Our services")}</h2>
            <p className="mt-5 max-w-xl text-base text-than-chi/75">
              {L(
                "Cửa đi, cửa sổ, vách kính và phụ kiện đồng bộ, đi cùng dịch vụ tư vấn, thi công và hậu mãi. GERTIO là đối tác cho chủ nhà, kiến trúc sư, công ty thiết kế và nhà thầu.",
                "Doors, windows, glass walls and matching hardware, backed by consultation, installation and after-sales service. GERTIO partners with homeowners, architects, design firms and contractors.",
              )}
            </p>
            <Link href="/he-cua" className="nut nut-chinh mt-7">
              {L("Khám phá ngay", "Explore now")}
            </Link>
            <QuyTrinhDongHanh />
          </div>

          <DichVuTruot muc={dv} />
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- Công trình theo loại ---------- */
export function CongTrinhKhoi() {
  const anh = [
    { src: BTHU, pos: "50% 50%" },
    { src: NHAPHO, pos: "50% 50%" },
    { src: RESORT, pos: "50% 50%" },
  ];
  return (
    <section className="nen-nga khoi-doc">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <NhanDo>{L("Công trình", "Projects")}</NhanDo>
            <h2 className="mt-0.5 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light tracking-[-0.01em] leading-[1.05]">{L("Không gian sống tiêu biểu", "Featured living spaces")}</h2>
          </div>
          <Link href="/cong-trinh" className="nut nut-dac">
            {L("Xem thêm công trình", "More projects")}
          </Link>
        </div>
        <ul className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
          {LOAI_DU_AN.map((l, i) => (
            <li key={l} className="w-[78%] shrink-0 snap-center md:w-auto">
              <Link href="/cong-trinh" className="group relative block aspect-[4/3] overflow-hidden md:aspect-auto md:h-[clamp(260px,52svh,480px)] rounded-[24px] bg-than-chi md:rounded-[32px]">
                <Image src={asset(anh[i].src)} alt={l} fill quality={60} sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" style={{ objectPosition: anh[i].pos }} />
                <div className="absolute inset-0 bg-than-chi/35" aria-hidden="true" />
                <NhanMinhHoa className="left-4 top-4" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 p-6 text-white md:p-8">
                  <h3 className="text-xl font-semibold md:text-2xl">{l}</h3>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent transition-transform duration-300 group-hover:translate-x-1">
                    <MuiTenDo />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

/* ---------- Dải chữ chạy + Vì sao chọn ---------- */
export function DaiChuChay() {
  /* Dải chữ trang trí, đã bỏ chuyển động lặp, chữ đậm 900 và chữ hoa (17/11/2026). */
  return (
    <div className="bg-than-chi py-8 text-white md:py-12" aria-hidden="true">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <p className="text-[clamp(2rem,4.2vw,3.5rem)] font-light leading-none tracking-[-0.01em]">
          {L("Cửa nhôm kiến trúc cao cấp", "Premium architectural aluminum doors")} <span className="text-white/40">·</span> GERTIO
        </p>
        <i className="kt-dai mt-5 block" />
      </div>
    </div>
  );
}

export function ViSaoKhoi() {
  const y = [
    { so: "01", t: L("Hệ nhôm cầu cách nhiệt", "Thermal-break aluminum"), m: L("Khung nhôm cầu cách nhiệt cho không gian êm và bền.", "Thermal-break aluminum frames for quiet, durable spaces.") },
    { so: "02", t: L("Tiêu chuẩn châu Âu", "European standards"), m: L("Hệ nhôm, phụ kiện và quy trình tham chiếu tiêu chuẩn châu Âu.", "Aluminum systems, hardware and processes that reference European standards.") },
    { so: "03", t: L("Đồng bộ đến thi công", "Coordinated through installation"), m: L("Một đầu mối từ hệ nhôm, phụ kiện đến lắp đặt và nghiệm thu.", "One point of contact from aluminum system and hardware through installation and handover.") },
  ];
  return (
    <section className="nen-toi pb-7 pt-9 text-white">
      <Wrap>
        <NhanDo>{L("Vì sao chọn GERTIO", "Why GERTIO")}</NhanDo>
        <h2 className="mt-3 max-w-3xl text-[clamp(1.625rem,2.6vw,2.5rem)] font-light tracking-[-0.01em] leading-[1.15]">{L("Sự thật về GERTIO", "The facts about GERTIO")}</h2>
        <ul className="mt-5 grid gap-px overflow-hidden rounded-[20px] bg-white/15 md:grid-cols-3 md:rounded-[24px]">
          {y.map((i) => (
            <li key={i.so} className="bg-than-chi p-5 md:p-7">
              <span className="kt-so block text-[13px] font-medium tabular-nums text-white/55">{i.so}</span>
              <h3 className="mt-5 text-xl font-semibold md:mt-6">{i.t}</h3>
              <p className="mt-2 text-[15px] font-light leading-relaxed text-white/75">{i.m}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/gioi-thieu" className="nut nut-chinh">
            {L("Tìm hiểu thêm về GERTIO", "Learn more about GERTIO")}
          </Link>
          <Link href="/hop-tac" className="nut nut-vien">
            {L("Trở thành đối tác", "Become a partner")}
          </Link>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- Hệ sinh thái đối tác ---------- */
export function DoiTacKhoi() {
  const nhom = [
    { t: L("Dành cho kiến trúc sư", "For architects"), m: L("Thư viện kỹ thuật, bản vẽ mặt cắt và tư vấn theo bản vẽ.", "Technical library, cross-section drawings and drawing-based advice."), href: "/danh-cho-kts" },
    { t: L("Dành cho nhà thầu", "For contractors"), m: L("Bóc tách khối lượng, phối hợp thi công và hỗ trợ kỹ thuật.", "Quantity take-off, installation coordination and technical support."), href: "/hop-tac" },
    { t: L("Dành cho đại lý", "For dealers"), m: L("Chương trình hợp tác phân phối, đào tạo sản phẩm và kỹ thuật.", "Distribution partnership program with product and technical training."), href: "/hop-tac" },
  ];
  return (
    <section className="nen-sang khoi-doc">
      <Wrap>
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <NhanDo>{L("Hệ sinh thái đối tác", "Partner ecosystem")}</NhanDo>
            <h2 className="mt-0.5 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light tracking-[-0.01em] leading-[1.05]">
              {L("Kết nối năng lực.", "Connecting expertise.")}
              <span className="block font-semibold">{L("Kiến tạo giá trị dài hạn.", "Building long-term value.")}</span>
            </h2>
            <Link href="/hop-tac" className="nut nut-chinh mt-7">
              {L("Khám phá chương trình hợp tác", "Explore the partner program")}
            </Link>
          </div>
          <ul className="divide-y divide-than-chi/15 border-y border-than-chi/15">
            {nhom.map((x) => (
              <li key={x.t}>
                <Link href={x.href} className="group flex items-center justify-between gap-6 py-5">
                  <div>
                    <h3 className="text-xl font-semibold group-hover:text-accent">{x.t}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-than-chi/70">{x.m}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:translate-x-1">
                    <MuiTenDo />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}

/* ---------- Tin tức ---------- */
export const BAI_SAP_CO = [
  { slug: "cua-truot-nang-khac-gi-cua-truot-thuong", loai: L("Kiến thức", "Know-how"), t: L("Cửa trượt nâng khác gì cửa trượt thường?", "How is a lift & slide door different from a standard sliding door?"), anh: VILLA, pos: "50% 72%" },
  { slug: "cach-doc-chi-so-uw-cua-cach-nhiet", loai: L("Kỹ thuật", "Technical"), t: L("Cách đọc chỉ số Uw của cửa cách nhiệt", "How to read the Uw value of a thermally insulated door"), anh: "/images/architecture/cong-trinh-08.webp", pos: "50% 50%" },
  { slug: "anode-hoa-hay-son-tinh-dien", loai: L("Hoàn thiện", "Finishes"), t: L("Anode hóa hay sơn tĩnh điện: chọn thế nào?", "Anodized or powder-coated: how to choose"), anh: "/images/bang-mau-vat-lieu-1.jpg", pos: "50% 50%" },
  { slug: "thanh-cau-cach-nhiet-trong-khung-nhom", loai: L("Cấu tạo", "Construction"), t: L("Thanh cầu cách nhiệt trong khung nhôm hoạt động thế nào?", "How does the thermal break in an aluminum frame work?"), anh: "/images/mat-cat-khung-cua.jpg", pos: "50% 45%" },
];

export function TinTucKhoi() {
  return (
    <section className="nen-sang khoi-doc">
      <Wrap>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <NhanDo>{L("Tin tức", "News")}</NhanDo>
            <h2 className="mt-0.5 text-[clamp(1.625rem,2.6vw,2.5rem)] font-light tracking-[-0.01em] leading-[1.05]">{L("Kiến thức và câu chuyện công trình", "Know-how and project stories")}</h2>
          </div>
          <Link href="/tin-tuc" className="nut nut-dac">
            {L("Xem thêm bài viết", "More articles")}
          </Link>
        </div>
        {/* Bố cục bento 4 thẻ: một thẻ lớn bên trái; bên phải một thẻ ngang phía trên và hai thẻ nhỏ phía dưới; chữ đặt trên ảnh */}
        <ul className="mt-5 grid gap-3 md:grid-cols-2 md:gap-4 lg:h-[472px] lg:grid-cols-[1.25fr_1fr_1fr] lg:grid-rows-2">
          {BAI_SAP_CO.map((b, i) => {
            const bai = BAI_VIET.find((x) => x.slug === b.slug);
            const lon = i === 0;
            return (
              <li key={b.slug} className={lon ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : i === 1 ? "md:col-span-2 lg:col-span-2" : ""}>
                <Link
                  href={`/tin-tuc/${bai?.slug ?? ""}`}
                  className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[18px] bg-than-chi p-4 text-white md:rounded-[22px] md:p-6 ${
                    lon ? "aspect-[4/3] lg:aspect-auto" : i === 1 ? "aspect-[16/9] md:aspect-[21/9] lg:aspect-auto" : "aspect-[16/10] lg:aspect-auto"
                  }`}
                >
                  <Image
                    src={asset(b.anh)}
                    alt=""
                    fill
                    quality={60}
                    sizes={lon ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 28vw, 100vw"}
                    className="object-cover"
                    style={{ objectPosition: b.pos }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a0b]/90 via-[#0c0a0b]/25 to-[#0c0a0b]/10" aria-hidden="true" />
                  <span className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-than-chi/70 px-3 py-1.5 text-[13px] font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    {b.loai}
                  </span>
                  <div className="relative z-10 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className={`font-medium leading-snug ${lon ? "text-[clamp(1.35rem,2.1vw,2rem)]" : "text-[clamp(1.1rem,1.5vw,1.375rem)]"}`}>{b.t}</h3>
                      {lon && bai && <p className="mt-2 hidden max-w-md text-[15px] font-light leading-relaxed text-white/75 md:block">{bai.tomTat}</p>}
                    </div>
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/15 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17 17 7M8 7h9v9" />
                      </svg>
                    </span>
                  </div>
                  <span className="sr-only">{L("Đọc bài", "Read article")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Wrap>
    </section>
  );
}

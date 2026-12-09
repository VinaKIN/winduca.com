import Image from "next/image";
import Link from "next/link";
import { CanhMinhHoa, MatCat2D } from "./Illustration";
import { Faq } from "./Faq";
import { LeadForm } from "./LeadForm";
import { HomeFormTabs } from "./HomeFormTabs";
import { Section, Wrap, NhanMinhHoa } from "./ui";
import { asset } from "@/lib/asset";
import { L } from "@/lib/lang";
import { CONG_TRINH_MINH_HOA, FAQ_CHUNG, KIEU_CUA } from "@/lib/site";

export function TuyenNgonVaBaThe() {
  const the = [
    { id: "khoi-kts", nhan: L("Kiến trúc sư & nhà thiết kế", "Architects & designers"), mota: L("Tài liệu kỹ thuật, mặt cắt và tư vấn theo bản vẽ.", "Technical documents, cross-sections and drawing-based advice."), cta: L("Xem tài liệu", "View documents") },
    { id: "khoi-chu-nha", nhan: L("Chủ nhà", "Homeowners"), mota: L("Chạm vào chất liệu trước khi quyết định.", "Touch the materials before you decide."), cta: L("Xem trải nghiệm", "See the experience") },
    { id: "khoi-nha-thau", nhan: L("Nhà thầu", "Contractors"), mota: L("Gửi bản vẽ, nhận bóc tách từ đội kỹ thuật.", "Send drawings, get a quantity take-off from our technical team."), cta: L("Gửi bản vẽ", "Send drawings") },
  ];
  return (
    <section id="tuyen-ngon" className="relative overflow-hidden bg-white text-than-chi nen-luoi">
      <span
        aria-hidden="true"
        className="so-lon pointer-events-none absolute -top-4 right-4 hidden select-none md:right-10 md:block"
      >
        02
      </span>
      <Wrap className="relative py-24 md:py-40">
        <div className="grid gap-5 md:grid-cols-[14rem_1fr] md:gap-12">
          <div>
            <p className="nhan-muc text-than-chi/65">{L("Dành cho ai", "Who it is for")}</p>
            <div className="mt-4 h-px w-14 bg-accent" />
          </div>
          <p className="tieu-de max-w-4xl text-[clamp(1.9rem,4.6vw,4rem)] [text-wrap:balance]">
            {L("Chúng tôi chọn sự bền bỉ thay vì phô trương.", "We choose durability over show.")}
          </p>
        </div>

        {/* ba lối vào: lưới đường kẻ mảnh, hover có vạch Champagne chạy */}
        <ul className="mt-16 grid gap-px border border-inox/70 bg-inox/70 md:mt-24 md:grid-cols-3">
          {the.map((t, i) => (
            <li key={t.id} className="bg-white">
              <a
                href={`#${t.id}`}
                className="group relative flex h-full min-h-[17rem] flex-col justify-between p-8 transition-colors duration-500 hover:bg-nga md:p-10"
              >
                <span className="absolute left-0 top-0 h-px w-0 bg-accent transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                <span className="so-lon !text-[3.5rem] leading-none">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="tieu-de block text-2xl">{t.nhan}</span>
                  <span className="mt-3 block text-sm font-light text-than-chi/75">{t.mota}</span>
                  <span className="mt-8 flex items-center gap-3 text-sm font-semibold text-than-chi">
                    {t.cta}
                    <span className="h-px w-8 bg-accent transition-all duration-500 group-hover:w-14" aria-hidden="true" />
                    <span className="h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  );
}

export function KhoiKTS() {
  const tep = [
    { ten: L("Mặt cắt DWG — Cửa trượt nâng", "DWG cross-section: Lift & slide door"), loai: "DWG · PDF" },
    { ten: L("Mô hình BIM (Revit, IFC)", "BIM models (Revit, IFC)"), loai: "RFA · IFC" },
    { ten: L("Catalog kỹ thuật", "Technical catalog"), loai: "PDF" },
  ];
  return (
    <Section
      id="khoi-kts"
      tone="nga"
      nhan={L("03 / 09 · Kiến trúc sư & nhà thiết kế", "03 / 09 · Architects & designers")}
      tieuDe={L("Tài liệu kỹ thuật, sẵn sàng cho bản vẽ của bạn.", "Technical documents, ready for your drawings.")}
      moTa={L("Thư viện mặt cắt, mô hình BIM và hồ sơ kỹ thuật cho từng kiểu cửa. Đang được hoàn thiện cùng đội kỹ thuật.", "A library of cross-sections, BIM models and technical files for each door type. Being completed with our technical team.")}
    >
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <MatCat2D className="aspect-[4/3]" />
        <div>
          <ul className="divide-y divide-than-chi/15 border-y border-than-chi/15">
            {tep.map((t) => (
              <li key={t.ten} className="flex items-center justify-between gap-4 py-5">
                <span>
                  <span className="block text-sm font-semibold">{t.ten}</span>
                  <span className="mt-1 block text-xs text-than-chi/65">{t.loai}</span>
                </span>
                <span className="rounded-sm border border-than-chi/30 px-2 py-1 text-xs">{L("Sắp có", "Coming soon")}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/danh-cho-kts#thu-vien" className="nut nut-dac">
              {L("Tải thư viện kỹ thuật", "Download the technical library")}
            </Link>
            <Link href="/danh-cho-kts#tu-van" className="nut nut-vien-sang">
              {L("Gửi bản vẽ để tư vấn", "Send drawings for advice")}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function KhoiChuNha() {
  const noiDau = [
    { t: L("Một căn phòng yên tĩnh hơn", "A quieter room"), m: L("Mặt kính rộng mà vẫn giữ được sự êm dịu khi tiếng ồn bên ngoài bớt đi.", "Wide glass that stays calm as outside noise fades.") },
    { t: L("Mát mẻ, dễ chịu quanh năm", "Cool and comfortable all year"), m: L("Thanh cầu cách nhiệt giúp khung cửa không trở thành đường dẫn nhiệt thẳng vào nhà.", "The thermal break keeps the frame from becoming a direct path for heat into the home.") },
    { t: L("Kín khít trước mưa gió", "Sealed against wind and rain"), m: L("Gioăng ôm sát khung và kính giúp bộ cửa đóng kín khít hơn, nhất là ở vùng thời tiết khắc nghiệt.", "Gaskets that hug the frame and glass help the door close tighter, especially in harsh weather.") },
  ];
  return (
    <Section
      id="khoi-chu-nha"
      tone="nga"
      nhan={L("05 / 09 · Chủ nhà", "05 / 09 · Homeowners")}
      tieuDe={L("Chạm vào chất liệu, trước khi quyết định.", "Touch the materials before you decide.")}
      moTa={L("Nhận hộp mẫu góc nhôm tại nhà, hoặc đặt lịch trải nghiệm tại showroom GERTIO.", "Receive an aluminum corner sample box at home, or book a visit to the GERTIO showroom.")}
    >
      <div className="grid gap-px border border-than-chi/15 bg-than-chi/15 md:grid-cols-3">
        {noiDau.map((n, i) => (
          <div key={n.t} className="bg-white p-8">
            <span className="nhan-muc text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="tieu-de mt-6 text-xl">{n.t}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-than-chi/80">{n.m}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-than-chi">
          <Image
            src={asset("/images/chu-nha.jpg")}
            alt={L("Phòng khách mở ra hồ bơi qua cửa kính lớn", "Living room opening onto the pool through large glass doors")}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <NhanMinhHoa className="left-3 top-3" />
        </div>
        <div>
          <p className="nhan-muc text-than-chi/70">{L("Hoàn thiện & cảm giác chạm", "Finish & feel")}</p>
          <h3 className="tieu-de mt-4 text-2xl md:text-3xl">{L("Bề mặt anode hóa và sơn tĩnh điện", "Anodized and powder-coated finishes")}</h3>
          <p className="mt-4 text-than-chi/80">
            {L(
              "Hai cách hoàn thiện cho khung nhôm, đồng bộ với phụ kiện và kính hộp tràn viền. Anh chị có thể chạm và so màu ngay trong hộp mẫu.",
              "Two finishes for the aluminum frame, matched to the hardware and edge-to-edge insulated glass. You can touch and compare colors right in the sample box.",
            )}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/trai-nghiem#sample-box" className="nut nut-dac">
              {L("Nhận hộp mẫu góc nhôm", "Get an aluminum corner sample box")}
            </Link>
            <Link href="/trai-nghiem#showroom" className="nut nut-vien-sang">
              {L("Đặt lịch xem showroom", "Book a showroom visit")}
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}

export function KhoiNhaThau() {
  return (
    <Section
      id="khoi-nha-thau"
      tone="sang"
      nhan={L("06 / 09 · Nhà thầu", "06 / 09 · Contractors")}
      tieuDe={L("Gửi bản vẽ, nhận bóc tách.", "Send drawings, get a take-off.")}
      moTa={L("Đội kỹ thuật GERTIO đề xuất giải pháp và bóc tách theo bản vẽ của công trình. Chúng tôi không hỏi ngân sách.", "The GERTIO technical team proposes solutions and prepares a take-off from your project drawings. We do not ask about budget.")}
    >
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
        <aside className="lg:sticky lg:top-32 lg:self-start">
          <ol className="space-y-8">
            {[
              [L("Gửi bản vẽ", "Send drawings"), L("PDF, DWG, JPG hoặc PNG, tối đa 30MB.", "PDF, DWG, JPG or PNG, up to 30MB.")],
              [L("Đội kỹ thuật bóc tách", "Our team prepares the take-off"), L("Đề xuất giải pháp và chi tiết theo bản vẽ.", "We propose solutions and details based on your drawings.")],
              [L("Trao đổi, hoàn thiện", "Discuss and refine"), L("Qua điện thoại, Zalo, email hoặc họp online.", "By phone, Zalo, email or online meeting.")],
            ].map(([t, m], i) => (
              <li key={t} className="flex gap-5">
                <span className="so-lon !text-[2.5rem] leading-none">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="tieu-de block text-lg">{t}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-than-chi/75">{m}</span>
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-than-chi/15 pt-6 text-xs text-than-chi/65">
            {L("Bản vẽ chỉ dùng để tư vấn cho đúng công trình này, không chia sẻ cho bên thứ ba và được xóa sau 30 ngày.", "Drawings are used only to advise on this project, are not shared with third parties, and are deleted after 30 days.")}
          </p>
        </aside>
        <div className="border border-than-chi/15 bg-white p-6 shadow-[0_1px_0_0_rgba(43,43,45,0.04)] md:p-10">
          <LeadForm loai="ban-ve" tone="sang" />
        </div>
      </div>
    </Section>
  );
}

export function QuyTrinh() {
  const buoc = [
    { t: L("Tư vấn & khảo sát", "Consultation & survey"), m: L("Trao đổi nhu cầu và đo đạc thực tế tại công trình.", "We discuss your needs and measure on site.") },
    { t: L("Hộp mẫu tận nơi", "Sample box delivered"), m: L("Mang góc nhôm và màu hoàn thiện đến để anh chị chạm, so.", "We bring aluminum corners and finish colors for you to touch and compare.") },
    { t: L("Gia công chính xác", "Precision fabrication"), m: L("Gia công theo bản vẽ tại xưởng GERTIO.", "Fabricated to your drawings at the GERTIO workshop.") },
    { t: L("Lắp đặt hoàn thiện", "Finished installation"), m: L("Đội kỹ thuật lắp đặt tại công trình.", "Our technical team installs on site.") },
    { t: L("Bảo hành & bảo trì", "Warranty & maintenance"), m: L("Theo chính sách công bố của GERTIO.", "Per GERTIO's published policy.") },
  ];
  return (
    <Section id="quy-trinh" tone="nga" nhan={L("07 / 09 · Quy trình", "07 / 09 · Process")} tieuDe={L("Từ buổi tư vấn đến ngày bàn giao.", "From the first consultation to handover day.")}>
      <ol className="grid gap-0 md:grid-cols-5">
        {buoc.map((b, i) => (
          <li key={b.t} className="relative border-t border-accent pt-8 md:pr-6">
            <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rotate-45 bg-accent" aria-hidden="true" />
            <span className="nhan-muc text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="tieu-de mt-3 text-lg">{b.t}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-than-chi/80">{b.m}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function CongTrinhMinhHoa() {
  return (
    <Section
      id="cong-trinh"
      tone="sang"
      nhan={L("08 / 09 · Cảm hứng & tham chiếu", "08 / 09 · Inspiration & reference")}
      tieuDe={L("Cảm hứng từ những không gian sống.", "Inspiration from living spaces.")}
    >
      {/* Ba hình tiêu biểu, đều nhau, thay vì lưới sáu ô lệch (gọn hơn) */}
      <ul className="grid gap-6 md:grid-cols-3">
        {CONG_TRINH_MINH_HOA.slice(0, 3).map((c, i) => (
          <li key={c.slug}>
            <Link href={`/cong-trinh/${c.slug}`} className="group block">
              <CanhMinhHoa seed={i + 1} className="aspect-[4/5] transition-transform duration-700 group-hover:scale-[1.015]" />
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-than-chi/15 pb-3">
                <p className="text-sm font-semibold">{c.ten}</p>
                <p className="shrink-0 text-xs text-than-chi/65">{c.khuVuc}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10">
        <Link href="/cong-trinh" className="nut nut-vien-sang">
          {L("Xem tất cả công trình", "View all projects")}
        </Link>
      </p>
    </Section>
  );
}

export function FaqVaForm() {
  return (
    <>
      <Section id="faq" tone="nga" nhan={L("09 / 09 · Câu hỏi thường gặp", "09 / 09 · Frequently asked questions")} tieuDe={L("Những điều anh chị thường hỏi.", "What people often ask.")}>
        <Faq muc={FAQ_CHUNG} />
      </Section>
      <Section
        id="dang-ky"
        tone="sang"
        nhan={L("Đăng ký", "Sign up")}
        tieuDe={L("Bắt đầu cho ngôi nhà của bạn", "Start with your home")}
        moTa={L("Nhận hộp mẫu góc nhôm, hoặc đăng ký lịch tư vấn trực tiếp từ chuyên viên GERTIO.", "Get an aluminum corner sample box, or book a consultation with a GERTIO specialist.")}
      >
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="nhan-muc text-than-chi/70">{L("Liên hệ trực tiếp", "Contact us directly")}</p>
            <a href="tel:0947686668" className="tieu-de mt-4 block text-3xl hover:text-accent md:text-4xl">
              0947 686 668
            </a>
            <ul className="mt-8 space-y-4 border-t border-than-chi/15 pt-6 text-[15px] leading-relaxed text-than-chi/80">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                {L("Chúng tôi không hỏi ngân sách và không đăng giá.", "We do not ask about budget and do not publish prices.")}
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                {L("Chuyên viên liên hệ trong giờ làm việc.", "A specialist will contact you during business hours.")}
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                {L("Địa chỉ nhận hộp mẫu được hỏi qua điện thoại, không thu trên website.", "We ask for the sample box delivery address by phone, not on the website.")}
              </li>
            </ul>
          </aside>
          <div className="border border-than-chi/15 bg-white p-6 md:p-10">
            <HomeFormTabs kieuCuaMacDinh={KIEU_CUA[0].ten} />
          </div>
        </div>
      </Section>
    </>
  );
}

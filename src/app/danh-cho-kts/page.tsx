import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { MatCat2D } from "@/components/Illustration";
import { SaoChep } from "@/components/SaoChep";
import { ThuVienKts } from "@/components/ThuVienKts";
import { Faq } from "@/components/Faq";
import { PageHero, Section } from "@/components/ui";
import { asset } from "@/lib/asset";
import { L } from "@/lib/lang";
import { KIEU_CUA } from "@/lib/site";

export const metadata: Metadata = {
  title: L("Dành cho kiến trúc sư | Thư viện kỹ thuật GERTIO", "For architects | GERTIO technical library"),
  description: L(
    "Thư viện kỹ thuật, mô tả kỹ thuật mẫu và tư vấn chi tiết theo bản vẽ dành cho kiến trúc sư và nhà thiết kế.",
    "A technical library, sample technical descriptions and detailed drawing-based advice for architects and designers.",
  ),
};

/** Mô tả kỹ thuật mẫu: CHỈ định tính. Số liệu chỉ thêm khi có phiếu kiểm định. */
function moTaKyThuat(ten: string, cachMo: string): string {
  return [
    L(`${ten} — hệ nhôm cầu cách nhiệt tiêu chuẩn châu Âu, thương hiệu GERTIO.`, `${ten} — a European-standard thermal-break aluminum system, GERTIO brand.`),
    L(`Cách mở: ${cachMo.toLowerCase()}.`, `Opening: ${cachMo.toLowerCase()}.`),
    L("Khung nhôm gồm hai nửa liên kết bằng thanh cầu cách nhiệt polyamide.", "The aluminum frame has two halves joined by a polyamide thermal-break bar."),
    L("Bề mặt hoàn thiện: anode hóa hoặc sơn tĩnh điện, màu theo chỉ định của chủ đầu tư.", "Finish: anodized or powder-coated, in the color specified by the owner."),
    L("Kính hộp, gioăng EPDM ôm sát khung và kính.", "Insulated glass units, with EPDM gaskets that fit tight to the frame and glass."),
    L("Phụ kiện đồng bộ màu và đường nét với khung cửa; tay nắm khắc chữ GERTIO.", "Hardware matched in color and lines to the door frame; handles engraved with GERTIO."),
    L("Gia công chính xác theo bản vẽ kiến trúc tại xưởng GERTIO; lắp đặt tại công trình.", "Precision fabrication to the architectural drawings at the GERTIO workshop; installation on site."),
    L("Thông số kỹ thuật (hệ số truyền nhiệt, độ kín, tải gió): theo kết quả kiểm định khi có xác nhận.", "Technical specifications (thermal transmittance, air tightness, wind load): per test results once confirmed."),
  ].join("\n");
}

const PORTAL: { t: string; m: string; href?: string; nut?: string; anh?: string }[] = [
  { t: L("Thư viện catalog", "Catalog library"), m: L("Catalog các hệ cửa của GERTIO.", "Catalogs of GERTIO door systems."), anh: "/images/materials/showroom-display.webp" },
  { t: L("Mặt cắt DWG", "DWG cross-sections"), m: L("Bản vẽ mặt cắt cho hồ sơ thiết kế.", "Cross-section drawings for design packages."), anh: "/images/mat-cat-khung-cua.jpg" },
  { t: L("Mô hình BIM", "BIM models"), m: L("Mô hình BIM dùng trong phần mềm thiết kế.", "BIM models for use in design software."), anh: "/images/engineering/exploded-windows.webp" },
  { t: L("Hồ sơ kỹ thuật PDF", "PDF technical files"), m: L("Mô tả kỹ thuật và hồ sơ năng lực.", "Technical descriptions and company profile."), anh: "/images/engineering/section-drawing-2.webp" },
  { t: L("Bảng màu vật liệu", "Material color chart"), m: L("Màu hoàn thiện cho khung cửa.", "Finish colors for door frames."), anh: "/images/bang-mau-vat-lieu-1.jpg", href: "/he-cua/cua-truot-nang", nut: L("Xem màu", "See colors") },
  { t: L("Hướng dẫn lắp đặt", "Installation guide"), m: L("Tài liệu hướng dẫn cho nhà thầu.", "A guide for contractors."), anh: "/images/khoan-rap-chi-tiet.jpg" },
  { t: L("Gửi bản vẽ để tư vấn", "Send drawings for advice"), m: L("Gửi bản vẽ, nhận đề xuất giải pháp và chi tiết.", "Send drawings, get a proposed solution and details."), href: "#tu-van", nut: L("Gửi bản vẽ", "Send drawings") },
  { t: L("Đăng ký nhận tài liệu", "Register for documents"), m: L("Để lại thông tin để được báo khi có tài liệu mới.", "Leave your details to be notified when new documents are available."), href: "#thu-vien", nut: L("Đăng ký", "Register") },
];

const FAQ_KTS = [
  {
    q: L("Tôi có thể tải tệp DWG ngay không?", "Can I download DWG files right now?"),
    a: L(
      "Các tệp DWG, BIM và catalog đang được hoàn thiện cùng đội kỹ thuật. Anh chị đăng ký ở mục Thư viện để được báo khi có tệp.",
      "The DWG, BIM and catalog files are being completed with the technical team. Register in the Library section to be notified when files are available.",
    ),
  },
  {
    q: L("GERTIO hỗ trợ kiến trúc sư những gì?", "How does GERTIO support architects?"),
    a: L(
      "Quyền lợi dành cho kiến trúc sư là tài liệu kỹ thuật, hỗ trợ kỹ thuật theo bản vẽ và mẫu vật để chạm thử.",
      "Architects get technical documents, drawing-based technical support and physical samples to touch and test.",
    ),
  },
  {
    q: L("Bản vẽ của tôi được xử lý thế nào?", "How are my drawings handled?"),
    a: L(
      "Bản vẽ chỉ dùng để tư vấn cho đúng công trình đó, không chia sẻ cho bên thứ ba, được xóa sau 30 ngày. Anh chị có thể yêu cầu xóa sớm.",
      "Drawings are used only to advise on that project, are never shared with third parties and are deleted after 30 days. You can ask for earlier deletion.",
    ),
  },
  {
    q: L("Chi tiết GERTIO đề xuất có thay thế thiết kế của tôi không?", "Do GERTIO's proposed details replace my design?"),
    a: L(
      "Không. Đó là chi tiết và giải pháp tham khảo. Kiến trúc sư chịu trách nhiệm thiết kế cuối cùng của công trình.",
      "No. They are reference details and solutions. The architect remains responsible for the final design.",
    ),
  },
];

export default function DanhChoKts() {
  return (
    <>
      <PageHero
        anhPhai="/images/xuong/ban-ve-chuyen-gia-v2.webp"
        viTriAnh="center 40%"
        chuThichAnh={L("Giải thích mặt cắt kỹ thuật", "Explaining a technical cross-section")}
        nhan={L("Kiến trúc sư & nhà thiết kế", "Architects & designers")}
        tieuDe={L("Tài liệu kỹ thuật, sẵn sàng cho bản vẽ của bạn.", "Technical documents, ready for your drawings.")}
        moTa={L("Thư viện mặt cắt, mô hình BIM, hồ sơ kỹ thuật và tư vấn chi tiết theo bản vẽ cho từng kiểu cửa.", "A library of cross-sections, BIM models and technical files, plus detailed drawing-based advice for each door type.")}
      >
        <a href="#thu-vien" className="nut nut-chinh">
          {L("Tải thư viện kỹ thuật", "Download the technical library")}
        </a>
        <a href="#tu-van" className="nut nut-vien">
          {L("Gửi bản vẽ để tư vấn", "Send drawings for advice")}
        </a>
      </PageHero>

      <Section gon tone="sang" nhan="Technical Portal" tieuDe={L("Cổng tài liệu kỹ thuật", "Technical document portal")} moTa={L("Tệp chỉ hiện nút tải khi đã được kiểm duyệt và có quyền phân phối.", "A file shows a download button only once it has been reviewed and cleared for distribution.")}>
        <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {PORTAL.map((x) => (
            <li key={x.t} className="flex min-w-[72%] snap-start flex-col rounded-[20px] border border-than-chi/10 bg-white p-5 md:min-w-0">
              {x.anh && (
                <div className="relative -mx-5 -mt-5 mb-3 h-20 overflow-hidden rounded-t-[20px] bg-than-chi">
                  <Image src={asset(x.anh)} alt={x.t} fill quality={60} sizes="25vw" className="object-cover" />
                </div>
              )}
              <h3 className="text-lg font-semibold">{x.t}</h3>
              <p className="mt-1.5 flex-1 text-[15px] leading-relaxed text-than-chi/70">{x.m}</p>
              {x.href ? (
                <a href={x.href} className="mt-4 text-sm font-semibold tracking-[0.02em] text-accent">
                  {x.nut}
                </a>
              ) : (
                <span className="mt-4 text-sm font-medium text-than-chi/65">{L("Sắp có", "Coming soon")}</span>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section gon tone="nga" nhan={L("Cấu tạo & mặt cắt", "Construction & cross-sections")} tieuDe={L("Hình minh họa cấu tạo nhôm kính", "Illustrations of aluminum-glass construction")} moTa={L("Hình tham khảo về cấu tạo profile, kính và gioăng. Bản vẽ và mặt cắt chính thức của GERTIO sẽ thay thế khi được xác nhận.", "Reference images of profile, glass and gasket construction. GERTIO's official drawings and cross-sections will replace them once confirmed.")}>
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {["profile-1", "profile-2", "profile-3", "profile-4", "section-drawing-1"].map((n) => (
            <li key={n} className="relative h-[24svh] min-h-[140px] overflow-hidden rounded-[16px] bg-white">
              <Image src={asset(`/images/engineering/${n}.webp`)} alt={L("Hình minh họa cấu tạo profile nhôm", "Illustration of aluminum profile construction")} fill quality={60} sizes="(min-width: 768px) 20vw, 50vw" className="object-cover" />
            </li>
          ))}
        </ul>
      </Section>

      <Section gon id="thu-vien" tone="nga" nhan={L("Thư viện kỹ thuật", "Technical library")} tieuDe="DWG · PDF · BIM" moTa={L("Các tệp đang được hoàn thiện. Đăng ký để được báo khi có tệp.", "The files are being completed. Register to be notified when they are available.")}>
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <ThuVienKts />
        <div className="border-than-chi/15 lg:border-l lg:pl-8">
          <h3 className="tieu-de text-xl">{L("Đăng ký nhận tài liệu", "Register for documents")}</h3>
          <div className="mt-6">
            <LeadForm loai="tai-lieu" tone="sang" />
          </div>
        </div>
        </div>
      </Section>

      <Section gon tone="sang" nhan={L("Xem trước mặt cắt 2D", "2D cross-section preview")} tieuDe={L("Mặt cắt nét mảnh, có đường kích thước.", "Fine-line cross-section with dimension lines.")} moTa={L("Đây là hình minh họa. Giá trị kích thước sẽ hiển thị khi có bản vẽ kỹ thuật được xác nhận.", "This is an illustration. Dimension values will appear once confirmed technical drawings are available.")}>
        <MatCat2D className="mx-auto aspect-[4/3] max-h-[46svh] max-w-xl" />
      </Section>

      <Section gon tone="nga" nhan={L("Mô tả kỹ thuật mẫu", "Sample technical descriptions")} tieuDe={L("Mô tả để dán vào thuyết minh hoặc hồ sơ mời thầu.", "Descriptions to paste into design statements or tender documents.")} moTa={L("Văn bản định tính, chưa có số liệu kỹ thuật. Số liệu sẽ được bổ sung cùng nguồn kiểm định.", "Qualitative text with no technical figures yet. Figures will be added together with their test sources.")}>
        <div className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
          {KIEU_CUA.map((k) => {
            const nd = moTaKyThuat(k.ten, k.cachMo);
            return (
              <article key={k.slug} className="min-w-[82%] snap-start border border-than-chi/20 p-6 lg:min-w-0">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="tieu-de text-lg">{k.ten}</h3>
                  <SaoChep noiDung={nd} />
                </div>
                <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-than-chi/85">{nd}</pre>
              </article>
            );
          })}
        </div>
      </Section>

      <Section gon id="tu-van" tone="sang" nhan={L("Tư vấn chi tiết theo bản vẽ", "Detailed drawing-based advice")} tieuDe={L("Gửi bản vẽ, nhận đề xuất giải pháp và chi tiết.", "Send drawings, get a proposed solution and details.")}>
        <ol className="grid gap-6 md:grid-cols-3">
          {[
            [L("Gửi bản vẽ", "Send your drawings"), L("PDF, DWG, JPG hoặc PNG, tối đa 30MB.", "PDF, DWG, JPG or PNG, up to 30MB.")],
            [L("Đội kỹ thuật đề xuất", "The technical team proposes"), L("Giải pháp và chi tiết tham khảo theo bản vẽ.", "Reference solutions and details based on your drawings.")],
            [L("Trao đổi, hoàn thiện", "Discuss and refine"), L("Qua điện thoại, Zalo, email hoặc họp online.", "By phone, Zalo, email or online meeting.")],
          ].map(([t, m], i) => (
            <li key={t} className="border-t border-accent pt-6">
              <span className="nhan-muc text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="tieu-de mt-3 text-lg">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-than-chi/80">{m}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-than-chi/70">
          {L("Chi tiết GERTIO đề xuất mang tính tham khảo; kiến trúc sư chịu trách nhiệm thiết kế cuối cùng.", "GERTIO's proposed details are for reference; the architect remains responsible for the final design.")}
        </p>
      </Section>

      <Section gon tone="nga" tieuDe={L("Gửi bản vẽ để tư vấn", "Send drawings for advice")} moTa={L("Chúng tôi không hỏi ngân sách.", "We do not ask about budget.")}>
        <LeadForm loai="ban-ve" tone="sang" cot={3} />
      </Section>

      <Section tone="sang" nhan={L("Trao đổi trực tiếp", "Talk in person")} tieuDe={L("Đặt lịch trao đổi 1-1 hoặc đưa khách đến showroom.", "Book a 1-on-1 conversation or bring your client to the showroom.")}>
        <p className="max-w-2xl text-than-chi/80">
          {L("Anh chị có thể đặt lịch trao đổi trực tuyến hoặc tại showroom.", "You can book a conversation online or at the showroom.")}{" "}
          <Link href="/trai-nghiem#showroom" className="underline">
            {L("Đặt lịch", "Book a visit")}
          </Link>
          {L(", và ghi chú “Đặt lịch cho khách của tôi” nếu anh chị muốn dẫn khách đến xem.", ", and add the note “Booking for my client” if you want to bring a client to see it.")}
        </p>
      </Section>

      <Section tone="sang" nhan={L("Câu hỏi", "Questions")} tieuDe={L("Câu hỏi thường gặp", "Frequently asked questions")} className="border-t border-than-chi/10">
        <Faq muc={FAQ_KTS} />
      </Section>
    </>
  );
}

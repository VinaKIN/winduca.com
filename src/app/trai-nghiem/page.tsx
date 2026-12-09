import type { Metadata } from "next";
import { HopMau } from "@/components/HopMau";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, Section } from "@/components/ui";
import { DIA_CHI, HOTLINE, HOTLINE_TEL, MAPS_URL } from "@/lib/site";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Trải nghiệm GERTIO — Hộp mẫu góc nhôm & Showroom", "Experience GERTIO — Aluminum Corner Sample Box & Showroom"),
  description: L(
    "Nhận hộp mẫu góc nhôm tại nhà, hoặc đặt lịch trải nghiệm tại showroom GERTIO.",
    "Get an aluminum corner sample box at home, or book a visit to the GERTIO showroom.",
  ),
};

export default function TraiNghiem() {
  return (
    <>
      <PageHero
        anhPhai="/images/xuong/thanh-nhom-tay-nam-v2.webp"
        viTriAnh="center 58%"
        chuThichAnh={L("Mẫu góc nhôm và tay nắm", "Aluminum corner sample and handle")}
        nhan={L("Trải nghiệm", "Experience")}
        tieuDe={L("Chạm vào chất liệu, trước khi quyết định.", "Touch the material before you decide.")}
        moTa={L("Nhận hộp mẫu góc nhôm tại nhà, hoặc đặt lịch trải nghiệm tại showroom GERTIO.", "Get an aluminum corner sample box at home, or book a visit to the GERTIO showroom.")}
      >
        <a href="#sample-box" className="nut nut-chinh">
          {L("Nhận hộp mẫu góc nhôm", "Get an aluminum corner sample box")}
        </a>
        <a href="#showroom" className="nut nut-vien">
          {L("Đặt lịch xem showroom", "Book a showroom visit")}
        </a>
      </PageHero>

      {/* Sample Box */}
      <Section gon id="sample-box" tone="sang" nhan={L("01 · Hộp mẫu", "01 · Sample box")} tieuDe={L("Hộp mẫu góc nhôm tận nơi", "An aluminum corner sample box, delivered")} moTa={L("Bốn món trong hộp mẫu, để anh chị chạm và so với không gian nhà mình.", "Four items in the sample box, so you can touch them and compare against your own space.")}>
        <HopMau />
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            [L("Chuyên viên liên hệ xác nhận", "A specialist confirms"), L("Chúng tôi gọi hoặc nhắn Zalo để xác nhận đăng ký.", "We call or message you on Zalo to confirm your request.")],
            [L("Hỏi địa chỉ nhận hộp", "We ask for your address"), L("Địa chỉ được hỏi qua điện thoại, không thu trên website.", "Your address is requested by phone, never collected on the website.")],
            [L("Giao hộp mẫu", "Sample box delivery"), L("Chính sách nhận hộp mẫu sẽ được công bố khi có xác nhận.", "The sample box policy will be published once confirmed.")],
          ].map(([t, m], i) => (
            <li key={t} className="border-t border-accent pt-6">
              <span className="nhan-muc text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="tieu-de mt-3 text-lg">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-than-chi/80">{m}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section gon tone="nga" tieuDe={L("Đăng ký nhận hộp mẫu", "Request a sample box")} moTa={L("Chúng tôi không hỏi ngân sách và không đăng giá.", "We don't ask about budget and we don't publish pricing.")}>
        <LeadForm loai="sample-box" tone="sang" />
      </Section>

      {/* Showroom */}
      <Section gon id="showroom" tone="sang" nhan={L("02 · Showroom", "02 · Showroom")} tieuDe={L("Showroom GERTIO", "The GERTIO showroom")} moTa={L("Xem cửa mẫu, chạm vật liệu và trao đổi bản vẽ cùng chuyên viên tư vấn.", "See sample doors, touch the materials and go over your drawings with a consultant.")}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <ol className="space-y-6">
              {[
                [L("Đón tiếp", "Welcome"), L("Chuyên viên tư vấn GERTIO đón anh chị theo lịch đã hẹn.", "A GERTIO consultant welcomes you at your scheduled time.")],
                [L("Xem cửa mẫu", "See the sample doors"), L("Xem các kiểu cửa và cảm nhận vận hành.", "Look at the door types and feel how they operate.")],
                [L("Chạm mẫu & chọn màu", "Touch samples & choose a color"), L("So màu hoàn thiện và chi tiết phụ kiện.", "Compare finish colors and hardware details.")],
                [L("Trao đổi bản vẽ & tư vấn", "Drawings review & consultation"), L("Mang theo bản vẽ hoặc ảnh công trình để trao đổi.", "Bring your drawings or project photos to discuss.")],
              ].map(([t, m], i) => (
                <li key={t} className="flex gap-4">
                  <span className="nhan-muc mt-1 text-than-chi/65">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="tieu-de block text-lg">{t}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-than-chi/80">{m}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="border border-than-chi/20 p-7">
            <p className="nhan-muc text-than-chi/70">{L("Thông tin showroom", "Showroom information")}</p>
            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="font-semibold">{L("Địa chỉ", "Address")}</dt>
                <dd className="text-than-chi/70"><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">{DIA_CHI}</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Hotline</dt>
                <dd>
                  <a href={HOTLINE_TEL} className="underline">
                    {HOTLINE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">{L("Tham quan", "Visits")}</dt>
                <dd className="text-than-chi/80">{L("Theo lịch đặt trước.", "By appointment.")}</dd>
              </div>
            </dl>
            {/* Bản đồ: chỉ tải sau khi khách đồng ý cookie / bấm "Xem bản đồ" — chờ địa chỉ thật */}
            <div className="mt-6 flex h-40 items-center justify-center border border-dashed border-than-chi/30 text-xs text-than-chi/65">
              {L("Bản đồ sẽ hiển thị khi có địa chỉ showroom", "The map will appear once the showroom address is available")}
            </div>
          </div>
        </div>
      </Section>

      <Section gon tone="nga" tieuDe={L("Đặt lịch trải nghiệm showroom", "Book a showroom visit")} moTa={L("Chuyên viên sẽ xác nhận giờ cụ thể qua điện thoại.", "A specialist will confirm the exact time by phone.")}>
        <LeadForm loai="showroom" tone="sang" />
      </Section>

      <Section tone="sang" nhan={L("Dành cho kiến trúc sư", "For architects")}>
        <p className="max-w-2xl text-than-chi/80">
          {L(
            "Anh chị là kiến trúc sư và muốn đưa khách đến showroom? Chọn “Tư vấn trực tiếp” ở form trên và ghi chú “Đặt lịch cho khách của tôi”, hoặc gọi hotline",
            "Are you an architect bringing a client to the showroom? Choose “In-person consultation” in the form above and note “Booking for my client”, or call our hotline",
          )}{" "}
          {HOTLINE}.
        </p>
      </Section>
    </>
  );
}

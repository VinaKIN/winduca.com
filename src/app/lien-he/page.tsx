import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { TieuDeTrang } from "@/components/TrangMau";
import { Wrap } from "@/components/ui";
import { DIA_CHI, EMAIL, HOTLINE, HOTLINE_TEL, MAPS_URL } from "@/lib/site";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Liên hệ | GERTIO", "Contact | GERTIO"),
  description: L(
    "Liên hệ GERTIO: hotline, email và biểu mẫu. Chúng tôi không hỏi ngân sách và không đăng giá.",
    "Contact GERTIO: hotline, email and contact form. We don't ask about budget and we don't publish pricing.",
  ),
};

export default function LienHe() {
  return (
    <>
      <TieuDeTrang tieuDe={L("Trao đổi với chuyên viên GERTIO", "Talk to a GERTIO specialist")} moTa={L("Chọn chủ đề để chúng tôi chuyển đến đúng người.", "Choose a topic so we can route you to the right person.")} />
      <section className="bg-white pb-16 md:pb-24">
        <Wrap>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="nhan-muc text-than-chi/70">{L("Kênh trực tiếp", "Direct channels")}</p>
            <dl className="mt-5 space-y-4 text-base">
              <div>
                <dt className="font-semibold">Hotline</dt>
                <dd>
                  <a href={HOTLINE_TEL} className="underline">
                    {HOTLINE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Email</dt>
                <dd className="text-than-chi/70"><a href={`mailto:${EMAIL}`} className="hover:underline">{EMAIL}</a></dd>
              </div>
              <div>
                <dt className="font-semibold">Showroom</dt>
                <dd className="text-than-chi/70"><a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">{DIA_CHI}</a></dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="nut nut-vien-sang">
                {L("Chỉ đường", "Get directions")}
              </a>
              <Link href="/trai-nghiem#showroom" className="nut nut-dac">
                {L("Đặt lịch tư vấn", "Book a consultation")}
              </Link>
            </div>
          </div>
          <div>
            <p className="nhan-muc text-than-chi/70">{L("Chọn nhu cầu của bạn", "What do you need?")}</p>
            <ul className="mb-5 mt-4 flex flex-wrap gap-2 text-[15px]">
              {[
                [L("Tư vấn sản phẩm", "Product advice"), "/he-cua"],
                [L("Nhận hộp mẫu", "Get a sample box"), "/trai-nghiem#sample-box"],
                [L("Gửi bản vẽ kỹ thuật", "Send technical drawings"), "/danh-cho-kts#tu-van"],
                [L("Đăng ký đại lý, nhà thầu", "Dealer or contractor sign-up"), "/hop-tac#dang-ky-tham-quan"],
                [L("Hợp tác kiến trúc sư", "Architect partnership"), "/hop-tac#architect"],
              ].map(([t, h]) => (
                <li key={t}>
                  <Link href={h} className="inline-block rounded-full border border-than-chi/25 px-4 py-2 transition-colors hover:border-accent hover:text-accent">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
            <LeadForm loai="lien-he" tone="sang" />
          </div>
        </div>
        </Wrap>
      </section>
    </>
  );
}

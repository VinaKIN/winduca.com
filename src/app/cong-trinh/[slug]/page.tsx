import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Hien, KeoNgang, NutHut } from "@/components/HieuUng";
import { LeadForm } from "@/components/LeadForm";
import { PageHero, Wrap } from "@/components/ui";
import { asset } from "@/lib/asset";
import { L } from "@/lib/lang";
import { CONG_TRINH_MINH_HOA, KIEU_CUA } from "@/lib/site";

const anhCT = (k: number) => `/images/architecture/cong-trinh-${String((k % 12) + 1).padStart(2, "0")}.webp`;
const STROKE = "![-webkit-text-stroke:1px_rgba(227,25,55,0.55)]";

export function generateStaticParams() {
  return CONG_TRINH_MINH_HOA.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cong-trinh/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = CONG_TRINH_MINH_HOA.find((x) => x.slug === slug);
  return c ? { title: `${c.ten} | GERTIO` } : {};
}

export default async function ChiTiet({ params }: PageProps<"/cong-trinh/[slug]">) {
  const { slug } = await params;
  const i = CONG_TRINH_MINH_HOA.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = CONG_TRINH_MINH_HOA[i];
  const kieu = KIEU_CUA.find((k) => k.ten === c.kieuCua);
  const truoc = CONG_TRINH_MINH_HOA[(i - 1 + CONG_TRINH_MINH_HOA.length) % CONG_TRINH_MINH_HOA.length];
  const sau = CONG_TRINH_MINH_HOA[(i + 1) % CONG_TRINH_MINH_HOA.length];

  return (
    <>
      <PageHero congNghe nhan={`${L("Cảm hứng", "Inspiration")} · ${c.loai} · ${c.khuVuc}`} tieuDe={c.ten} anh={anhCT(i)} />

      <section className="luoi-ban-ve nen-sang khoi-doc">
        <Wrap>
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
            <Hien className="dau-goc relative h-[clamp(240px,46svh,420px)] overflow-hidden rounded-[6px] bg-than-chi">
              <Image src={asset(anhCT(i))} alt={c.ten} fill quality={75} sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" priority />
            </Hien>
            <Hien tre={120}>
              <div className="flex items-end gap-4">
                <span className={`so-lon !text-[clamp(3.5rem,7vw,5.5rem)] leading-[0.85] ${STROKE}`} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="nhan-muc pb-2 text-accent">{L("Tóm tắt", "Summary")}</p>
              </div>
              <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-than-chi/15 py-4 text-sm lg:grid-cols-1 lg:gap-3">
                {[
                  [L("Loại hình", "Type"), c.loai],
                  [L("Khu vực", "Region"), c.khuVuc],
                  [L("Kiểu cửa", "Door type"), c.kieuCua],
                ].map(([t, v]) => (
                  <div key={t}>
                    <dt className="text-[13px] font-medium tracking-[0.02em] text-than-chi/65">{t}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[15px] leading-relaxed text-than-chi/75">
                {L(
                  "Một không gian mở ra khoảng sân và tầm nhìn, nơi khung cửa mảnh nhường chỗ cho ánh sáng. Nội dung này chỉ mang tính gợi ý bố cục và vật liệu; đây không phải công trình do GERTIO thực hiện.",
                  "A space that opens onto a courtyard and a view, where a slim frame gives way to light. This content only suggests layout and materials; it is not a project delivered by GERTIO.",
                )}
              </p>
              {kieu && (
                <Link href={`/he-cua/${kieu.slug}`} className="mt-4 inline-block text-sm font-semibold tracking-[0.02em] text-accent">
                  {L(`Xem ${kieu.ten.toLowerCase()} GERTIO`, `See the GERTIO ${kieu.ten.toLowerCase()}`)}
                </Link>
              )}
            </Hien>
          </div>
        </Wrap>
      </section>

      <section className="nen-nga khoi-doc">
        <Wrap>
          <Hien>
            <p className="nhan-muc text-accent">{L("Thêm hình ảnh", "More images")}</p>
          </Hien>
          <KeoNgang className="mt-4">
            {[1, 2, 3, 4].map((n) => (
              <Hien key={n} tre={n * 80} className="dau-goc relative h-[clamp(140px,24svh,220px)] w-[72%] shrink-0 snap-start overflow-hidden rounded-[6px] bg-than-chi sm:w-[40%] lg:w-[calc((100%-3rem)/4)]">
                <Image src={asset(anhCT((i + n * 3) % 12))} alt={`${c.ten} · ${L("ảnh", "image")} ${n}`} fill quality={60} sizes="(min-width: 1024px) 24vw, 70vw" className="object-cover" />
              </Hien>
            ))}
          </KeoNgang>
        </Wrap>
      </section>

      <section className="relative overflow-hidden nen-toi khoi-doc-gon text-white">
        <div className="luoi-ban-ve-toi pointer-events-none absolute inset-0" aria-hidden="true" />
        <Wrap className="relative">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:gap-12">
            <Hien>
              <p className="nhan-muc text-accent">{L("Tham chiếu của bạn", "Your reference")}</p>
              <h2 className="mt-3 text-[clamp(1.625rem,2.6vw,2.4rem)] font-light leading-[1.15] tracking-[-0.01em]">
                {L("Tôi muốn không gian", "I want a space")} <span className="font-semibold">{L("như thế này", "like this")}</span>
              </h2>
              <p className="mt-3 text-sm text-white/70">{L("Chúng tôi ghi nhận tham chiếu để chuyên viên tư vấn đúng nhu cầu. Không hỏi ngân sách.", "We note your reference so our specialist can advise on what you need. We do not ask about budget.")}</p>
            </Hien>
            <Hien tre={100} className="rounded-[6px] bg-nga p-5 text-than-chi md:p-6">
              <LeadForm loai="lien-he" tone="sang" cot={3} />
            </Hien>
          </div>
        </Wrap>
      </section>

      <section className="nen-sang khoi-doc-gon">
        <Wrap>
          <div className="flex items-center justify-between gap-4 text-sm font-semibold">
            <NutHut href={`/cong-trinh/${truoc.slug}`} className="nut nut-vien-sang">
              ← {truoc.ten}
            </NutHut>
            <NutHut href={`/cong-trinh/${sau.slug}`} className="nut nut-vien-sang">
              {sau.ten} →
            </NutHut>
          </div>
        </Wrap>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero, Section } from "@/components/ui";
import { TruocSau } from "@/components/TruocSau";
import { asset } from "@/lib/asset";
import { DU_AN } from "@/lib/du-an";
import { L } from "@/lib/lang";

/** Trang Case Study cho công trình GERTIO thực hiện. Chưa có dự án thật nên danh sách đang rỗng. */
export const dynamicParams = false;

export function generateStaticParams() {
  // Khi chưa có dự án, trả về một chỗ giữ để bản xuất tĩnh không lỗi; trang này sẽ gọi notFound().
  return DU_AN.length ? DU_AN.map((d) => ({ slug: d.slug })) : [{ slug: "chua-co-du-an" }];
}

export async function generateMetadata({ params }: PageProps<"/cong-trinh/du-an/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = DU_AN.find((x) => x.slug === slug);
  return d ? { title: `${d.ten} | ${L("Case Study GERTIO", "GERTIO Case Study")}`, description: `${d.loai} · ${d.khuVuc}` } : { robots: { index: false } };
}

export default async function CaseStudy({ params }: PageProps<"/cong-trinh/du-an/[slug]">) {
  const { slug } = await params;
  const d = DU_AN.find((x) => x.slug === slug);
  if (!d) notFound();

  return (
    <>
      <PageHero congNghe nhan={`${d.loai} · ${d.khuVuc}`} tieuDe={d.ten} anh={d.anhTongThe} />
      <Section tone="sang" nhan="Case Study" tieuDe={L("Tổng quan công trình", "Project overview")}>
        <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-than-chi md:max-h-[50svh] md:w-full">
          <Image src={asset(d.anhTongThe)} alt={d.ten} fill quality={75} sizes="100vw" className="object-cover" priority />
        </div>
        <dl className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <dt className="nhan-muc text-than-chi/65">{L("Loại công trình", "Project type")}</dt>
            <dd className="mt-2 text-base">{d.loai}</dd>
          </div>
          <div>
            <dt className="nhan-muc text-than-chi/65">{L("Hệ cửa sử dụng", "Door systems used")}</dt>
            <dd className="mt-2 text-base">{d.heCua.join(" · ")}</dd>
          </div>
          <div>
            <dt className="nhan-muc text-than-chi/65">{L("Khu vực", "Region")}</dt>
            <dd className="mt-2 text-base">{d.khuVuc}</dd>
          </div>
        </dl>
      </Section>
      <Section tone="nga" nhan={L("Yêu cầu và giải pháp", "Brief and solution")} tieuDe={L("Từ bản vẽ đến công trình", "From drawings to built project")}>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            [L("Yêu cầu kiến trúc", "Architectural brief"), d.yeuCauKienTruc],
            [L("Giải pháp triển khai", "Delivered solution"), d.giaiPhap],
            [L("Kết quả thực tế", "Result"), d.ketQua],
          ].map(([t, m]) => (
            <div key={t}>
              <h3 className="text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-than-chi/75">{m}</p>
            </div>
          ))}
        </div>
      </Section>
      {d.anhTruoc && d.anhSau && (
        <Section tone="nga" nhan={L("Trước và sau", "Before and after")} tieuDe={L("Kéo để so sánh trước và sau thi công", "Drag to compare before and after installation")}>
          <TruocSau truoc={d.anhTruoc} sau={d.anhSau} alt={d.ten} />
        </Section>
      )}
      {d.anhChiTiet.length > 0 && (
        <Section tone="sang" nhan={L("Chi tiết", "Details")} tieuDe={L("Ảnh chi tiết cửa sau thi công", "Door detail photos after installation")}>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {d.anhChiTiet.map((a) => (
              <li key={a} className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-than-chi">
                <Image src={asset(a)} alt={`${d.ten}: ${L("chi tiết cửa", "door detail")}`} fill quality={60} sizes="(min-width: 768px) 30vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </Section>
      )}
      <Section tone="toi" nhan={L("Công trình của bạn", "Your project")} tieuDe={L("Trao đổi về công trình của bạn.", "Let's talk about your project.")}>
        <Link href="/lien-he" className="nut nut-chinh">
          {L("Liên hệ tư vấn", "Request a consultation")}
        </Link>
      </Section>
    </>
  );
}

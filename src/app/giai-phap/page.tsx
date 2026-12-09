import type { Metadata } from "next";
import { Hien, NutHut } from "@/components/HieuUng";
import { HeroTrang, LuoiLoc, type TheAnh } from "@/components/TrangMau";
import { Wrap } from "@/components/ui";
import { GIAI_PHAP, QUY_TRINH_5_BUOC } from "@/lib/giai-phap";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Giải pháp theo loại công trình | GERTIO", "Solutions by project type | GERTIO"),
  description: L(
    "Biệt thự, penthouse, căn hộ, nhà phố, khách sạn, văn phòng, nhà hàng và công trình đặc thù: cách chọn hệ cửa nhôm kính và cách GERTIO tư vấn, triển khai.",
    "Villas, penthouses, apartments, townhouses, hotels, offices, restaurants and special-purpose projects: how to choose an aluminum-glass door system and how GERTIO advises and delivers.",
  ),
};

/**
 * Trang Giải pháp theo mẫu Winboss (11/11/2026, lần 3): tiêu đề giữa trang, tab lọc theo nhóm công trình, lưới thẻ ảnh ba cột
 * bấm vào xem bài; quy trình năm bước và kêu gọi. Ảnh minh họa Pexels, không phải công trình của GERTIO.
 */
const NHOM_O = L("Nhà ở", "Residential");
const NHOM_TM = L("Thương mại và lưu trú", "Commercial and hospitality");
const NHOM_DT = L("Công trình đặc thù", "Special-purpose");

const NHOM: Record<string, string> = {
  "biet-thu": NHOM_O,
  penthouse: NHOM_O,
  "can-ho-cao-cap": NHOM_O,
  "nha-pho-cao-cap": NHOM_O,
  "khach-san-resort": NHOM_TM,
  "van-phong-hang-a": NHOM_TM,
  "nha-hang-quan-ca-phe": NHOM_TM,
  "cong-trinh-dac-thu": NHOM_DT,
};

const BIET_THU = GIAI_PHAP.find((g) => g.slug === "biet-thu") ?? GIAI_PHAP[0];

const THE: TheAnh[] = GIAI_PHAP.map((g) => ({ id: g.slug, tab: [NHOM[g.slug]], ten: g.tenDai, mota: g.tomTat, anh: g.anh, pos: g.pos, href: `/giai-phap/${g.slug}` }));

export default function GiaiPhap() {
  return (
    <>
      <HeroTrang
        tieuDe={L("Giải pháp theo loại công trình", "Solutions by project type")}
        moTa={L(
          "Mỗi không gian có nhu cầu riêng. Chọn loại công trình để xem điều cần cân nhắc, hệ cửa gợi ý và cách GERTIO tư vấn, triển khai.",
          "Every space has its own needs. Pick a project type to see what to consider, the suggested door systems and how GERTIO advises and delivers.",
        )}
        anh={BIET_THU.anh2 ?? BIET_THU.anh}
        pos={BIET_THU.pos}
        nutChinh={{ href: "/danh-cho-kts#tu-van", nhan: L("Gửi bản vẽ để tư vấn", "Send drawings for advice") }}
        nutPhu={{ href: "/lien-he", nhan: L("Liên hệ tư vấn", "Request a consultation") }}
      />
      <LuoiLoc
        tieuDe={L("Loại công trình", "Project types")}
        tapChi
        tabs={[NHOM_O, NHOM_TM, NHOM_DT]}
        the={THE}
        ghiChu={L("Ảnh minh họa, nguồn Pexels. Không phải công trình của GERTIO.", "Illustrative photos, source Pexels. Not GERTIO projects.")}
      />

      <section className="nen-nga py-14 md:py-20">
        <Wrap>
          <Hien>
            <h2 className="text-[1.6rem] font-semibold leading-tight md:text-[1.9rem]">{L("Từ bản vẽ đến nghiệm thu", "From drawings to handover")}</h2>
            <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-than-chi/75">
              {L(
                "Năm bước với một đầu mối. Giải pháp GERTIO đề xuất mang tính tham khảo; kiến trúc sư chịu trách nhiệm thiết kế cuối cùng của công trình.",
                "Five steps, one point of contact. GERTIO's proposals are for reference; the architect remains responsible for the final design.",
              )}
            </p>
          </Hien>
          <ol className="relative mt-10 grid gap-8 md:grid-cols-5 md:gap-6">
            <div className="absolute left-0 right-0 top-[0.62rem] hidden h-px bg-than-chi/25 md:block" aria-hidden="true" />
            {QUY_TRINH_5_BUOC.map((b, i) => (
              <Hien key={b.t} as="li" tre={i * 80} className="relative">
                <span className="relative z-10 mb-4 block h-[1.25rem] w-[1.25rem] rounded-full border border-accent bg-nga after:absolute after:inset-[4px] after:rounded-full after:bg-accent" aria-hidden="true" />
                <span className="text-[13px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-[17px] font-semibold">{b.t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-than-chi/75">{b.m}</p>
              </Hien>
            ))}
          </ol>
        </Wrap>
      </section>

      <section className="relative overflow-hidden nen-toi py-14 text-white md:py-20">
        <div className="luoi-ban-ve-toi pointer-events-none absolute inset-0" aria-hidden="true" />
        <Wrap className="relative">
          <Hien>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <div>
                <h2 className="max-w-2xl text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-tight">{L("Gửi bản vẽ, nhận đề xuất giải pháp phù hợp", "Send your drawings, get a fitting proposal")}</h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80">{L("Đội kỹ thuật GERTIO xem bản vẽ và phản hồi hướng triển khai.", "The GERTIO technical team reviews your drawings and replies with a direction.")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <NutHut href="/danh-cho-kts#tu-van" className="nut nut-chinh">
                  {L("Gửi bản vẽ để tư vấn", "Send drawings for advice")}
                </NutHut>
                <NutHut href="/lien-he" className="nut nut-vien">
                  {L("Liên hệ tư vấn", "Request a consultation")}
                </NutHut>
              </div>
            </div>
          </Hien>
        </Wrap>
      </section>
    </>
  );
}

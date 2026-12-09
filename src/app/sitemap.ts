import type { MetadataRoute } from "next";
import { BAI_VIET } from "@/lib/bai-viet";
import { GIAI_PHAP } from "@/lib/giai-phap";
import { CONG_TRINH_MINH_HOA, KIEU_CUA } from "@/lib/site";

export const dynamic = "force-static";

const GOC = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinakin.github.io/winduca.com";

/**
 * Sơ đồ trang liệt kê CẢ HAI ngôn ngữ: EN ở gốc, VI dưới /vi/. Mỗi mục có `alternates.languages` (hreflang).
 * Chỉ bản build EN được đưa lên (dong-goi.mjs bỏ sitemap của bản VI), nên bản build nào cũng dựng đủ hai ngôn ngữ cho nhất quán.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const tinh = ["", "/gioi-thieu", "/he-cua", "/giai-phap", "/tin-tuc/kien-thuc", "/tin-tuc/hoat-dong", "/tin-tuc/cong-trinh", "/tin-tuc/tai-lieu", "/chinh-sach", "/chinh-sach-bao-mat", "/dieu-khoan-su-dung", "/chinh-sach-cookie", "/chinh-sach-bao-hanh", "/chinh-sach-doi-tac", "/nang-luc-xuong", "/cong-trinh", "/hop-tac", "/tin-tuc", "/trai-nghiem", "/danh-cho-kts", "/lien-he"];
  const trang = [
    ...tinh,
    ...KIEU_CUA.map((k) => `/he-cua/${k.slug}`),
    ...BAI_VIET.map((b) => `/tin-tuc/${b.slug}`),
    ...GIAI_PHAP.map((g) => `/giai-phap/${g.slug}`),
    ...CONG_TRINH_MINH_HOA.map((c) => `/cong-trinh/${c.slug}`),
  ];
  const url = (tienTo: string, p: string) => `${GOC}${tienTo}${p}/`.replace(/\/\/$/, "/");
  return trang.flatMap((p) => {
    const en = url("", p);
    const vi = url("/vi", p);
    const languages = { en, vi, "x-default": en };
    return [
      { url: en, alternates: { languages } },
      { url: vi, alternates: { languages } },
    ];
  });
}

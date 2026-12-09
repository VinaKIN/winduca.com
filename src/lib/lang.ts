/**
 * Song ngữ EN (chính) / VI. Hai bản build riêng, chọn bằng biến NEXT_PUBLIC_LANG lúc build:
 *  - en (mặc định): ở gốc tên miền, ví dụ gertio.com/he-cua/
 *  - vi: dưới /vi/, ví dụ gertio.com/vi/he-cua/ (next.config.ts đặt basePath "/vi")
 * Vì LANG là hằng số lúc build nên L() dùng được ở mọi nơi: component server, component client, hằng số module.
 * Quy ước: L("tiếng Việt", "English"). Chuỗi dùng làm khóa so sánh (bộ lọc, loại dự án) phải lấy từ MỘT hằng số dùng chung.
 */
export type Lang = "en" | "vi";

export const LANG: Lang = process.env.NEXT_PUBLIC_LANG === "vi" ? "vi" : "en";
export const LA_VI = LANG === "vi";

/** Chọn chuỗi theo ngôn ngữ của bản build. Tham số thứ nhất là tiếng Việt, thứ hai là tiếng Anh. */
export function L<T>(vi: T, en: T): T {
  return LANG === "vi" ? vi : en;
}

/** Tiền tố đường dẫn của ngôn ngữ hiện tại ("" cho EN, "/vi" cho VI). */
export const TIEN_TO_NGON_NGU = LANG === "vi" ? "/vi" : "";

/** Số có dấu phân cách theo ngôn ngữ (en: 1,234.5 · vi: 1.234,5). */
export const dinhDangSo = (n: number) => n.toLocaleString(LANG === "vi" ? "vi-VN" : "en-US");

/**
 * Đường dẫn tương đương ở ngôn ngữ kia, từ đường dẫn hiện tại do usePathname() trả (không gồm basePath /vi).
 * EN → "/vi" + p; VI → p (EN ở gốc). Luôn kết thúc bằng "/" như trailingSlash của site.
 */
export function duongDanNgonNguKia(p: string): string {
  const sach = p === "" ? "/" : p.endsWith("/") ? p : `${p}/`;
  return LANG === "vi" ? sach : `/vi${sach}`;
}

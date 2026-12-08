/**
 * Danh mục sản phẩm theo chức năng (11/11/2026, bố cục như trang sản phẩm Winboss nhưng KHÔNG dùng tên hãng/mã hệ).
 * Bốn dòng thông số: giá trị chưa có phiếu kiểm định nên để "Đang chờ xác nhận"; chống trộm "Liên hệ tư vấn".
 * Khi có số liệu đã xác nhận (kèm nguồn) thì điền vào từng sản phẩm: apLucGio, kinNuoc, kinKhi, chongTrom.
 */
import { HE_CUA_DS } from "./he-cua-du-lieu";

export const CHO_XAC_NHAN = "Đang chờ xác nhận";
export const THONG_SO_SAN_PHAM = ["Áp lực gió", "Độ kín nước", "Độ kín khí", "Chống trộm"] as const;
export const NHOM_SAN_PHAM = ["Cửa trượt", "Cửa nâng trượt", "Cửa xếp gấp", "Cửa đi mở quay", "Cửa sổ"];

export type SanPham = {
  slug: string;
  ten: string;
  nhom: string;
  /** slug của trang kiểu cửa tương ứng (/he-cua/[slug]) */
  kieu: string;
  mota: string;
  /** Ảnh không gian (nền thẻ trang chủ) */
  anh: string;
  /** Hệ tiêu biểu: mã hệ GERTIO và ảnh mẫu góc tách nền */
  ma: string;
  mauGoc: string;
  apLucGio: string;
  kinNuoc: string;
  kinKhi: string;
  chongTrom: string;
};

const sp = (slug: string, ten: string, nhom: string, kieu: string, mota: string, anh: string, ma: string, mg: string): SanPham => ({
  slug,
  ten,
  nhom,
  kieu,
  mota,
  anh,
  ma,
  mauGoc: `/images/he-cua-gertio/gertio-${mg}-mg.webp`,
  apLucGio: CHO_XAC_NHAN,
  kinNuoc: CHO_XAC_NHAN,
  kinKhi: CHO_XAC_NHAN,
  chongTrom: "Liên hệ tư vấn",
});

export const SAN_PHAM: SanPham[] = [
  sp("cua-truot-khung-slim", "Cửa trượt khung slim", "Cửa trượt", "cua-truot-nang", "Khung nhôm mảnh, mặt kính lớn cho tầm nhìn thoáng.", "/images/giai-phap/biet-thu-1.webp", "ND105SS", "nd105ss"),
  sp("cua-truot-infinity-view", "Cửa trượt Infinity View", "Cửa trượt", "cua-truot-nang", "Tầm nhìn liền mạch ra sân vườn, hồ bơi.", "/images/resort-ven-bien.jpg", "XD130-20H", "infnity-xd130-20h"),
  sp("cua-truot-toi-gian", "Cửa trượt tối giản", "Cửa trượt", "cua-truot-nang", "Đường nét tối giản cho không gian hiện đại.", "/images/nha-o-kinh.jpg", "XD120SS", "xd120ss"),
  sp("cua-nang-truot-kho-lon", "Cửa nâng trượt khổ lớn", "Cửa nâng trượt", "cua-truot-nang", "Cánh lớn nâng khỏi ray khi vận hành, đóng kín khi hạ cánh.", "/images/hero.jpg", "ND185LS", "nd185ls"),
  sp("cua-nang-truot-canh-nang", "Cửa nâng trượt cánh nặng", "Cửa nâng trượt", "cua-truot-nang", "Dành cho khẩu độ rộng và cánh kính lớn.", "/images/resort-ho-boi.jpg", "XD195LS-20H", "panorama-xd195ls-20h"),
  sp("cua-xep-gap", "Cửa xếp gấp", "Cửa xếp gấp", "cua-xep-truot", "Gấp gọn các cánh để mở trọn khoảng không gian.", "/images/products/bi-fold.webp", "XDF120LS", "xdf120ls"),
  sp("cua-di-mo-quay", "Cửa đi mở quay", "Cửa đi mở quay", "cua-di-mo-quay", "Lối vào chắc chắn, đóng mở thuận tay.", "/images/products/casement-hover.webp", "XD70OU", "xd70ou"),
  sp("cua-so-truot", "Cửa sổ trượt", "Cửa sổ", "cua-so", "Gọn gàng cho phòng ngủ, bếp và hành lang.", "/images/giai-phap/can-ho-cao-cap-2.webp", "XW93SS", "xw93ss"),
  sp("cua-so-mo-quay-toi-gian", "Cửa sổ mở quay tối giản", "Cửa sổ", "cua-so", "Khung mảnh, mở quay đóng kín.", "/images/products/window.webp", "XW60OU", "xw60ou"),
];

/** Ảnh theo kiểu cửa (bộ ảnh products/ do chủ website cung cấp). */
export const ANH_THEO_KIEU: Record<string, { src: string; hover: string }> = {
  "cua-truot-nang": { src: "/images/products/lift-slide.webp", hover: "/images/products/lift-slide-hover.webp" },
  "cua-di-mo-quay": { src: "/images/products/casement.webp", hover: "/images/products/casement-hover.webp" },
  "cua-xep-truot": { src: "/images/products/bi-fold.webp", hover: "/images/products/bi-fold-hover.webp" },
  "cua-so": { src: "/images/products/window.webp", hover: "/images/products/window-hover.webp" },
};

/** Mã lọc của trang /he-cua (tham số h) theo kiểu cửa hoặc nhóm; số hệ đếm trực tiếp từ dữ liệu để luôn khớp trang danh sách. */
export const MA_LOC_THEO_KIEU: Record<string, string> = { "cua-truot-nang": "l", "cua-di-mo-quay": "d", "cua-xep-truot": "f", "cua-so": "w" };
export const MA_LOC_THEO_NHOM: Record<string, string> = { "Cửa trượt": "s", "Cửa nâng trượt": "l", "Cửa xếp gấp": "f", "Cửa đi mở quay": "d", "Cửa sổ": "w" };
const dem = (ma: string) => HE_CUA_DS.filter((r) => r.he.includes(ma)).length;
export const SO_HE_THEO_KIEU: Record<string, number> = Object.fromEntries(Object.entries(MA_LOC_THEO_KIEU).map(([k, m]) => [k, dem(m)]));
export const SO_HE_THEO_NHOM: Record<string, number> = Object.fromEntries(Object.entries(MA_LOC_THEO_NHOM).map(([k, m]) => [k, dem(m)]));

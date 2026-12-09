/**
 * Danh mục sản phẩm theo chức năng (11/11/2026, bố cục như trang sản phẩm Winboss nhưng KHÔNG dùng tên hãng/mã hệ).
 * Bốn dòng thông số: giá trị chưa có phiếu kiểm định nên để "Đang chờ xác nhận"; chống trộm "Liên hệ tư vấn".
 * Khi có số liệu đã xác nhận (kèm nguồn) thì điền vào từng sản phẩm: apLucGio, kinNuoc, kinKhi, chongTrom.
 */
import { HE_CUA_DS } from "./he-cua-du-lieu";
import { L } from "./lang";

export const CHO_XAC_NHAN = L("Đang chờ xác nhận", "Pending confirmation");
const LIEN_HE_TU_VAN = L("Liên hệ tư vấn", "Contact us for advice");
export const THONG_SO_SAN_PHAM = L(
  ["Áp lực gió", "Độ kín nước", "Độ kín khí", "Chống trộm"],
  ["Wind pressure", "Water tightness", "Air tightness", "Burglar resistance"],
) as readonly string[];
// Tên nhóm dùng làm khóa tra cứu (MA_LOC_THEO_NHOM, SO_HE_THEO_NHOM): lấy từ các hằng số này.
export const NHOM_TRUOT = L("Cửa trượt", "Sliding door");
export const NHOM_NANG_TRUOT = L("Cửa nâng trượt", "Lift & slide door");
export const NHOM_XEP_GAP = L("Cửa xếp gấp", "Bi-fold door");
export const NHOM_MO_QUAY = L("Cửa đi mở quay", "Hinged door");
export const NHOM_CUA_SO = L("Cửa sổ", "Window");
export const NHOM_SAN_PHAM = [NHOM_TRUOT, NHOM_NANG_TRUOT, NHOM_XEP_GAP, NHOM_MO_QUAY, NHOM_CUA_SO];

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
  chongTrom: LIEN_HE_TU_VAN,
});

export const SAN_PHAM: SanPham[] = [
  sp("cua-truot-khung-slim", L("Cửa trượt khung slim", "Slim-frame sliding door"), NHOM_TRUOT, "cua-truot-nang", L("Khung nhôm mảnh, mặt kính lớn cho tầm nhìn thoáng.", "Slim aluminum frame and large glass panes for open views."), "/images/giai-phap/biet-thu-1.webp", "ND105SS", "nd105ss"),
  sp("cua-truot-infinity-view", L("Cửa trượt Infinity View", "Infinity View sliding door"), NHOM_TRUOT, "cua-truot-nang", L("Tầm nhìn liền mạch ra sân vườn, hồ bơi.", "Seamless views out to the garden or pool."), "/images/resort-ven-bien.jpg", "XD130-20H", "infnity-xd130-20h"),
  sp("cua-truot-toi-gian", L("Cửa trượt tối giản", "Minimalist sliding door"), NHOM_TRUOT, "cua-truot-nang", L("Đường nét tối giản cho không gian hiện đại.", "Clean lines for modern spaces."), "/images/nha-o-kinh.jpg", "XD120SS", "xd120ss"),
  sp("cua-nang-truot-kho-lon", L("Cửa nâng trượt khổ lớn", "Large-format lift & slide door"), NHOM_NANG_TRUOT, "cua-truot-nang", L("Cánh lớn nâng khỏi ray khi vận hành, đóng kín khi hạ cánh.", "The large leaf lifts off the track to glide, then seals tight when lowered."), "/images/hero.jpg", "ND185LS", "nd185ls"),
  sp("cua-nang-truot-canh-nang", L("Cửa nâng trượt cánh nặng", "Heavy-leaf lift & slide door"), NHOM_NANG_TRUOT, "cua-truot-nang", L("Dành cho khẩu độ rộng và cánh kính lớn.", "Built for wide spans and large glass leaves."), "/images/resort-ho-boi.jpg", "XD195LS-20H", "panorama-xd195ls-20h"),
  sp("cua-xep-gap", L("Cửa xếp gấp", "Bi-fold door"), NHOM_XEP_GAP, "cua-xep-truot", L("Gấp gọn các cánh để mở trọn khoảng không gian.", "Folds the leaves away to open the full width."), "/images/products/bi-fold.webp", "XDF120LS", "xdf120ls"),
  sp("cua-di-mo-quay", L("Cửa đi mở quay", "Hinged door"), NHOM_MO_QUAY, "cua-di-mo-quay", L("Lối vào chắc chắn, đóng mở thuận tay.", "A solid entrance that opens and closes with ease."), "/images/products/casement-hover.webp", "XD70OU", "xd70ou"),
  sp("cua-so-truot", L("Cửa sổ trượt", "Sliding window"), NHOM_CUA_SO, "cua-so", L("Gọn gàng cho phòng ngủ, bếp và hành lang.", "Neat and compact for bedrooms, kitchens and hallways."), "/images/giai-phap/can-ho-cao-cap-2.webp", "XW93SS", "xw93ss"),
  sp("cua-so-mo-quay-toi-gian", L("Cửa sổ mở quay tối giản", "Minimalist casement window"), NHOM_CUA_SO, "cua-so", L("Khung mảnh, mở quay đóng kín.", "Slim frame, swings open and closes tight."), "/images/products/window.webp", "XW60OU", "xw60ou"),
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
export const MA_LOC_THEO_NHOM: Record<string, string> = { [NHOM_TRUOT]: "s", [NHOM_NANG_TRUOT]: "l", [NHOM_XEP_GAP]: "f", [NHOM_MO_QUAY]: "d", [NHOM_CUA_SO]: "w" };
const dem = (ma: string) => HE_CUA_DS.filter((r) => r.he.includes(ma)).length;
export const SO_HE_THEO_KIEU: Record<string, number> = Object.fromEntries(Object.entries(MA_LOC_THEO_KIEU).map(([k, m]) => [k, dem(m)]));
export const SO_HE_THEO_NHOM: Record<string, number> = Object.fromEntries(Object.entries(MA_LOC_THEO_NHOM).map(([k, m]) => [k, dem(m)]));

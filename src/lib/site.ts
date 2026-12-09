/** Hằng số và nội dung dùng chung. Mọi con số kỹ thuật chưa xác nhận KHÔNG có ở đây. Song ngữ: L("Việt", "English"), xem lib/lang.ts. */

import { asset } from "./asset";
import { L } from "./lang";

/**
 * Ảnh/video nền cho hero. Đặt tệp vào public/images rồi điền đường dẫn.
 * Để null thì hero dùng hình minh họa tạm. Ảnh phải có giấy phép dùng thương mại,
 * ghi nguồn vào public/images/NGUON-ANH.md, và KHÔNG chứa logo/tên hãng khác.
 */
export const HERO_ANH: string | null = asset("/images/hero.jpg"); // ảnh stock tạm, xem public/images/NGUON-ANH.md
export const HERO_VIDEO: string | null = null; // ví dụ "/images/hero.mp4" (muted, ≤ 8MB, có HERO_ANH làm poster)

export const HOTLINE = "0947 686 668";
export const HOTLINE_TEL = "tel:0947686668";

export const EMAIL = "info@gertio.com";

/** Số liệu chạy GIẢ ĐỊNH theo yêu cầu của anh Huy (10/11/2026). Thay bằng số thật khi có xác nhận. */
export const SO_LIEU_GIA_DINH = [
  { nhan: L("Số dự án", "Projects"), gia_tri: 120, hau_to: "+" },
  { nhan: L("Số nhà máy", "Factories"), gia_tri: 1, do_dai: 2 },
  { nhan: L("Số quốc gia", "Countries"), gia_tri: 3, do_dai: 2 },
];

/** Mạng xã hội. Zalo lấy từ số hotline; các mạng còn lại chờ anh Huy cung cấp link (để "" thì icon hiển thị mờ). */
export const MANG_XA_HOI = [
  { id: "facebook", ten: "Facebook", url: "" },
  { id: "youtube", ten: "YouTube", url: "" },
  { id: "tiktok", ten: "TikTok", url: "" },
  { id: "zalo", ten: "Zalo", url: "https://zalo.me/0947686668" },
];
/** Địa chỉ giữ nguyên dạng Việt Nam ở cả hai ngôn ngữ (khớp bản đồ và biển hiệu). */
export const DIA_CHI = "280A5 Lương Định Của, Bình Trưng, Hồ Chí Minh";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIA_CHI)}`;

export const MENU = [
  { href: "/he-cua", label: L("Hệ cửa", "Door systems") },
  { href: "/cong-trinh", label: L("Công trình", "Projects") },
  { href: "/nang-luc-xuong", label: L("Năng lực & Xưởng", "Capability & Workshop") },
  { href: "/danh-cho-kts", label: L("Dành cho KTS", "For architects") },
  { href: "/trai-nghiem", label: L("Trải nghiệm", "Experience") },
  { href: "/lien-he", label: L("Liên hệ", "Contact") },
];

/** Menu ba gạch (toàn màn hình): theo mẫu anh Huy gửi 10/11/2026 — Giới thiệu · Sản phẩm · Tin tức · Chính sách · Liên hệ */
export type MucMenu = { href: string; label: string; con?: { href: string; label: string; anh?: string; so?: number }[] };
export const MENU_CHINH: MucMenu[] = [
  {
    href: "/gioi-thieu",
    label: L("Giới thiệu", "About"),
    con: [
      { href: "/gioi-thieu", label: L("Câu chuyện thương hiệu", "Brand story") },
      { href: "/nang-luc-xuong", label: L("Năng lực & Xưởng", "Capability & Workshop") },
      { href: "/trai-nghiem", label: L("Trải nghiệm", "Experience") },
    ],
  },
  {
    href: "/he-cua",
    label: L("Hệ cửa", "Door systems"),
    // 6 loại hệ của trang /he-cua, bấm vào là lọc sẵn. `so` = số hệ (tính 11/11/2026 từ he-cua-du-lieu.ts; cập nhật khi thêm hệ).
    con: [
      { href: "/he-cua?h=w", label: L("Cửa sổ", "Windows"), so: 13, anh: "/images/he-cua-gertio/gertio-nw90-mg.webp" },
      { href: "/he-cua?h=d", label: L("Cửa đi", "Doors"), so: 23, anh: "/images/he-cua-gertio/gertio-xd70ou-mg.webp" },
      { href: "/he-cua?h=s", label: L("Cửa trượt", "Sliding doors"), so: 14, anh: "/images/he-cua-gertio/gertio-nd185ss-mg.webp" },
      { href: "/he-cua?h=l", label: L("Nâng trượt", "Lift & slide"), so: 7, anh: "/images/he-cua-gertio/gertio-nd185ls-mg.webp" },
      { href: "/he-cua?h=f", label: L("Xếp gấp", "Folding"), so: 1, anh: "/images/he-cua-gertio/gertio-xdf120ls-mg.webp" },
      { href: "/he-cua?h=v", label: L("Vách kính", "Glass walls"), so: 2, anh: "/images/he-cua-gertio/gertio-xcw65-mg.webp" },
    ],
  },
  {
    href: "/giai-phap",
    label: L("Giải pháp", "Solutions"),
    con: [
      { href: "/giai-phap/biet-thu", label: L("Biệt thự", "Villas") },
      { href: "/giai-phap/penthouse", label: "Penthouse" },
      { href: "/giai-phap/nha-pho-cao-cap", label: L("Nhà phố cao cấp", "Premium townhouses") },
      { href: "/giai-phap/khach-san-resort", label: L("Khách sạn & Resort", "Hotels & resorts") },
      { href: "/giai-phap/cong-trinh-dac-thu", label: L("Công trình đặc thù", "Specialty projects") },
    ],
  },
  {
    href: "/cong-trinh",
    label: L("Công trình", "Projects"),
    con: [
      { href: "/cong-trinh", label: "GERTIO Projects" },
      { href: "/cong-trinh#cam-hung", label: L("Cảm hứng kiến trúc", "Architectural inspiration") },
    ],
  },
  {
    href: "/hop-tac",
    label: L("Đối tác", "Partners"),
    con: [
      { href: "/hop-tac#dealer", label: L("Đại lý", "Dealers") },
      { href: "/hop-tac#contractor", label: L("Nhà thầu", "Contractors") },
      { href: "/hop-tac#architect", label: L("Kiến trúc sư", "Architects") },
      { href: "/danh-cho-kts", label: L("Thư viện KTS", "Architect library") },
    ],
  },
  {
    href: "/tin-tuc",
    label: L("Tin tức", "News"),
    con: [
      { href: "/tin-tuc/kien-thuc", label: L("Kiến thức", "Knowledge") },
      { href: "/tin-tuc/hoat-dong", label: L("Tin hoạt động", "Company news") },
      { href: "/tin-tuc/cong-trinh", label: L("Câu chuyện công trình", "Project stories") },
      { href: "/tin-tuc/tai-lieu", label: L("Tài liệu & tải về", "Documents & downloads") },
    ],
  },
  {
    href: "/chinh-sach",
    label: L("Chính sách", "Policies"),
    con: [
      { href: "/chinh-sach-bao-mat", label: L("Bảo mật", "Privacy") },
      { href: "/dieu-khoan-su-dung", label: L("Điều khoản sử dụng", "Terms of use") },
      { href: "/chinh-sach-cookie", label: "Cookie" },
      { href: "/chinh-sach-bao-hanh", label: L("Bảo hành & hậu mãi", "Warranty & after-sales") },
      { href: "/chinh-sach-doi-tac", label: L("Đối tác & đại lý", "Partners & dealers") },
    ],
  },
  { href: "/lien-he", label: L("Liên hệ", "Contact") },
];

export type KieuCua = {
  slug: string;
  ten: string;
  tagline: string;
  tongQuan: string;
  khongGian: string[];
  cachMo: string;
  khauDo: string;
  dacDiem: string[];
};

/** Tên thẳng theo quyết định 09/11/2026: không tên hãng. Tagline là bản nháp để chủ dự án duyệt. */
export const KIEU_CUA: KieuCua[] = [
  {
    slug: "cua-truot-nang",
    ten: L("Cửa trượt nâng", "Lift & slide door"),
    tagline: L("Mở rộng tầm nhìn, vận hành êm.", "A wider view, effortless operation."),
    tongQuan: L(
      "Cánh cửa khổ lớn được nâng lên khỏi ray khi vận hành rồi hạ xuống khi đóng, cho cảm giác trượt nhẹ nhàng và đóng kín chắc chắn. Phù hợp với những mặt kính rộng nhìn ra sân vườn, hồ bơi hoặc biển.",
      "The large-format leaf lifts off the track to move and lowers back down when closed, giving a light glide and a firm, tight seal. Suited to wide glass walls that open onto a garden, pool or the sea.",
    ),
    khongGian: L(["Phòng khách", "Sân vườn", "Hồ bơi", "Ban công rộng"], ["Living room", "Garden", "Pool", "Wide balcony"]),
    cachMo: L("Trượt ngang, cánh nâng khỏi ray khi mở", "Slides sideways; the leaf lifts off the track when opening"),
    khauDo: L("Khẩu độ lớn", "Large span"),
    dacDiem: L(
      ["Mặt kính lớn, khung nhôm mảnh", "Vận hành êm", "Đóng kín khi hạ cánh"],
      ["Large glass area, slim aluminum frame", "Smooth operation", "Tight seal when the leaf is lowered"],
    ),
  },
  {
    slug: "cua-di-mo-quay",
    ten: L("Cửa đi mở quay", "Hinged door"),
    tagline: L("Lối vào chắc chắn, đường nét tối giản.", "A solid entrance, minimal lines."),
    tongQuan: L(
      "Cửa đi một hoặc hai cánh mở quay quanh bản lề, phù hợp cho lối vào chính, cửa ra vườn hay cửa ban công. Đường nét gọn, bề mặt anode hoặc sơn tĩnh điện đồng bộ với toàn bộ hệ cửa của công trình.",
      "Single- or double-leaf doors that swing on hinges, suited to the main entrance, garden door or balcony door. Clean lines, with an anodized or powder-coated finish matched to every door and window system in the project.",
    ),
    khongGian: L(["Cửa chính", "Cửa ra vườn", "Cửa ban công"], ["Main entrance", "Garden door", "Balcony door"]),
    cachMo: L("Mở quay vào trong hoặc ra ngoài", "Opens inward or outward on hinges"),
    khauDo: L("Khẩu độ vừa", "Medium span"),
    dacDiem: L(
      ["Dáng cửa truyền thống, nét hiện đại", "Dùng được cho một hoặc hai cánh", "Đồng bộ phụ kiện"],
      ["A traditional form with modern lines", "Available as single or double leaf", "Matched hardware"],
    ),
  },
  {
    slug: "cua-xep-truot",
    ten: L("Cửa xếp trượt", "Bi-fold door"),
    tagline: L("Gập gọn về một phía, mở rộng cả không gian.", "Folds to one side and opens up the whole space."),
    tongQuan: L(
      "Nhiều cánh gập lại và xếp gọn về một hoặc hai phía, cho phép mở gần như toàn bộ khẩu độ. Thích hợp với những không gian muốn liên thông phòng khách và sân hiên theo từng thời điểm trong ngày.",
      "Several leaves fold and stack to one or both sides, opening almost the entire span. Well suited to spaces where the living room and terrace should connect at different times of the day.",
    ),
    khongGian: L(["Phòng khách liên thông sân hiên", "Phòng ăn", "Quầy bar ngoài trời"], ["Living room opening to the terrace", "Dining room", "Outdoor bar"]),
    cachMo: L("Cánh gập và xếp gọn về một hoặc hai phía", "Leaves fold and stack to one or both sides"),
    khauDo: L("Khẩu độ rộng", "Wide span"),
    dacDiem: L(
      ["Mở gần hết khẩu độ", "Linh hoạt theo thời tiết", "Xếp gọn, không chiếm không gian"],
      ["Opens almost the full span", "Adapts to the weather", "Stacks neatly without taking up space"],
    ),
  },
  {
    slug: "cua-so",
    ten: L("Cửa sổ", "Window"),
    tagline: L("Ánh sáng và gió trời, đúng chỗ cần.", "Daylight and fresh air, right where you need them."),
    tongQuan: L(
      "Cửa sổ mở quay hoặc mở hất, đồng bộ đường nét với cửa đi và cửa trượt để toàn bộ mặt tiền thống nhất. Phù hợp với phòng ngủ, phòng làm việc, cầu thang và những vị trí cần lấy sáng, thông gió.",
      "Casement or tilt windows whose lines match the doors and sliding systems, so the whole facade reads as one. Suited to bedrooms, studies, stairwells and any position that needs daylight and ventilation.",
    ),
    khongGian: L(["Phòng ngủ", "Phòng làm việc", "Cầu thang", "Phòng tắm"], ["Bedroom", "Study", "Stairwell", "Bathroom"]),
    cachMo: L("Mở quay hoặc mở hất", "Casement or tilt opening"),
    khauDo: L("Khẩu độ nhỏ đến vừa", "Small to medium span"),
    dacDiem: L(
      ["Đồng bộ mặt tiền", "Thông gió chủ động", "Nhiều kích thước"],
      ["Consistent with the facade", "Controlled ventilation", "Many sizes"],
    ),
  },
];

/** Tên tiếng Anh hiển thị cạnh tên hệ cửa (theo đề xuất 10/11/2026). */
export const TEN_EN_HE_CUA: Record<string, string> = {
  "cua-truot-nang": "Lift & Slide",
  "cua-di-mo-quay": "Casement",
  "cua-xep-truot": "Bi-fold",
  "cua-so": "Window",
};

export const THONG_SO_BANG = L(
  [
    "Bề rộng khung",
    "Độ dày thành nhôm",
    "Thanh cách nhiệt",
    "Độ dày kính tối đa",
    "Tải gió",
    "Hệ số truyền nhiệt khung (Uf)",
  ],
  [
    "Frame width",
    "Aluminum wall thickness",
    "Thermal break",
    "Maximum glass thickness",
    "Wind load",
    "Frame thermal transmittance (Uf)",
  ],
);

/** 4 màu cho Color Selector (đề xuất 10/11/2026). Màu MINH HỌA, mã màu chính thức đang chờ xác nhận. */
export const MAU_NHOM = [
  { ten: "Champagne", hex: "#bfa678" },
  { ten: "Anthracite", hex: "#383e42" },
  { ten: "Ivory", hex: "#e8e2d4" },
  { ten: "Bronze", hex: "#7a5a3a" },
];

/** 8 màu mẫu theo tông brand. Mã màu nhà cung cấp: [CHỖ TRỐNG]. */
export const MAU_HOAN_THIEN = [
  { ten: "Champagne anode", hex: "#bfa678" },
  { ten: L("Than chì", "Graphite"), hex: "#2b2b2d" },
  { ten: L("Inox xước", "Brushed steel"), hex: "#c8c9c6" },
  { ten: L("Ngà", "Ivory"), hex: "#e8e2d4" },
  { ten: L("Nâu đất", "Earth brown"), hex: "#6b5848" },
  { ten: L("Đen mờ", "Matte black"), hex: "#1c1c1e" },
  { ten: L("Xám đá", "Stone grey"), hex: "#7b7a76" },
  { ten: L("Đồng sẫm", "Dark bronze"), hex: "#8a6b45" },
];

/** Loại công trình: một hằng số cho mỗi loại để bộ lọc và dữ liệu dùng chung đúng một chuỗi (không so sánh bằng chữ rời rạc). */
export const LOAI_BIET_THU = L("Biệt thự", "Villa");
export const LOAI_NHA_PHO = L("Nhà phố cao cấp", "Premium townhouse");
export const LOAI_KHACH_SAN = L("Khách sạn & Resort", "Hotel & resort");
export const LOAI_PENTHOUSE = "Penthouse";
export const LOAI_KHAC = L("Khác", "Other");

export const LOAI_CONG_TRINH = [LOAI_BIET_THU, LOAI_NHA_PHO, LOAI_KHACH_SAN, LOAI_PENTHOUSE, LOAI_KHAC];

/** 3 loại hình hiển thị ở khối Công trình và bộ lọc (theo bố cục Winboss) */
export const LOAI_DU_AN = [LOAI_BIET_THU, LOAI_NHA_PHO, LOAI_KHACH_SAN];

export type CongTrinhMinhHoa = {
  slug: string;
  ten: string;
  loai: string;
  khuVuc: string;
  kieuCua: string;
};

const MIEN_BAC = L("Miền Bắc", "Northern Vietnam");
const MIEN_TRUNG = L("Miền Trung", "Central Vietnam");
const MIEN_NAM = L("Miền Nam", "Southern Vietnam");
const [CUA_TRUOT_NANG, CUA_DI, CUA_XEP, CUA_SO] = KIEU_CUA.map((k) => k.ten);

/** 12 mục MINH HỌA (anh Huy chọn 09/11/2026). Không phải công trình thật. */
export const CONG_TRINH_MINH_HOA: CongTrinhMinhHoa[] = [
  { slug: "minh-hoa-01", ten: L("Biệt thự ven biển", "Seaside villa"), loai: LOAI_BIET_THU, khuVuc: MIEN_TRUNG, kieuCua: CUA_TRUOT_NANG },
  { slug: "minh-hoa-02", ten: L("Khách sạn trung tâm", "City-centre hotel"), loai: LOAI_KHACH_SAN, khuVuc: MIEN_NAM, kieuCua: CUA_XEP },
  { slug: "minh-hoa-03", ten: L("Biệt thự vườn", "Garden villa"), loai: LOAI_BIET_THU, khuVuc: MIEN_BAC, kieuCua: CUA_DI },
  { slug: "minh-hoa-04", ten: L("Nhà phố cải tạo", "Renovated townhouse"), loai: LOAI_NHA_PHO, khuVuc: MIEN_BAC, kieuCua: CUA_SO },
  { slug: "minh-hoa-05", ten: L("Biệt thự hồ bơi", "Poolside villa"), loai: LOAI_BIET_THU, khuVuc: MIEN_NAM, kieuCua: CUA_TRUOT_NANG },
  { slug: "minh-hoa-06", ten: L("Resort nghỉ dưỡng", "Holiday resort"), loai: LOAI_KHACH_SAN, khuVuc: MIEN_BAC, kieuCua: CUA_XEP },
  { slug: "minh-hoa-07", ten: L("Biệt thự đồi", "Hillside villa"), loai: LOAI_BIET_THU, khuVuc: MIEN_TRUNG, kieuCua: CUA_TRUOT_NANG },
  { slug: "minh-hoa-08", ten: L("Nhà phố mặt tiền kính", "Glass-fronted townhouse"), loai: LOAI_NHA_PHO, khuVuc: MIEN_NAM, kieuCua: CUA_DI },
  { slug: "minh-hoa-09", ten: L("Biệt thự nghỉ dưỡng", "Resort villa"), loai: LOAI_BIET_THU, khuVuc: MIEN_TRUNG, kieuCua: CUA_XEP },
  { slug: "minh-hoa-10", ten: L("Khách sạn ven biển", "Beachfront hotel"), loai: LOAI_KHACH_SAN, khuVuc: MIEN_NAM, kieuCua: CUA_TRUOT_NANG },
  { slug: "minh-hoa-11", ten: L("Biệt thự ven sông", "Riverside villa"), loai: LOAI_BIET_THU, khuVuc: MIEN_NAM, kieuCua: CUA_DI },
  { slug: "minh-hoa-12", ten: L("Nhà phố hiện đại", "Modern townhouse"), loai: LOAI_NHA_PHO, khuVuc: MIEN_BAC, kieuCua: CUA_SO },
];

export const FAQ_CHUNG = [
  {
    q: L("GERTIO có báo giá trên website không?", "Does GERTIO publish prices on the website?"),
    a: L(
      "Chi phí phụ thuộc vào bản vẽ và yêu cầu cụ thể của từng công trình, nên chúng tôi không đăng giá trên website. Anh chị gửi bản vẽ hoặc đăng ký tư vấn để đội kỹ thuật bóc tách và phản hồi.",
      "Cost depends on the drawings and the specific requirements of each project, so we do not publish prices on the website. Send us your drawings or request a consultation and our technical team will take off the quantities and reply.",
    ),
  },
  {
    q: L("Hộp mẫu góc nhôm gồm những gì?", "What does the aluminum corner sample box contain?"),
    a: L(
      "Hộp mẫu có các góc nhôm nhiều màu, lát cắt thanh nhôm cầu cách nhiệt, mẫu kính và đoạn gioăng, tay nắm để anh chị chạm và so màu tại nhà. Chính sách nhận hộp mẫu sẽ được công bố khi có xác nhận.",
      "The box holds aluminum corner samples in several colours, a cross-section of the thermal-break profile, a glass sample, and gasket and handle samples, so you can touch the materials and compare colours at home. The policy for receiving a sample box will be announced once confirmed.",
    ),
  },
  {
    q: L("Tôi là kiến trúc sư, có tài liệu kỹ thuật để đưa vào hồ sơ thiết kế không?", "I am an architect. Is there technical documentation I can use in my design package?"),
    a: L(
      "Thư viện kỹ thuật gồm mặt cắt DWG, tài liệu PDF và mô hình BIM đang được hoàn thiện. Anh chị có thể đăng ký để nhận khi có tệp, hoặc gửi bản vẽ để đội kỹ thuật tư vấn chi tiết.",
      "The technical library, with DWG cross-sections, PDF documents and BIM models, is being completed. You can register to receive files as they become available, or send us your drawings for detailed advice from our technical team.",
    ),
  },
  {
    q: L("Bản vẽ tôi gửi có được bảo mật không?", "Are the drawings I send kept confidential?"),
    a: L(
      "Bản vẽ chỉ dùng để tư vấn cho đúng công trình đó, không chia sẻ cho bên thứ ba và được xóa sau 30 ngày. Anh chị có thể yêu cầu xóa sớm bất cứ lúc nào.",
      "Drawings are used only to advise on that project, are never shared with third parties and are deleted after 30 days. You can ask for earlier deletion at any time.",
    ),
  },
  {
    q: L("Cửa của GERTIO được gia công ở đâu?", "Where are GERTIO doors fabricated?"),
    a: L(
      "Bộ cửa được gia công chính xác theo bản vẽ tại xưởng GERTIO, rồi lắp đặt tại công trình.",
      "Each door set is fabricated precisely to your drawings at the GERTIO workshop and then installed on site.",
    ),
  },
  {
    q: L("Bảo hành và bảo trì thế nào?", "How do warranty and maintenance work?"),
    a: L(
      "Bảo hành và bảo trì theo chính sách công bố của GERTIO. Thời hạn cụ thể sẽ được cập nhật khi có xác nhận.",
      "Warranty and maintenance follow GERTIO's published policy. Specific terms will be updated once confirmed.",
    ),
  },
];

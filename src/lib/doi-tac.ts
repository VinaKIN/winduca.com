/** Ba nhóm đối tác (đề xuất 10/11/2026, mục 5.4). Nội dung quyền lợi là BẢN NHÁP, chờ anh Huy xác nhận điều kiện hợp tác. */

import { L } from "./lang";

export type NhomDoiTac = {
  id: "dealer" | "contractor" | "architect";
  en: string;
  ten: string;
  tomTat: string;
  anh: string;
  quyenLoi: string[];
  kyThuat: string[];
  taiLieu: string[];
};

export const NHOM_DOI_TAC: NhomDoiTac[] = [
  {
    id: "dealer",
    en: "Dealer Partnership",
    ten: L("Đại lý và nhà phân phối", "Dealers and distributors"),
    tomTat: L("Đồng hành cùng đội ngũ GERTIO để đưa giải pháp cửa nhôm kính đến công trình trong khu vực của bạn.", "Work with the GERTIO team to bring aluminum-and-glass door solutions to projects in your region."),
    anh: "/images/doi-tac/dai-ly.webp",
    quyenLoi: L(["Trao đổi chương trình hợp tác phân phối theo khu vực", "Đào tạo sản phẩm và kỹ năng tư vấn", "Hỗ trợ trưng bày mẫu vật"], ["Discussion of regional distribution partnerships", "Product and consulting training", "Sample display support"]),
    kyThuat: L(["Tư vấn kỹ thuật theo từng công trình", "Phối hợp xử lý yêu cầu của khách hàng"], ["Project-by-project technical advice", "Help handling customer requests"]),
    taiLieu: L(["Catalog sản phẩm (đang hoàn thiện)", "Tài liệu bán hàng (đang hoàn thiện)"], ["Product catalog (in progress)", "Sales materials (in progress)"]),
  },
  {
    id: "contractor",
    en: "Contractor Partnership",
    ten: L("Nhà thầu và đơn vị thi công", "Contractors and installers"),
    tomTat: L("Gửi bản vẽ, nhận bóc tách và hỗ trợ kỹ thuật từ đội ngũ GERTIO trong suốt quá trình thi công.", "Send your drawings and get quantity take-offs and technical support from the GERTIO team throughout installation."),
    anh: "/images/doi-tac/nha-thau.webp",
    quyenLoi: L(["Bóc tách khối lượng theo bản vẽ", "Phối hợp tiến độ thi công", "Một đầu mối làm việc xuyên suốt"], ["Quantity take-off from your drawings", "Coordination with the construction schedule", "A single point of contact throughout"]),
    kyThuat: L(["Hỗ trợ kỹ thuật tại công trình", "Hướng dẫn lắp đặt (đang hoàn thiện)"], ["On-site technical support", "Installation guide (in progress)"]),
    taiLieu: L(["Hồ sơ kỹ thuật PDF (đang hoàn thiện)", "Mặt cắt DWG (đang hoàn thiện)"], ["Technical files in PDF (in progress)", "DWG cross-sections (in progress)"]),
  },
  {
    id: "architect",
    en: "Architect Partnership",
    ten: L("Kiến trúc sư và công ty thiết kế", "Architects and design firms"),
    tomTat: L("Tài liệu kỹ thuật, mặt cắt và tư vấn chi tiết theo bản vẽ cho từng công trình.", "Technical documents, cross-sections and drawing-level advice for each project."),
    anh: "/images/doi-tac/kien-truc-su.webp",
    quyenLoi: L(["Tư vấn chi tiết theo bản vẽ", "Mẫu vật để chạm thử vật liệu", "Trao đổi trực tiếp với đội kỹ thuật"], ["Detail advice from your drawings", "Physical samples to touch and test materials", "Direct conversation with the technical team"]),
    kyThuat: L(["Đề xuất chi tiết tham khảo cho hồ sơ thiết kế", "Gợi ý hệ cửa theo loại công trình"], ["Reference details for design documents", "Door system suggestions by project type"]),
    taiLieu: L(["Thư viện BIM, DWG (đang hoàn thiện)", "Bảng màu vật liệu"], ["BIM and DWG library (in progress)", "Material color chart"]),
  },
];

import type { Metadata } from "next";
import { ChinhSach } from "@/components/ChinhSach";
import { L } from "@/lib/lang";

export const metadata: Metadata = { title: L("Chính sách đối tác và đại lý | GERTIO", "Partner and dealer policy | GERTIO") };

/** Khung chính sách đối tác: điều kiện hợp tác CHƯA có xác nhận nên để chỗ trống. */
export default function ChinhSachDoiTac() {
  return (
    <ChinhSach tieuDe={L("Chính sách đối tác và đại lý", "Partner and dealer policy")} capNhat={L("10/11/2026 (bản nháp)", "Nov 10, 2026 (draft)")}>
      <p>{L("GERTIO hợp tác với đại lý, nhà thầu, kiến trúc sư và công ty thiết kế.", "GERTIO works with dealers, contractors, architects and design firms.")}</p>

      <h2>{L("1. Đối tượng hợp tác", "1. Who we partner with")}</h2>
      <ul>
        <li>{L("Đại lý và nhà phân phối.", "Dealers and distributors.")}</li>
        <li>{L("Nhà thầu và đơn vị thi công.", "Contractors and installers.")}</li>
        <li>{L("Kiến trúc sư và công ty thiết kế.", "Architects and design firms.")}</li>
      </ul>

      <h2>{L("2. Điều kiện và quyền lợi", "2. Conditions and benefits")}</h2>
      <p>{L("Điều kiện hợp tác, quyền lợi, hỗ trợ kỹ thuật và tài liệu: [CHỜ XÁC NHẬN].", "Partnership conditions, benefits, technical support and documents: [CHỜ XÁC NHẬN].")}</p>

      <h2>{L("3. Đăng ký", "3. How to apply")}</h2>
      <p>{L("Anh chị để lại thông tin tại trang Hợp tác, đội ngũ GERTIO sẽ liên hệ trao đổi.", "Leave your details on the Partnership page and the GERTIO team will get in touch.")}</p>
    </ChinhSach>
  );
}

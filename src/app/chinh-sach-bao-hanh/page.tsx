import type { Metadata } from "next";
import { ChinhSach } from "@/components/ChinhSach";
import { L } from "@/lib/lang";

export const metadata: Metadata = { title: L("Chính sách bảo hành và hậu mãi | GERTIO", "Warranty and after-sales policy | GERTIO") };

/** Khung chính sách: thời hạn và điều kiện bảo hành CHƯA có xác nhận nên để chỗ trống. */
export default function ChinhSachBaoHanh() {
  return (
    <ChinhSach tieuDe={L("Chính sách bảo hành và hậu mãi", "Warranty and after-sales policy")} capNhat={L("10/11/2026 (bản nháp)", "Nov 10, 2026 (draft)")}>
      <p>{L("Chính sách này mô tả cách GERTIO hỗ trợ anh chị sau khi bàn giao bộ cửa.", "This policy describes how GERTIO supports you after your doors are handed over.")}</p>

      <h2>{L("1. Phạm vi bảo hành", "1. Warranty scope")}</h2>
      <p>{L("Thời hạn và phạm vi bảo hành cho khung nhôm, bề mặt, kính và phụ kiện: [CHỜ XÁC NHẬN].", "Warranty period and scope for the aluminum frame, finish, glass and hardware: [CHỜ XÁC NHẬN].")}</p>

      <h2>{L("2. Điều kiện bảo hành", "2. Warranty conditions")}</h2>
      <ul>
        <li>{L("Điều kiện lắp đặt và sử dụng: [CHỜ XÁC NHẬN].", "Installation and use conditions: [CHỜ XÁC NHẬN].")}</li>
        <li>{L("Các trường hợp không thuộc phạm vi bảo hành: [CHỜ XÁC NHẬN].", "Cases not covered by the warranty: [CHỜ XÁC NHẬN].")}</li>
      </ul>

      <h2>{L("3. Hậu mãi", "3. After-sales")}</h2>
      <p>{L("Bảo trì, hiệu chỉnh và hỗ trợ kỹ thuật sau bàn giao. Anh chị liên hệ hotline 0947 686 668 hoặc info@gertio.com để được hỗ trợ.", "Maintenance, adjustment and technical support after handover. Contact the hotline 0947 686 668 or info@gertio.com for support.")}</p>

      <h2>{L("4. Quy trình tiếp nhận yêu cầu", "4. How requests are handled")}</h2>
      <p>{L("Thời gian phản hồi và quy trình xử lý: [CHỜ XÁC NHẬN].", "Response time and handling process: [CHỜ XÁC NHẬN].")}</p>
    </ChinhSach>
  );
}

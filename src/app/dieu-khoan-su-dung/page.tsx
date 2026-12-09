import type { Metadata } from "next";
import { ChinhSach } from "@/components/ChinhSach";
import { L } from "@/lib/lang";

export const metadata: Metadata = { title: L("Điều khoản sử dụng | GERTIO", "Terms of use | GERTIO") };

export default function DieuKhoan() {
  return (
    <ChinhSach tieuDe={L("Điều khoản sử dụng", "Terms of use")} capNhat={L("09/11/2026 (bản nháp)", "Nov 9, 2026 (draft)")}>
      <p>{L("Khi truy cập gertio.com, anh chị đồng ý với các điều khoản dưới đây.", "By accessing gertio.com, you agree to the terms below.")}</p>

      <h2>{L("1. Nội dung website", "1. Website content")}</h2>
      <p>
        {L(
          "Nội dung trên website nhằm giới thiệu sản phẩm và dịch vụ của GERTIO, không phải báo giá hay cam kết hợp đồng. Chi phí phụ thuộc vào bản vẽ và yêu cầu cụ thể, được xác nhận trực tiếp với anh chị.",
          "The content on this website is intended to introduce GERTIO's products and services. It is not a quote or a contractual commitment. Costs depend on the drawings and specific requirements and are confirmed directly with you.",
        )}
      </p>

      <h2>{L("2. Hình ảnh trên website", "2. Images on the website")}</h2>
      <p>
        {L(
          "Hình ảnh trên website chỉ nhằm gợi ý, có thể không phải công trình hay sản phẩm thực tế. Màu sắc thực tế có thể khác tùy màn hình và lô hoàn thiện.",
          "Images on the website are for illustration only and may not show actual projects or products. Actual colors may differ depending on your screen and the finishing batch.",
        )}
      </p>

      <h2>{L("3. Thông số kỹ thuật", "3. Technical specifications")}</h2>
      <p>
        {L(
          "Các thông số ghi “Đang chờ xác nhận” sẽ được công bố cùng nguồn kiểm định khi có kết quả. Chúng tôi không cam kết các giá trị chưa được xác nhận.",
          "Specifications marked “Pending confirmation” will be published together with their test source once results are available. We make no commitment on values that have not been confirmed.",
        )}
      </p>

      <h2>{L("4. Tệp kỹ thuật (DWG, BIM, PDF)", "4. Technical files (DWG, BIM, PDF)")}</h2>
      <ul>
        <li>{L("Được dùng cho mục đích thiết kế và thi công công trình của anh chị.", "Provided for designing and building your project.")}</li>
        <li>{L("Không bán lại, không đăng lại công khai khi chưa có sự đồng ý của GERTIO.", "Not to be resold or republished publicly without GERTIO's consent.")}</li>
        <li>{L("Chi tiết và giải pháp là tham khảo; kiến trúc sư chịu trách nhiệm thiết kế cuối cùng.", "Details and solutions are for reference; the architect remains responsible for the final design.")}</li>
      </ul>

      <h2>{L("5. Sở hữu trí tuệ", "5. Intellectual property")}</h2>
      <p>{L("Tên GERTIO, biểu tượng và nội dung trên website thuộc quyền của GERTIO. Vui lòng không sao chép khi chưa được phép.", "The GERTIO name, logo and the content on this website belong to GERTIO. Please do not copy them without permission.")}</p>

      <h2>{L("6. Giới hạn trách nhiệm", "6. Limitation of liability")}</h2>
      <p>
        {L(
          "Chúng tôi cố gắng giữ nội dung chính xác và cập nhật nhưng không đảm bảo website không có sai sót hay gián đoạn.",
          "We try to keep the content accurate and up to date, but we do not guarantee that the website is free of errors or interruptions.",
        )}
      </p>

      <h2>{L("7. Thay đổi", "7. Changes")}</h2>
      <p>{L("Điều khoản có thể được cập nhật. Phiên bản mới có hiệu lực kể từ ngày đăng trên website.", "These terms may be updated. A new version takes effect from the date it is posted on the website.")}</p>
    </ChinhSach>
  );
}

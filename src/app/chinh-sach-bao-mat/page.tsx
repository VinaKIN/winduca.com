import type { Metadata } from "next";
import Link from "next/link";
import { ChinhSach } from "@/components/ChinhSach";
import { L } from "@/lib/lang";
import { DIA_CHI, EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: L("Chính sách bảo mật | GERTIO", "Privacy policy | GERTIO") };

export default function ChinhSachBaoMat() {
  return (
    <ChinhSach tieuDe={L("Chính sách bảo mật", "Privacy policy")} capNhat={L("09/11/2026 (bản nháp)", "Nov 9, 2026 (draft)")}>
      <p>
        {L(
          "Chính sách này giải thích chúng tôi thu thập, sử dụng và bảo vệ thông tin cá nhân của anh chị khi sử dụng website gertio.com, theo quy định về bảo vệ dữ liệu cá nhân của Việt Nam (Nghị định 13/2023/NĐ-CP).",
          "This policy explains how we collect, use and protect your personal information when you use the gertio.com website, in line with Vietnam's personal data protection regulations (Decree 13/2023/ND-CP).",
        )}
      </p>

      <h2>{L("1. Thông tin chúng tôi thu thập", "1. Information we collect")}</h2>
      <ul>
        <li>{L("Họ tên, số điện thoại/Zalo, email (không bắt buộc), tỉnh/thành (không bắt buộc).", "Full name, phone number/Zalo, email (optional), province/city (optional).")}</li>
        <li>{L("Thông tin về công trình: loại công trình, kiểu cửa quan tâm, ghi chú anh chị cung cấp.", "Project information: project type, door types you are interested in, and notes you provide.")}</li>
        <li>{L("Với lịch trải nghiệm: ngày, buổi và số người mong muốn.", "For experience visits: your preferred date, time of day and number of people.")}</li>
        <li>{L("Bản vẽ và tệp anh chị tự nguyện gửi để được tư vấn.", "Drawings and files you choose to send for advice.")}</li>
      </ul>
      <p>{L("Chúng tôi không hỏi ngân sách và không thu địa chỉ nhận hộp mẫu trên website; chuyên viên sẽ hỏi qua điện thoại.", "We do not ask for your budget and we do not collect a delivery address for the sample box on the website; our specialist will ask by phone.")}</p>

      <h2>{L("2. Mục đích sử dụng", "2. How we use it")}</h2>
      <ul>
        <li>{L("Liên hệ xác nhận đăng ký hộp mẫu, lịch trải nghiệm showroom, yêu cầu tư vấn hoặc tài liệu.", "To contact you to confirm a sample box request, a showroom visit, a consultation request or a document request.")}</li>
        <li>{L("Tư vấn và bóc tách theo bản vẽ của công trình.", "To advise and prepare quantity take-offs from your project drawings.")}</li>
        <li>{L("Cải thiện website, chỉ khi anh chị đồng ý cookie đo lường.", "To improve the website, only if you consent to measurement cookies.")}</li>
      </ul>
      <p>{L("Chúng tôi không bán thông tin của anh chị cho bên thứ ba.", "We do not sell your information to third parties.")}</p>

      <h2>{L("3. Nơi lưu trữ và thời hạn", "3. Where it is stored and for how long")}</h2>
      <p>
        {L(
          "Website không lưu thông tin liên hệ của anh chị trên máy chủ web. Thông tin được chuyển tiếp và lưu trong hệ thống nội bộ của GERTIO có mã hóa, chỉ nhân sự được phân quyền mới truy cập. Thời hạn lưu: 12 tháng kể từ lần liên hệ cuối. Bản vẽ gửi để tư vấn được lưu 30 ngày rồi xóa; anh chị có thể yêu cầu xóa sớm.",
          "The website does not store your contact information on the web server. Information is forwarded to and stored in GERTIO's encrypted internal system, which only authorized staff can access. Retention period: 12 months from your last contact. Drawings sent for advice are kept for 30 days and then deleted; you may ask for earlier deletion.",
        )}
      </p>

      <h2>{L("4. Quyền của anh chị", "4. Your rights")}</h2>
      <p>
        {L(
          "Anh chị có quyền biết, truy cập, chỉnh sửa, yêu cầu xóa dữ liệu và rút lại sự đồng ý bất cứ lúc nào. Vui lòng gửi yêu cầu tới đầu mối xử lý dữ liệu cá nhân của chúng tôi: [CHỖ TRỐNG] (họ tên, email).",
          "You have the right to be informed, to access and correct your data, to request its deletion and to withdraw your consent at any time. Please send your request to our personal data contact: [CHỖ TRỐNG] (name, email).",
        )}
      </p>

      <h2>{L("5. Cookie", "5. Cookies")}</h2>
      <p>
        {L(
          <>
            Chúng tôi chỉ dùng cookie cần thiết mặc định. Cookie đo lường và bản đồ chỉ hoạt động khi anh chị đồng ý. Xem{" "}
            <Link href="/chinh-sach-cookie" className="underline">
              Chính sách cookie
            </Link>
            .
          </>,
          <>
            By default we use only essential cookies. Measurement and map cookies run only if you consent. See the{" "}
            <Link href="/chinh-sach-cookie" className="underline">
              Cookie policy
            </Link>
            .
          </>,
        )}
      </p>

      <h2>{L("6. Thông tin liên hệ", "6. Contact information")}</h2>
      <p>
        {L(
          <>GERTIO — [CHỖ TRỐNG] tên pháp nhân, mã số thuế. Địa chỉ: {DIA_CHI}. Hotline: 0947 686 668. Email: {EMAIL}.</>,
          <>GERTIO — [CHỖ TRỐNG] legal entity name, tax code. Address: {DIA_CHI}. Hotline: 0947 686 668. Email: {EMAIL}.</>,
        )}
      </p>
    </ChinhSach>
  );
}

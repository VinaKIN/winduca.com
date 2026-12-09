import type { Metadata } from "next";
import { ChinhSach } from "@/components/ChinhSach";
import { L } from "@/lib/lang";

export const metadata: Metadata = { title: L("Chính sách cookie | GERTIO", "Cookie policy | GERTIO") };

export default function ChinhSachCookie() {
  return (
    <ChinhSach tieuDe={L("Chính sách cookie", "Cookie policy")} capNhat={L("09/11/2026 (bản nháp)", "Nov 9, 2026 (draft)")}>
      <p>{L("Cookie là các tệp nhỏ được lưu trên thiết bị của anh chị khi truy cập website.", "Cookies are small files stored on your device when you visit a website.")}</p>

      <h2>{L("1. Cookie cần thiết", "1. Essential cookies")}</h2>
      <p>{L("Giúp website hoạt động đúng, ví dụ bảo vệ biểu mẫu khỏi spam. Loại này luôn bật.", "They help the website work properly, for example by protecting forms from spam. These are always on.")}</p>

      <h2>{L("2. Cookie không thiết yếu (chỉ khi anh chị đồng ý)", "2. Non-essential cookies (only if you consent)")}</h2>
      <ul>
        <li>{L("Đo lường lượt truy cập (Google Analytics) và quảng cáo (Meta Pixel).", "Visit measurement (Google Analytics) and advertising (Meta Pixel).")}</li>
      </ul>
      <p>
        {L(
          "Hiện website chưa bật các công cụ trên nên không đặt cookie loại này. Khi bật, chúng tôi sẽ hiển thị thông báo cookie và chỉ chạy sau khi anh chị đồng ý.",
          "The website does not currently use these tools, so it sets no cookies of this type. When they are turned on, we will show a cookie notice and run them only after you consent.",
        )}
      </p>

      <h2>{L("2a. Bản đồ nhúng (Google Maps)", "2a. Embedded map (Google Maps)")}</h2>
      <p>
        {L(
          <>
            Bản đồ ở chân trang được tải từ Google khi anh chị cuộn tới phần đó. Khi tải, Google có thể ghi nhận địa chỉ IP và đặt cookie
            theo chính sách của Google. Anh chị có thể bấm &ldquo;Mở trong Maps&rdquo; nếu muốn xem bản đồ trên ứng dụng của mình.
          </>,
          <>
            The map in the footer is loaded from Google when you scroll to it. When it loads, Google may record your IP address and set cookies
            under Google&apos;s own policy. You can click &ldquo;Open in Maps&rdquo; if you would rather view the map in your own app.
          </>,
        )}
      </p>

      <h2>{L("3. Thay đổi lựa chọn", "3. Changing your choice")}</h2>
      <p>{L("Khi có thông báo cookie, anh chị có thể đổi lựa chọn bất cứ lúc nào bằng cách xóa dữ liệu trang trong trình duyệt.", "Once a cookie notice is shown, you can change your choice at any time by clearing the site data in your browser.")}</p>
    </ChinhSach>
  );
}

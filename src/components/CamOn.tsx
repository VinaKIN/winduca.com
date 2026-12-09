"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { HOTLINE, HOTLINE_TEL } from "@/lib/site";
import { L } from "@/lib/lang";

const NOI_DUNG: Record<string, { tieuDe: string; mota: string }> = {
  "sample-box": {
    tieuDe: L("Cảm ơn anh chị đã đăng ký hộp mẫu.", "Thank you for requesting a sample box."),
    mota: L("Chuyên viên sẽ liên hệ xác nhận và hỏi địa chỉ nhận hộp qua điện thoại.", "A specialist will call to confirm and ask for your delivery address."),
  },
  showroom: {
    tieuDe: L("Cảm ơn anh chị đã đặt lịch trải nghiệm.", "Thank you for booking a visit."),
    mota: L("Chuyên viên sẽ liên hệ để xác nhận giờ cụ thể.", "A specialist will contact you to confirm the exact time."),
  },
  "ban-ve": {
    tieuDe: L("Cảm ơn anh chị đã gửi bản vẽ.", "Thank you for sending your drawings."),
    mota: L("Đội kỹ thuật sẽ xem bản vẽ và liên hệ trao đổi. Bản vẽ chỉ dùng để tư vấn và được xóa sau 30 ngày.", "Our technical team will review the drawings and get in touch. Drawings are used for advice only and deleted after 30 days."),
  },
  "tai-lieu": {
    tieuDe: L("Cảm ơn anh chị đã đăng ký nhận tài liệu.", "Thank you for requesting our documents."),
    mota: L("Chúng tôi sẽ gửi tài liệu khi có tệp.", "We will send the documents as soon as the files are ready."),
  },
  "lien-he": {
    tieuDe: L("Cảm ơn anh chị đã liên hệ.", "Thank you for getting in touch."),
    mota: L("Chuyên viên sẽ phản hồi trong giờ làm việc.", "A specialist will reply during business hours."),
  },
};

export function CamOn() {
  const sp = useSearchParams();
  const loai = sp.get("loai") ?? "lien-he";
  const ma = sp.get("ma") ?? "";
  const nd = NOI_DUNG[loai] ?? NOI_DUNG["lien-he"];
  return (
    <section className="nen-toi px-5 pb-24 pt-40 text-nga md:px-10 md:pt-52">
      <div className="mx-auto max-w-[1440px]">
        <p className="nhan-muc text-accent">{L("Đã nhận", "Received")}</p>
        <h1 className="tieu-de mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.1]">{nd.tieuDe}</h1>
        <p className="mt-6 max-w-2xl text-lg text-nga/85">{nd.mota}</p>
        {ma && <p className="mt-6 text-sm text-nga/70">{L("Mã tiếp nhận", "Reference code")}: {ma}</p>}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={HOTLINE_TEL} className="nut nut-chinh">
            {L("Gọi", "Call")} {HOTLINE}
          </a>
          <Link href="/" className="nut nut-vien">
            {L("Về trang chủ", "Back to home")}
          </Link>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { TieuDeTrang } from "@/components/TrangMau";
import { Wrap } from "@/components/ui";
import { L } from "@/lib/lang";

export const metadata: Metadata = {
  title: L("Chính sách | GERTIO", "Policies | GERTIO"),
  description: L("Các chính sách của GERTIO: bảo mật, điều khoản, cookie, bảo hành và đối tác.", "GERTIO policies: privacy, terms, cookies, warranty and partnerships."),
};

const DS = [
  { href: "/chinh-sach-bao-mat", t: L("Chính sách bảo mật", "Privacy policy"), m: L("Cách chúng tôi thu thập, sử dụng và bảo vệ thông tin.", "How we collect, use and protect information.") },
  { href: "/dieu-khoan-su-dung", t: L("Điều khoản sử dụng", "Terms of use"), m: L("Quy định khi sử dụng website GERTIO.", "Rules for using the GERTIO website.") },
  { href: "/chinh-sach-cookie", t: L("Chính sách cookie", "Cookie policy"), m: L("Cookie cần thiết và cookie đo lường (chỉ khi đồng ý).", "Essential cookies and measurement cookies (only with consent).") },
  { href: "/chinh-sach-bao-hanh", t: L("Bảo hành và hậu mãi", "Warranty and after-sales"), m: L("Thời hạn, điều kiện và quy trình hỗ trợ sau bàn giao.", "Terms, conditions and the support process after handover.") },
  { href: "/chinh-sach-doi-tac", t: L("Đối tác và đại lý", "Partners and dealers"), m: L("Điều kiện và quyền lợi hợp tác.", "Partnership conditions and benefits.") },
];

/** Trang Chính sách theo mẫu Winboss (11/11/2026, lần 3): tiêu đề giữa trang, danh sách văn bản gọn. */
export default function ChinhSachHub() {
  return (
    <>
      <TieuDeTrang tieuDe={L("Chính sách của GERTIO", "GERTIO policies")} moTa={L("Các văn bản đang là bản nháp chờ bộ phận pháp chế duyệt.", "These documents are drafts pending review by the legal team.")} />
      <section className="bg-white pb-16 md:pb-24">
        <Wrap>
          <h2 className="text-[1.6rem] font-semibold leading-none md:text-[1.9rem]">{L("Văn bản", "Documents")}</h2>
          <hr className="mt-4 border-0 border-t border-than-chi/70" />
          <ul className="mt-2 divide-y divide-than-chi/15">
            {DS.map((d) => (
              <li key={d.href}>
                <Link href={d.href} className="group grid gap-1 py-5 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-8">
                  <h3 className="text-[17px] font-semibold transition-colors group-hover:text-accent">{d.t}</h3>
                  <p className="text-[14.5px] leading-relaxed text-than-chi/75">{d.m}</p>
                  <span className="text-[13px] font-semibold text-accent" aria-hidden="true">
                    {L("Xem", "View")} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      </section>
    </>
  );
}

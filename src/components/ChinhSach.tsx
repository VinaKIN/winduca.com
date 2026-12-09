import type { ReactNode } from "react";
import { L } from "@/lib/lang";
import { MucLucChinhSach } from "./MucLucChinhSach";
import { PageHero, Wrap } from "./ui";

/** Khung trang chính sách. Nội dung là BẢN NHÁP, chờ bộ phận pháp chế duyệt trước khi công khai. */
export function ChinhSach({ tieuDe, capNhat, children }: { tieuDe: string; capNhat: string; children: ReactNode }) {
  return (
    <>
      <PageHero nhan={L("Pháp lý", "Legal")} tieuDe={tieuDe} moTa={`${L("Cập nhật", "Updated")}: ${capNhat}`} />
      <section className="luoi-ban-ve nen-sang">
        <Wrap className="khoi-doc-gon grid gap-8 lg:grid-cols-[0.7fr_2fr] lg:gap-14">
          <MucLucChinhSach />
          <div className="min-w-0">
            <p className="mb-8 max-w-3xl rounded-[6px] border border-do-do/50 p-4 text-sm text-do-do">
              {L("Bản nháp chờ bộ phận pháp chế duyệt. Nội dung có thể thay đổi trước khi website chính thức đi vào hoạt động.", "Draft pending review by the legal team. The content may change before the website officially goes live.")}
            </p>
            <div className="max-w-3xl space-y-5 text-base leading-[1.75] text-than-chi/90 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-than-chi [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">{children}</div>
          </div>
        </Wrap>
      </section>
    </>
  );
}

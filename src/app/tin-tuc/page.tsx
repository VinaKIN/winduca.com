import { L } from "@/lib/lang";
import type { Metadata } from "next";
import { TinTucTrang } from "@/components/TinTucTrang";

export const metadata: Metadata = {
  title: L("Tin tức | GERTIO", "News | GERTIO"),
  description: L("Kiến thức chuyên môn, tin hoạt động, câu chuyện công trình và tài liệu từ GERTIO.", "Expert knowledge, news, project stories and resources from GERTIO."),
};

/** Trang Tin tức kiểu tạp chí tối giản (12/11/2026): bài nổi bật, lưới bài, lọc chuyên mục và tìm kiếm. */
export default function TinTuc() {
  return <TinTucTrang />;
}

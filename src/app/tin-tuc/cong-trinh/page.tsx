import { L } from "@/lib/lang";
import type { Metadata } from "next";
import { TinTucTrang } from "@/components/TinTucTrang";

export const metadata: Metadata = { title: L("Câu chuyện công trình | GERTIO", "Project stories | GERTIO"), description: L("Công trình và giải pháp triển khai của GERTIO.", "GERTIO projects and how they were delivered.") };

export default function MucCongTrinh() {
  return <TinTucTrang muc="cong-trinh" />;
}

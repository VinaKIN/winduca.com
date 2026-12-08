import type { Metadata } from "next";
import { TinTucTrang } from "@/components/TinTucTrang";

export const metadata: Metadata = { title: "Câu chuyện công trình | GERTIO", description: "Công trình và giải pháp triển khai của GERTIO." };

export default function MucCongTrinh() {
  return <TinTucTrang muc="cong-trinh" />;
}

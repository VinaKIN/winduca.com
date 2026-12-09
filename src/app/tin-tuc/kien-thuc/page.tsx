import { L } from "@/lib/lang";
import type { Metadata } from "next";
import { TinTucTrang } from "@/components/TinTucTrang";

export const metadata: Metadata = { title: L("Kiến thức | GERTIO", "Knowledge | GERTIO"), description: L("Kiến thức kiến trúc, công nghệ cửa và vật liệu từ GERTIO.", "Architecture, door technology and materials knowledge from GERTIO.") };

export default function MucKienThuc() {
  return <TinTucTrang muc="kien-thuc" />;
}

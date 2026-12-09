import { L } from "@/lib/lang";
import type { Metadata } from "next";
import { TinTucTrang } from "@/components/TinTucTrang";

export const metadata: Metadata = { title: L("Tài liệu | GERTIO", "Resources | GERTIO"), description: L("Catalog, hồ sơ kỹ thuật và bảng màu của GERTIO.", "GERTIO catalogs, technical files and color charts.") };

export default function MucTaiLieu() {
  return <TinTucTrang muc="tai-lieu" />;
}

import { L } from "@/lib/lang";
import type { Metadata } from "next";
import { TinTucTrang } from "@/components/TinTucTrang";

export const metadata: Metadata = { title: L("Tin hoạt động | GERTIO", "News | GERTIO"), description: L("Hoạt động, sự kiện và hợp tác của GERTIO.", "Activities, events and partnerships from GERTIO.") };

export default function MucHoatDong() {
  return <TinTucTrang muc="hoat-dong" />;
}

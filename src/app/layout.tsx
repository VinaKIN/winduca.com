import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { NenTuongTac } from "@/components/NenTuongTac";
import { NutLienHeNhanh } from "@/components/NutLienHeNhanh";
import { asset } from "@/lib/asset";
import { HOTLINE } from "@/lib/site";
import { L, LANG } from "@/lib/lang";

const GOC = process.env.NEXT_PUBLIC_SITE_URL ?? "https://vinakin.github.io/winduca.com";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: L("GERTIO — Cửa nhôm kiến trúc cao cấp", "GERTIO — Premium architectural aluminum doors"),
  description: L(
    "Hệ thống nhôm cầu cách nhiệt tiêu chuẩn châu Âu cho biệt thự và penthouse. Nhận hộp mẫu góc nhôm, đặt lịch trải nghiệm.",
    "European-standard thermal-break aluminum systems for villas and penthouses. Request a corner sample box and book a visit.",
  ),
  icons: { icon: asset("/brand/GERTIO-bieu-tuong-mau.svg") },
  metadataBase: new URL(GOC),
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: L("vi_VN", "en_US"),
    siteName: "GERTIO",
    title: L("GERTIO — Cửa nhôm kiến trúc cao cấp", "GERTIO — Premium architectural aluminum doors"),
    description: L(
      "Giải pháp cửa nhôm kính kiến trúc cao cấp, đồng bộ từ hệ nhôm, kính, phụ kiện đến thi công hoàn thiện.",
      "Premium architectural aluminum and glass door solutions, integrated from aluminum systems, glass and hardware to finished installation.",
    ),
    images: [{ url: asset("/images/hero.jpg"), width: 1536, height: 1024, alt: L("Cửa kính khổ lớn mở ra không gian sống", "Large-format glass doors opening onto the living space") }],
  },
  // Bản xem thử nội bộ: chặn công cụ tìm kiếm cho tới ngày go-live.
  // Bản xem thử chặn công cụ tìm kiếm. Khi go-live đặt NEXT_PUBLIC_INDEXABLE=true lúc build (đồng bộ với robots.ts).
  robots: process.env.NEXT_PUBLIC_INDEXABLE === "true" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#231f20",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={LANG} className={roboto.variable}>
      <body className="min-h-screen flex flex-col">
        <a
          href="#noi-dung"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-than-chi focus:shadow-lg"
        >
          {L("Bỏ qua tới nội dung chính", "Skip to main content")}
        </a>
        <Header />
        <main id="noi-dung" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <NutLienHeNhanh />
        <Analytics />
        <NenTuongTac />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                { "@type": "Organization", name: "GERTIO", url: GOC, logo: `${GOC}/brand/GERTIO-bieu-tuong-mau.svg`, telephone: HOTLINE, slogan: "Premium Window & Door" },
                { "@type": "WebSite", name: "GERTIO", url: GOC, inLanguage: LANG },
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}

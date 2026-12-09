"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { BAN_XEM_THU_TINH } from "@/lib/asset";
import { suKien } from "@/lib/analytics";
import { L, LANG } from "@/lib/lang";
import { EMAIL, HOTLINE, HOTLINE_TEL, KIEU_CUA, LOAI_CONG_TRINH } from "@/lib/site";

/** Bản tĩnh (GitHub Pages) gửi tới Cloudflare Worker; bản Vercel dùng /api/lead. */
const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT || "/api/lead";
const CHUA_CO_NOI_NHAN = BAN_XEM_THU_TINH && !process.env.NEXT_PUBLIC_LEAD_ENDPOINT;

export type LoaiForm = "sample-box" | "showroom" | "ban-ve" | "tai-lieu" | "lien-he";

/** Mỗi lựa chọn: [giá trị gửi lên máy chủ (tiếng Việt, để nhân viên đọc), nhãn hiển thị]. */
const CHU_DE: [string, string][] = [
  ["Hộp mẫu góc nhôm", L("Hộp mẫu góc nhôm", "Aluminum corner sample box")],
  ["Đặt lịch showroom", L("Đặt lịch showroom", "Book a showroom visit")],
  ["Bóc tách theo bản vẽ", L("Bóc tách theo bản vẽ", "Quantity take-off from drawings")],
  ["Tài liệu kỹ thuật", L("Tài liệu kỹ thuật", "Technical documents")],
  ["Khác", L("Khác", "Other")],
];
const VAI_TRO: [string, string][] = [
  ["Chủ nhà", L("Chủ nhà", "Homeowner")],
  ["Kiến trúc sư", L("Kiến trúc sư", "Architect")],
  ["Thiết kế nội thất", L("Thiết kế nội thất", "Interior designer")],
  ["Kỹ sư", L("Kỹ sư", "Engineer")],
  ["Nhà thầu", L("Nhà thầu", "Contractor")],
  ["Khác", L("Khác", "Other")],
];

const CAU_DONG_Y: Record<LoaiForm, string> = {
  "sample-box":
    L(
      "Tôi đồng ý để GERTIO liên hệ xác nhận và giao hộp mẫu theo thông tin tôi cung cấp, và xử lý dữ liệu theo Chính sách bảo mật.",
      "I agree that GERTIO may contact me to confirm and deliver the sample box using the details I provided, and process my data under the Privacy Policy.",
    ),
  showroom:
    L(
      "Tôi đồng ý để GERTIO liên hệ xác nhận lịch trải nghiệm theo thông tin tôi cung cấp, và xử lý dữ liệu theo Chính sách bảo mật.",
      "I agree that GERTIO may contact me to confirm the visit schedule using the details I provided, and process my data under the Privacy Policy.",
    ),
  "ban-ve":
    L(
      "Tôi đồng ý để GERTIO dùng bản vẽ này để tư vấn cho đúng công trình, xóa sau 30 ngày, và xử lý dữ liệu theo Chính sách bảo mật.",
      "I agree that GERTIO may use these drawings to advise on this project only, delete them after 30 days, and process my data under the Privacy Policy.",
    ),
  "tai-lieu": L(
    "Tôi đồng ý để GERTIO lưu thông tin để gửi tài liệu và xử lý dữ liệu theo Chính sách bảo mật.",
    "I agree that GERTIO may store my details to send the documents and process my data under the Privacy Policy.",
  ),
  "lien-he": L(
    "Tôi đồng ý để GERTIO liên hệ lại theo thông tin tôi cung cấp, và xử lý dữ liệu theo Chính sách bảo mật.",
    "I agree that GERTIO may contact me using the details I provided, and process my data under the Privacy Policy.",
  ),
};

const NUT: Record<LoaiForm, string> = {
  "sample-box": L("Đăng ký nhận hộp mẫu", "Request a sample box"),
  showroom: L("Gửi yêu cầu đặt lịch", "Request a visit"),
  "ban-ve": L("Gửi bản vẽ để tư vấn", "Send drawings for advice"),
  "tai-lieu": L("Gửi và tải tài liệu", "Submit and download"),
  "lien-he": L("Gửi liên hệ", "Send message"),
};

type Props = {
  loai: LoaiForm;
  tone?: "sang" | "toi";
  kieuCuaMacDinh?: string;
  /** Gọi sau khi gửi thành công (ví dụ tải tệp). Nếu có thì không chuyển sang /cam-on. */
  khiXong?: (ma: string) => void;
  /** Dạng gọn: chỉ họ tên, SĐT, email, đồng ý (dùng ở chân trang). */
  gon?: boolean;
  /** Số cột ở màn hình rộng (mặc định 2). */
  cot?: 2 | 3;
  /** Nội dung điền sẵn ở ô "Nội dung" (ví dụ cấu hình cửa đã chọn). */
  ghiChuMacDinh?: string;
};

export function LeadForm({ loai, tone = "sang", kieuCuaMacDinh = "", khiXong, gon = false, cot = 2, ghiChuMacDinh = "" }: Props) {
  const span = gon ? "" : cot === 3 ? "md:col-span-2 lg:col-span-3" : "md:col-span-2";
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [dangGui, setDangGui] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);
  const [loiTruong, setLoiTruong] = useState<Record<string, string>>({});
  const toi = tone === "toi";

  const nhan = gon ? "sr-only" : `block text-sm font-medium ${toi ? "text-nga" : "text-than-chi"}`;
  const o = gon
    ? "w-full rounded-[2px] border border-than-chi/80 bg-white px-4 py-3 text-base font-light text-than-chi outline-none transition-colors placeholder:text-than-chi/65 focus:border-accent"
    : `mt-2 w-full rounded-md border px-3 py-3 text-base outline-none transition-colors focus:border-accent ${
    toi
      ? "border-inox/40 bg-than-chi/40 text-nga placeholder:text-nga/70"
      : "border-than-chi/25 bg-white text-than-chi placeholder:text-than-chi/65"
  }`;
  const phu = `mt-1 text-xs ${toi ? "text-nga/70" : "text-than-chi/65"}`;
  const loiCss = "mt-1 text-xs text-do-do " + (toi ? "!text-[#e0a0a8]" : "");

  async function guiDi(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoi(null);
    const fd = new FormData(e.currentTarget);
    const l: Record<string, string> = {};
    const ten = String(fd.get("ten") ?? "").trim();
    const sdt = String(fd.get("sdt") ?? "").replace(/[\s.\-]/g, "");
    if (ten.length < 2) l.ten = L("Vui lòng nhập họ tên.", "Please enter your full name.");
    if (!/^(\+84|0)(3|5|7|8|9)\d{8}$/.test(sdt)) l.sdt = L("Số điện thoại chưa đúng (10 số, hoặc +84).", "Invalid phone number (Vietnamese number: 10 digits, or +84).");
    const email = String(fd.get("email") ?? "").trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) l.email = L("Email chưa đúng định dạng.", "Invalid email format.");
    if (!fd.get("dongY")) l.dongY = L("Cần đồng ý để chúng tôi liên hệ.", "Your consent is needed so we can contact you.");
    const tep = fd.get("tep");
    if (tep instanceof File && tep.size > 30 * 1024 * 1024) l.tep = L("Tệp tối đa 30MB. Tệp lớn hơn xin gửi qua đường dẫn.", "Maximum file size is 30MB. For larger files, please send a link.");
    setLoiTruong(l);
    if (Object.keys(l).length) {
      // đưa focus tới trường lỗi đầu tiên để người dùng bàn phím và trình đọc màn hình biết chỗ cần sửa
      window.setTimeout(() => formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(), 0);
      return;
    }

    if (CHUA_CO_NOI_NHAN) {
      // Chưa có Worker: mở thư gửi tới email chung để yêu cầu vẫn đến được GERTIO.
      const tien = { "sample-box": "SB", showroom: "SR", "ban-ve": "BV", "tai-lieu": "TL", "lien-he": "LH" } as const;
      const ten_loai = {
        "sample-box": L("Hộp mẫu", "Sample box"),
        showroom: L("Đặt lịch showroom", "Showroom visit"),
        "ban-ve": L("Gửi bản vẽ", "Drawings"),
        "tai-lieu": L("Tải tài liệu", "Document download"),
        "lien-he": L("Liên hệ", "Contact"),
      } as const;
      const ma = `${tien[loai]}-${Math.floor(1000 + Math.random() * 9000)}`;
      const dong: string[] = [L(`Mã: ${ma}`, `Code: ${ma}`), L(`Loại: ${ten_loai[loai]}`, `Type: ${ten_loai[loai]}`), `ngonNgu: ${LANG}`];
      fd.forEach((v, k) => {
        if (typeof v === "string" && v.trim() && !["website", "dongY", "loai"].includes(k)) dong.push(`${k}: ${v.trim()}`);
      });
      if (tep instanceof File && tep.size > 0) dong.push(L("(Vui lòng đính kèm tệp bản vẽ vào thư này.)", "(Please attach the drawing file to this email.)"));
      const href = `mailto:${EMAIL}?subject=${encodeURIComponent(`GERTIO ${ma} · ${ten_loai[loai]}`)}&body=${encodeURIComponent(dong.join("\n"))}`;
      suKien("generate_lead", { loai, che_do: "mailto" });
      window.location.href = href;
      setLoi(
        L(
          `Trình thư của anh chị sẽ mở để gửi yêu cầu tới ${EMAIL}. Nếu không thấy, vui lòng gọi hotline ${HOTLINE}.`,
          `Your email app will open to send the request to ${EMAIL}. If it doesn't, please call our hotline ${HOTLINE}.`,
        ),
      );
      return;
    }

    fd.set("loai", loai);
    fd.set("ngonNgu", LANG);
    setDangGui(true);
    try {
      const r = await fetch(ENDPOINT, { method: "POST", body: fd });
      const j = (await r.json().catch(() => ({}))) as { ok?: boolean; ma?: string; error?: string };
      if (!r.ok || !j.ok) {
        setLoi(
          j.error === "chua-cau-hinh"
            ? L(`Hệ thống tiếp nhận chưa sẵn sàng. Anh chị vui lòng gọi hotline ${HOTLINE}.`, `Our intake system isn't ready yet. Please call our hotline ${HOTLINE}.`)
            : j.error === "qua-nhieu"
              ? L("Anh chị đã gửi quá nhiều lần. Vui lòng thử lại sau hoặc gọi hotline.", "Too many submissions. Please try again later or call our hotline.")
              : L(`Chưa gửi được. Anh chị vui lòng thử lại hoặc gọi hotline ${HOTLINE}.`, `We couldn't send your request. Please try again or call our hotline ${HOTLINE}.`),
        );
        return;
      }
      const ma = j.ma ?? "";
      suKien("generate_lead", { loai });
      if (khiXong) khiXong(ma);
      else router.push(`/cam-on?loai=${loai}&ma=${encodeURIComponent(ma)}`);
    } catch {
      setLoi(L(`Chưa gửi được. Anh chị vui lòng thử lại hoặc gọi hotline ${HOTLINE}.`, `We couldn't send your request. Please try again or call our hotline ${HOTLINE}.`));
    } finally {
      setDangGui(false);
    }
  }

  const coLoaiCT = loai === "sample-box" || loai === "showroom" || loai === "ban-ve";

  return (
    <form ref={formRef} onSubmit={guiDi} noValidate className={gon ? "grid gap-2.5" : `grid gap-x-5 gap-y-4 md:grid-cols-2 ${cot === 3 ? "lg:grid-cols-3" : ""}`} aria-label={L("Biểu mẫu liên hệ", "Contact form")}>
      {/* bẫy spam: người thật không thấy */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className={nhan} htmlFor={`ten-${loai}`}>
          {L("Họ và tên", "Full name")}
        </label>
        <input id={`ten-${loai}`} name="ten" autoComplete="name" placeholder={gon ? L("Họ và tên", "Full name") : undefined} aria-invalid={loiTruong.ten ? true : undefined} aria-describedby={loiTruong.ten ? `loi-ten-${loai}` : undefined} className={o} required />
        {loiTruong.ten && <p id={`loi-ten-${loai}`} className={loiCss}>{loiTruong.ten}</p>}
      </div>
      <div>
        <label className={nhan} htmlFor={`sdt-${loai}`}>
          {L("Số điện thoại / Zalo", "Phone / Zalo")}
        </label>
        <input id={`sdt-${loai}`} name="sdt" type="tel" inputMode="tel" autoComplete="tel" placeholder={gon ? L("Số điện thoại / Zalo", "Phone / Zalo") : undefined} aria-invalid={loiTruong.sdt ? true : undefined} aria-describedby={loiTruong.sdt ? `loi-sdt-${loai}` : undefined} className={o} required />
        {loiTruong.sdt && <p id={`loi-sdt-${loai}`} className={loiCss}>{loiTruong.sdt}</p>}
      </div>

      <div>
        <label className={nhan} htmlFor={`email-${loai}`}>
          Email <span className="font-normal opacity-70">{L("(không bắt buộc)", "(optional)")}</span>
        </label>
        <input id={`email-${loai}`} name="email" type="email" autoComplete="email" placeholder={gon ? L("Email (không bắt buộc)", "Email (optional)") : undefined} aria-invalid={loiTruong.email ? true : undefined} aria-describedby={loiTruong.email ? `loi-email-${loai}` : undefined} className={o} />
        {loiTruong.email && <p id={`loi-email-${loai}`} className={loiCss}>{loiTruong.email}</p>}
      </div>

      {!gon && (loai === "tai-lieu" || loai === "lien-he" || loai === "ban-ve") && (
        <div>
          <label className={nhan} htmlFor={`vaitro-${loai}`}>
            {L("Bạn là", "You are")}
          </label>
          <select id={`vaitro-${loai}`} name="vaiTro" className={o} defaultValue="">
            <option value="" disabled>
              {L("Chọn", "Select")}
            </option>
            {VAI_TRO.map(([v, nhanV]) => (
              <option key={v} value={v}>
                {nhanV}
              </option>
            ))}
          </select>
        </div>
      )}

      {!gon && loai === "lien-he" && (
        <div>
          <label className={nhan} htmlFor="chude-lien-he">
            {L("Chủ đề", "Topic")}
          </label>
          <select id="chude-lien-he" name="chuDe" className={o} defaultValue="">
            <option value="" disabled>
              {L("Chọn", "Select")}
            </option>
            {CHU_DE.map(([v, nhanV]) => (
              <option key={v} value={v}>
                {nhanV}
              </option>
            ))}
          </select>
        </div>
      )}

      {coLoaiCT && (
        <div>
          <label className={nhan} htmlFor={`loaict-${loai}`}>
            {L("Loại công trình", "Project type")}
          </label>
          <select id={`loaict-${loai}`} name="loaiCongTrinh" className={o} defaultValue="">
            <option value="" disabled>
              {L("Chọn", "Select")}
            </option>
            {LOAI_CONG_TRINH.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
      )}

      {(coLoaiCT || loai === "tai-lieu") && (
        <div>
          <label className={nhan} htmlFor={`kieucua-${loai}`}>
            {L("Kiểu cửa quan tâm", "Door type of interest")}
          </label>
          <select id={`kieucua-${loai}`} name="kieuCua" className={o} defaultValue={kieuCuaMacDinh}>
            <option value="">{L("Chưa rõ", "Not sure")}</option>
            {KIEU_CUA.map((k) => (
              <option key={k.slug} value={k.ten}>
                {k.ten}
              </option>
            ))}
          </select>
        </div>
      )}

      {coLoaiCT && (
        <div>
          <label className={nhan} htmlFor={`tinh-${loai}`}>
            {L("Tỉnh/thành", "Province / city")} <span className="font-normal opacity-70">{L("(không bắt buộc)", "(optional)")}</span>
          </label>
          <input id={`tinh-${loai}`} name="tinh" autoComplete="address-level1" className={o} />
        </div>
      )}

      {loai === "showroom" && (
        <>
          <div>
            <label className={nhan} htmlFor="ngay-showroom">
              {L("Ngày mong muốn", "Preferred date")}
            </label>
            <input id="ngay-showroom" name="ngay" type="date" className={o} />
          </div>
          <div>
            <label className={nhan} htmlFor="buoi-showroom">
              {L("Buổi", "Time of day")}
            </label>
            <select id="buoi-showroom" name="buoi" className={o} defaultValue="Sáng">
              <option value="Sáng">{L("Sáng", "Morning")}</option>
              <option value="Chiều">{L("Chiều", "Afternoon")}</option>
            </select>
          </div>
          <div>
            <label className={nhan} htmlFor="songuoi-showroom">
              {L("Số người", "Number of people")}
            </label>
            <input id="songuoi-showroom" name="soNguoi" type="number" min={1} max={20} defaultValue={2} className={o} />
          </div>
        </>
      )}

      {loai === "ban-ve" && (
        <>
          <div>
            <label className={nhan} htmlFor="tencongtrinh">
              {L("Tên công trình", "Project name")}
            </label>
            <input id="tencongtrinh" name="tenCongTrinh" className={o} />
          </div>
          <div>
            <label className={nhan} htmlFor="khoiluong">
              {L("Khối lượng ước tính (m²)", "Estimated area (m²)")} <span className="font-normal opacity-70">{L("(không bắt buộc)", "(optional)")}</span>
            </label>
            <input id="khoiluong" name="khoiLuong" inputMode="numeric" className={o} />
          </div>
          <div className={span}>
            <label className={nhan} htmlFor="tep-ban-ve">
              {L("Bản vẽ (PDF, DWG, JPG, PNG)", "Drawings (PDF, DWG, JPG, PNG)")}
            </label>
            <input id="tep-ban-ve" name="tep" type="file" accept=".pdf,.dwg,.jpg,.jpeg,.png" aria-invalid={loiTruong.tep ? true : undefined} aria-describedby={loiTruong.tep ? "loi-tep" : undefined} className={`${o} file:mr-4 file:rounded-[2px] file:border-0 file:bg-accent file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white`} />
            <p className={phu}>
              {L(
                "Tối đa 30MB. Bản vẽ chỉ dùng để tư vấn cho đúng công trình này, không chia sẻ cho bên thứ ba, xóa sau 30 ngày; anh chị có thể yêu cầu xóa sớm.",
                "Maximum 30MB. Drawings are used only to advise on this project, never shared with third parties, and deleted after 30 days; you can ask us to delete them sooner.",
              )}
            </p>
            {loiTruong.tep && <p id="loi-tep" className={loiCss}>{loiTruong.tep}</p>}
          </div>
        </>
      )}

      {!gon && (loai === "lien-he" || loai === "ban-ve") && (
        <div className={span}>
          <label className={nhan} htmlFor={`ghichu-${loai}`}>
            {L("Nội dung", "Message")}
          </label>
          <textarea id={`ghichu-${loai}`} name="ghiChu" rows={4} defaultValue={ghiChuMacDinh} className={o} />
        </div>
      )}

      {gon ? (
        /* Biểu mẫu gọn (chân trang): không có ô tích; việc bấm gửi kèm câu thông báo bên dưới là sự đồng ý. */
        <input type="hidden" name="dongY" value="1" />
      ) : (
        <div className={span}>
          <label className={`flex min-h-11 items-start gap-3 py-1 text-sm ${toi ? "text-nga/90" : "text-than-chi/85"}`}>
            <input type="checkbox" name="dongY" aria-invalid={loiTruong.dongY ? true : undefined} aria-describedby={loiTruong.dongY ? `loi-dongy-${loai}` : undefined} className="mt-0.5 h-5 w-5 shrink-0 accent-[#e31937]" />
            <span>{CAU_DONG_Y[loai]}</span>
          </label>
          {loiTruong.dongY && <p id={`loi-dongy-${loai}`} className={loiCss}>{loiTruong.dongY}</p>}
        </div>
      )}

      <div className={span}>
        {loi && (
          <p role="alert" className={`mb-4 text-sm ${toi ? "text-[#e0a0a8]" : "text-do-do"}`}>
            {loi}{" "}
            <a href={HOTLINE_TEL} className="underline">
              {L("Gọi", "Call")} {HOTLINE}
            </a>
          </p>
        )}
        <div className={gon ? "mt-1 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5" : ""}>
          <button
            type="submit"
            disabled={dangGui}
            className={`nut nut-chinh w-full shrink-0 sm:w-auto ${dangGui ? "opacity-60" : ""}`}
          >
            {dangGui ? L("Đang gửi…", "Sending…") : NUT[loai]}
          </button>
          {gon ? (
            <p className={`${phu} !mt-0 max-w-sm leading-snug`}>
              {L(
                "Bấm gửi nghĩa là anh chị đồng ý để GERTIO liên hệ lại theo thông tin cung cấp, xử lý dữ liệu theo",
                "By submitting, you agree that GERTIO may contact you using the details provided and process your data under our",
              )}{" "}
              <Link href="/chinh-sach-bao-mat" className="underline hover:text-accent">
                {L("Chính sách bảo mật", "Privacy Policy")}
              </Link>
              {L(". Chúng tôi không hỏi ngân sách và không đăng giá.", ". We don't ask about budget and we don't publish pricing.")}
            </p>
          ) : (
            <p className={`${phu} max-w-xl`}>{L("Chúng tôi không hỏi ngân sách và không đăng giá. Chuyên viên sẽ liên hệ trong giờ làm việc.", "We don't ask about budget and we don't publish pricing. A specialist will contact you during business hours.")}</p>
          )}
        </div>
      </div>
    </form>
  );
}

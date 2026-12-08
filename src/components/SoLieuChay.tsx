/**
 * Khối số liệu: chỉ những con số đếm được từ danh mục thật (39 hệ, 2 dòng hệ, ảnh mẫu góc). Số dự án, nhà máy, quốc gia
 * chưa được xác nhận nên không hiển thị ở đây; khi có số thật kèm nguồn thì thêm vào danh sách truyền vào.
 */
export type SoLieu = { nhan: string; so: number };

export function SoLieuChay({ muc }: { muc: SoLieu[] }) {
  return (
    <dl className="mt-8 grid max-w-xl grid-cols-3 gap-6 border-t border-inox pt-6 md:mt-12 md:pt-8">
      {muc.map((s) => (
        <div key={s.nhan}>
          <dd className="text-4xl font-light tabular-nums text-than-chi md:text-5xl">{s.so}</dd>
          <dt className="mt-2 text-sm text-than-chi/70">{s.nhan}</dt>
        </div>
      ))}
    </dl>
  );
}

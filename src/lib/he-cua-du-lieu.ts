/**
 * Dữ liệu 39 hệ cửa nhôm kiến trúc GERTIO (08/12/2026): dòng N (18 hệ) và dòng X (21 hệ), từ bộ catalog GERTIO.
 * Ảnh: mẫu góc 3D và bản vẽ mặt cắt 2D. GERTIO chưa công bố thông số kỹ thuật nên các chỉ số để trống;
 * phân loại cửa đi/cửa sổ/trượt suy từ mã hệ, [CẦN XÁC NHẬN] với GERTIO.
 */
export type Hang = "n" | "x";
export type HeCua = {
  id: number;
  hang: Hang;
  ma: string;
  loai: string;
  /** Hệ thống, có thể ghép nhiều ký tự: w cửa sổ, d cửa đi, s trượt, l nâng trượt, f xếp gấp, v vách kính */
  he: string;
  /** t có cầu nhiệt, n không cầu nhiệt, tn có cả hai, rỗng là chưa rõ */
  ketCau: "t" | "n" | "tn" | "";
  /** cn cách nhiệt cao, an an ninh cao, de dễ tiếp cận, sm thông minh / động cơ */
  tags: string[];
  u: string;
  kinKhi: string;
  cachAm: string;
  kinNuoc: string;
  chiuGio: string;
  chongTrom: string;
  ghiChu: string;
  anh: { c: string[]; d: string[] };
  them: boolean;
};

export const TEN_HANG: Record<Hang, string> = { n: "Dòng N", x: "Dòng X" };
export const TEN_TAG: Record<string, string> = { cn: "Cách nhiệt cao", an: "An ninh cao", de: "Dễ tiếp cận", sm: "Thông minh / Có động cơ" };
export const TEN_KET_CAU: Record<string, string> = { t: "Có cầu cách nhiệt", n: "Không cầu nhiệt", tn: "Có cả hai phiên bản" };
export const TEN_HE: Record<string, string> = { w: "Cửa sổ", d: "Cửa đi", s: "Cửa trượt", l: "Nâng trượt", f: "Xếp gấp", v: "Vách kính" };

export const HE_CUA_DS: HeCua[] = [
 {
  "id": 1,
  "hang": "n",
  "ma": "ND105SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd105ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd105ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd105ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd105ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 2,
  "hang": "n",
  "ma": "ND120LS",
  "loai": "Cửa đi nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd120ls-mg.webp",
    "/images/he-cua-gertio/gertio-nd120ls-mg2.webp",
    "/images/he-cua-gertio/gertio-nd120ls-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd120ls-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 3,
  "hang": "n",
  "ma": "ND120SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd120ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd120ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd120ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd120ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 4,
  "hang": "n",
  "ma": "ND125SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd125ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd125ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd125ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd125ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 5,
  "hang": "n",
  "ma": "ND139SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd139ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd139ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd139ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd139ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 6,
  "hang": "n",
  "ma": "ND157SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd157ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd157ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd157ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd157ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 7,
  "hang": "n",
  "ma": "ND185LS",
  "loai": "Cửa đi nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd185ls-mg.webp",
    "/images/he-cua-gertio/gertio-nd185ls-mg2.webp",
    "/images/he-cua-gertio/gertio-nd185ls-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd185ls-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 8,
  "hang": "n",
  "ma": "ND185SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd185ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd185ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd185ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd185ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 9,
  "hang": "n",
  "ma": "ND190SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd190ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd190ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd190ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd190ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 10,
  "hang": "n",
  "ma": "ND70OU",
  "loai": "Cửa đi mở quay",
  "he": "d",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd70ou-mg.webp",
    "/images/he-cua-gertio/gertio-nd70ou-mg2.webp",
    "/images/he-cua-gertio/gertio-nd70ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd70ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 11,
  "hang": "n",
  "ma": "ND90OU",
  "loai": "Cửa đi mở quay",
  "he": "d",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd90ou-mg.webp",
    "/images/he-cua-gertio/gertio-nd90ou-mg2.webp",
    "/images/he-cua-gertio/gertio-nd90ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd90ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 12,
  "hang": "n",
  "ma": "ND93SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nd93ss-mg.webp",
    "/images/he-cua-gertio/gertio-nd93ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nd93ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nd93ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 13,
  "hang": "n",
  "ma": "NW50",
  "loai": "Cửa sổ",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nw50-mg.webp",
    "/images/he-cua-gertio/gertio-nw50-mg2.webp",
    "/images/he-cua-gertio/gertio-nw50-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nw50-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 14,
  "hang": "n",
  "ma": "NW70OU",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nw70ou-mg.webp",
    "/images/he-cua-gertio/gertio-nw70ou-mg2.webp",
    "/images/he-cua-gertio/gertio-nw70ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nw70ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 15,
  "hang": "n",
  "ma": "NW70SOU",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nw70sou-mg.webp",
    "/images/he-cua-gertio/gertio-nw70sou-mg2.webp",
    "/images/he-cua-gertio/gertio-nw70sou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nw70sou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 16,
  "hang": "n",
  "ma": "NW80",
  "loai": "Cửa sổ",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nw80-mg.webp",
    "/images/he-cua-gertio/gertio-nw80-mg2.webp",
    "/images/he-cua-gertio/gertio-nw80-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nw80-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 17,
  "hang": "n",
  "ma": "NW90",
  "loai": "Cửa sổ",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nw90-mg.webp",
    "/images/he-cua-gertio/gertio-nw90-mg2.webp",
    "/images/he-cua-gertio/gertio-nw90-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nw90-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 18,
  "hang": "n",
  "ma": "NW90SS",
  "loai": "Cửa sổ trượt",
  "he": "ws",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-nw90ss-mg.webp",
    "/images/he-cua-gertio/gertio-nw90ss-mg2.webp",
    "/images/he-cua-gertio/gertio-nw90ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-nw90ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 19,
  "hang": "x",
  "ma": "Infnity XD130-20H",
  "loai": "Cửa đi Panorama",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-infnity-xd130-20h-mg.webp",
    "/images/he-cua-gertio/gertio-infnity-xd130-20h-mg2.webp",
    "/images/he-cua-gertio/gertio-infnity-xd130-20h-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-infnity-xd130-20h-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 20,
  "hang": "x",
  "ma": "Panorama XD130LS-20S",
  "loai": "Cửa đi Panorama nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-panorama-xd130ls-20s-mg.webp",
    "/images/he-cua-gertio/gertio-panorama-xd130ls-20s-mg2.webp",
    "/images/he-cua-gertio/gertio-panorama-xd130ls-20s-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-panorama-xd130ls-20s-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 21,
  "hang": "x",
  "ma": "Panorama XD195LS-20H",
  "loai": "Cửa đi Panorama nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20h-mg.webp",
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20h-mg2.webp",
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20h-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20h-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 22,
  "hang": "x",
  "ma": "Panorama XD195LS-20S",
  "loai": "Cửa đi Panorama nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20s-mg.webp",
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20s-mg2.webp",
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20s-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-panorama-xd195ls-20s-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 23,
  "hang": "x",
  "ma": "XCW65",
  "loai": "Vách kính mặt dựng",
  "he": "v",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xcw65-mg.webp",
    "/images/he-cua-gertio/gertio-xcw65-mg2.webp",
    "/images/he-cua-gertio/gertio-xcw65-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xcw65-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 24,
  "hang": "x",
  "ma": "XD120LS",
  "loai": "Cửa đi nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd120ls-mg.webp",
    "/images/he-cua-gertio/gertio-xd120ls-mg2.webp",
    "/images/he-cua-gertio/gertio-xd120ls-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd120ls-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 25,
  "hang": "x",
  "ma": "XD120SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd120ss-mg.webp",
    "/images/he-cua-gertio/gertio-xd120ss-mg2.webp",
    "/images/he-cua-gertio/gertio-xd120ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd120ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 26,
  "hang": "x",
  "ma": "XD185LS",
  "loai": "Cửa đi nâng trượt",
  "he": "dl",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd185ls-mg.webp",
    "/images/he-cua-gertio/gertio-xd185ls-mg2.webp",
    "/images/he-cua-gertio/gertio-xd185ls-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd185ls-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 27,
  "hang": "x",
  "ma": "XD185SS",
  "loai": "Cửa đi trượt",
  "he": "ds",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd185ss-mg.webp",
    "/images/he-cua-gertio/gertio-xd185ss-mg2.webp",
    "/images/he-cua-gertio/gertio-xd185ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd185ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 28,
  "hang": "x",
  "ma": "XD60OU",
  "loai": "Cửa đi mở quay",
  "he": "d",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd60ou-mg.webp",
    "/images/he-cua-gertio/gertio-xd60ou-mg2.webp",
    "/images/he-cua-gertio/gertio-xd60ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd60ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 29,
  "hang": "x",
  "ma": "XD70OU",
  "loai": "Cửa đi mở quay",
  "he": "d",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd70ou-mg.webp",
    "/images/he-cua-gertio/gertio-xd70ou-mg2.webp",
    "/images/he-cua-gertio/gertio-xd70ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd70ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 30,
  "hang": "x",
  "ma": "XD86OU",
  "loai": "Cửa đi mở quay",
  "he": "d",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xd86ou-mg.webp",
    "/images/he-cua-gertio/gertio-xd86ou-mg2.webp",
    "/images/he-cua-gertio/gertio-xd86ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xd86ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 31,
  "hang": "x",
  "ma": "XDF120LS",
  "loai": "Cửa xếp gấp",
  "he": "f",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xdf120ls-mg.webp",
    "/images/he-cua-gertio/gertio-xdf120ls-mg2.webp",
    "/images/he-cua-gertio/gertio-xdf120ls-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xdf120ls-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 32,
  "hang": "x",
  "ma": "XVE100IN",
  "loai": "Hệ XVE (vách / thông gió)",
  "he": "v",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xve100in-mg.webp",
    "/images/he-cua-gertio/gertio-xve100in-mg2.webp",
    "/images/he-cua-gertio/gertio-xve100in-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xve100in-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 33,
  "hang": "x",
  "ma": "XW110OU+Mesh",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw110ouplusmesh-mg.webp",
    "/images/he-cua-gertio/gertio-xw110ouplusmesh-mg2.webp",
    "/images/he-cua-gertio/gertio-xw110ouplusmesh-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw110ouplusmesh-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 34,
  "hang": "x",
  "ma": "XW125OU+Mesh",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw125ouplusmesh-mg.webp",
    "/images/he-cua-gertio/gertio-xw125ouplusmesh-mg2.webp",
    "/images/he-cua-gertio/gertio-xw125ouplusmesh-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw125ouplusmesh-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 35,
  "hang": "x",
  "ma": "XW125SS",
  "loai": "Cửa sổ trượt",
  "he": "ws",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw125ss-mg.webp",
    "/images/he-cua-gertio/gertio-xw125ss-mg2.webp",
    "/images/he-cua-gertio/gertio-xw125ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw125ss-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 36,
  "hang": "x",
  "ma": "XW60OU",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw60ou-mg.webp",
    "/images/he-cua-gertio/gertio-xw60ou-mg2.webp",
    "/images/he-cua-gertio/gertio-xw60ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw60ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 37,
  "hang": "x",
  "ma": "XW70OU",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw70ou-mg.webp",
    "/images/he-cua-gertio/gertio-xw70ou-mg2.webp",
    "/images/he-cua-gertio/gertio-xw70ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw70ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 38,
  "hang": "x",
  "ma": "XW86OU",
  "loai": "Cửa sổ mở quay",
  "he": "w",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw86ou-mg.webp",
    "/images/he-cua-gertio/gertio-xw86ou-mg2.webp",
    "/images/he-cua-gertio/gertio-xw86ou-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw86ou-2d.webp"
   ]
  },
  "them": false
 },
 {
  "id": 39,
  "hang": "x",
  "ma": "XW93SS",
  "loai": "Cửa sổ trượt",
  "he": "ws",
  "ketCau": "",
  "tags": [],
  "u": "",
  "kinKhi": "",
  "cachAm": "",
  "kinNuoc": "",
  "chiuGio": "",
  "chongTrom": "",
  "ghiChu": "Phân loại theo mã hệ, [CẦN XÁC NHẬN] với GERTIO",
  "anh": {
   "c": [
    "/images/he-cua-gertio/gertio-xw93ss-mg.webp",
    "/images/he-cua-gertio/gertio-xw93ss-mg2.webp",
    "/images/he-cua-gertio/gertio-xw93ss-mg3.webp"
   ],
   "d": [
    "/images/he-cua-gertio/gertio-xw93ss-2d.webp"
   ]
  },
  "them": false
 }
];

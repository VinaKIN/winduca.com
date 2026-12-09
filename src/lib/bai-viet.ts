import { L, LA_VI } from "@/lib/lang";

/**
 * Bài Kiến thức (10/11/2026). BẢN BIÊN SOẠN CHUNG: giải thích nguyên lý phổ biến, KHÔNG có số liệu, chứng nhận hay
 * tuyên bố riêng về sản phẩm GERTIO. Cần đội kỹ thuật GERTIO duyệt trước khi công bố chính thức.
 */

export type MucId = "kien-thuc" | "hoat-dong" | "cong-trinh" | "tai-lieu";

export type MucBai = { h: string; p: string[] };

export type BaiViet = {
  slug: string;
  /** Chuyên mục của Tin tức (mặc định "kien-thuc"). */
  muc?: MucId;
  /** Chủ đề bài (nhãn tiếng Anh cũ, dùng TEN_CHU_DE để hiện tên theo ngôn ngữ). Là khóa, không dịch. */
  chuyenMuc: string;
  tieuDe: string;
  tomTat: string;
  anh: string;
  /** "ky-thuat": ảnh nền trong (mẫu 3D, bản vẽ 2D) đặt trên khung tối kiểu bản vẽ, không cắt xén. */
  kieu?: "ky-thuat";
  ngay: string;
  noiDung: MucBai[];
  ketLuan: string;
};

export const BAI_VIET: BaiViet[] = [
  {
    slug: "chon-cua-theo-khong-gian",
    chuyenMuc: "Architecture & Design",
    tieuDe: L("Chọn cửa theo không gian: phòng khách, ban công, phòng ngủ", "Choosing doors by space: living room, balcony, bedroom"),
    tomTat: L(
      "Mỗi không gian dùng cửa khác nhau. Vài câu hỏi đơn giản giúp chọn kiểu cửa trước khi nói đến vật liệu.",
      "Each space calls for a different door. A few simple questions help you choose the type before you get to materials.",
    ),
    anh: "/images/giai-phap/can-ho-cao-cap-1.webp",
    ngay: "2026-11-12",
    noiDung: [
      {
        h: L("Bắt đầu từ cách dùng, không phải từ kiểu cửa", "Start with how it is used, not with the door type"),
        p: [
          L(
            "Cùng là một ô cửa, nhưng cửa phòng khách, cửa ban công và cửa phòng ngủ phục vụ những việc rất khác nhau. Phòng khách cần tầm nhìn và lối ra vào rộng, ban công cần tiết kiệm diện tích khi mở, phòng ngủ cần yên tĩnh và riêng tư.",
            "An opening is an opening, yet a living room door, a balcony door and a bedroom door do very different jobs. A living room needs views and a wide way through, a balcony needs to save space when open, and a bedroom needs quiet and privacy.",
          ),
          L(
            "Trước khi chọn kiểu cửa, nên viết ra vài câu: ô cửa này mở bao nhiêu lần mỗi ngày, ai dùng, và mong muốn lớn nhất là gì. Câu trả lời thường đã gợi ý được kiểu mở phù hợp.",
            "Before choosing a door type, write down a few lines: how many times a day this opening is used, who uses it, and what matters most. The answers usually point to the right way of opening.",
          ),
        ],
      },
      {
        h: L("Gợi ý theo từng không gian", "Suggestions for each space"),
        p: [
          L(
            "Phòng khách liên thông với sân vườn thường hợp với cánh lớn trượt hoặc xếp gọn để mở rộng tầm nhìn. Ban công và lô gia hợp với cánh trượt vì không chiếm chỗ khi mở. Phòng ngủ và phòng làm việc thường ưu tiên cửa sổ có thể thông gió mà vẫn giữ được sự riêng tư.",
            "A living room that opens onto a garden usually suits large sliding or folding leaves that widen the view. Balconies and loggias suit sliding leaves because they take no room when open. Bedrooms and home offices usually favor windows that ventilate while keeping privacy.",
          ),
          L(
            "Đây là gợi ý chung. Bản vẽ, hướng nắng, tiếng ồn và khẩu độ thực tế sẽ quyết định cấu hình cuối cùng.",
            "These are general suggestions. The drawings, sun direction, noise and actual span decide the final configuration.",
          ),
        ],
      },
      {
        h: L("Giữ sự đồng bộ giữa các ô cửa", "Keep the openings consistent"),
        p: [
          L(
            "Khi nhiều kiểu cửa cùng xuất hiện trong một công trình, đường nét khung và màu hoàn thiện nên thống nhất. Một ngôn ngữ chung giúp mặt tiền và nội thất liền mạch, dù từng ô cửa có cách mở khác nhau.",
            "When several door types appear in one project, frame lines and finish colors should match. A shared language keeps the facade and interior seamless, even if each opening works differently.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Anh chị có thể gửi bản vẽ hoặc mô tả không gian để đội kỹ thuật GERTIO gợi ý kiểu cửa phù hợp.",
      "You can send drawings or a description of the space, and the GERTIO technical team will suggest a suitable door type.",
    ),
  },
  {
    slug: "cach-doc-ban-ve-cua-truoc-khi-dat-hang",
    chuyenMuc: "Architecture & Design",
    tieuDe: L("Cách đọc bản vẽ cửa trước khi đặt hàng", "How to read door drawings before you order"),
    tomTat: L(
      "Vài điểm cần nhìn kỹ trên bản vẽ để tránh sửa đổi tốn kém khi cửa đã sản xuất.",
      "A few points to check on the drawings to avoid costly changes once the doors are in production.",
    ),
    anh: "/images/he-cua-gertio/gertio-xd120ss-mg.webp",
    kieu: "ky-thuat",
    ngay: "2026-11-12",
    noiDung: [
      {
        h: L("Bản vẽ cho biết điều gì?", "What do the drawings tell you?"),
        p: [
          L(
            "Bản vẽ cửa thường gồm mặt đứng thể hiện hình dạng và cách chia ô, và mặt cắt thể hiện cấu tạo khung, kính và phụ kiện. Hai loại bản vẽ này bổ sung cho nhau: mặt đứng cho thấy cửa trông thế nào, mặt cắt cho thấy cửa được làm ra sao.",
            "Door drawings usually include an elevation, which shows the shape and how the panels are divided, and a cross-section, which shows how the frame, glass and hardware are built. The two complement each other: the elevation shows how the door looks, the section shows how it is made.",
          ),
        ],
      },
      {
        h: L("Những điểm nên kiểm tra", "What to check"),
        p: [
          L(
            "Trước hết là kích thước và vị trí mở của từng cánh: cánh nào mở, cánh nào cố định, mở vào trong hay ra ngoài. Tiếp theo là cao độ sàn và ngưỡng cửa, vì chi tiết này ảnh hưởng đến cả vận hành lẫn thoát nước.",
            "Start with the size and opening position of each leaf: which leaves open, which are fixed, and whether they open inward or outward. Next, check the floor level and the threshold, because this detail affects both operation and drainage.",
          ),
          L(
            "Cuối cùng là các ghi chú về màu hoàn thiện, loại kính và phụ kiện. Nếu một ghi chú chưa rõ, hãy hỏi lại trước khi chốt thay vì chờ đến khi lắp đặt.",
            "Finally, read the notes on finish color, glass type and hardware. If a note is unclear, ask before you sign off rather than waiting until installation.",
          ),
        ],
      },
      {
        h: L("Cùng đội kỹ thuật rà soát", "Review it with the technical team"),
        p: [
          L(
            "Bóc tách cùng đội kỹ thuật giúp phát hiện sớm những chỗ bản vẽ kiến trúc chưa tính đến chi tiết cửa, ví dụ chỗ giấu ray hoặc khoảng hở lắp đặt. Làm rõ ở giai đoạn này luôn nhẹ nhàng hơn xử lý tại công trình.",
            "A quantity take-off with the technical team catches early the places where the architectural drawings have not yet accounted for door details, such as a recess to hide the track or the installation clearance. Settling these at this stage is always easier than fixing them on site.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Anh chị có thể gửi bản vẽ để đội kỹ thuật GERTIO cùng rà soát trước khi chốt cấu hình.",
      "You can send your drawings so the GERTIO technical team can review them with you before the configuration is final.",
    ),
  },
  {
    slug: "kinh-hop-trong-cua-nhom-nen-hoi-gi",
    chuyenMuc: "Material & Engineering",
    tieuDe: L("Kính hộp trong cửa nhôm: những điều nên hỏi", "Insulated glass in aluminum doors: what to ask"),
    tomTat: L(
      "Kính chiếm phần lớn diện tích cửa. Biết đặt câu hỏi đúng giúp chọn kính phù hợp với không gian.",
      "Glass makes up most of a door's area. Knowing the right questions helps you choose glass that suits the space.",
    ),
    anh: "/images/engineering/exploded-windows.webp",
    ngay: "2026-11-12",
    noiDung: [
      {
        h: L("Kính hộp là gì?", "What is insulated glass?"),
        p: [
          L(
            "Kính hộp gồm hai hay nhiều lớp kính ngăn cách bằng một khoảng đệm kín. Cấu tạo này góp phần cải thiện cách nhiệt và cách âm so với kính một lớp, tùy vào cấu hình cụ thể.",
            "Insulated glass has two or more panes separated by a sealed spacer cavity. Depending on the configuration, this construction helps improve thermal and sound insulation compared with a single pane.",
          ),
        ],
      },
      {
        h: L("Câu hỏi nên đặt cho nhà cung cấp", "Questions to ask your supplier"),
        p: [
          L(
            "Hãy hỏi về cấu hình lớp kính, loại kính (kính cường lực, kính dán an toàn, kính phủ) và cách nhà cung cấp kiểm soát chất lượng thanh đệm và keo làm kín. Hỏi thêm về tài liệu kiểm định nếu có.",
            "Ask about the pane configuration, the glass type (tempered, laminated safety, coated) and how the supplier controls the quality of the spacer bar and sealant. Also ask for test documents, if available.",
          ),
          L(
            "Cũng nên nói rõ vị trí lắp: mặt hướng nắng, mặt hướng đường lớn hay khu vực cần an toàn cao sẽ đòi hỏi cấu hình khác nhau.",
            "Be clear about where it will be installed too: a sun-facing side, a side facing a busy road or an area that needs high safety will each call for a different configuration.",
          ),
        ],
      },
      {
        h: L("Đừng quên khung và gioăng", "Do not forget the frame and gaskets"),
        p: [
          L(
            "Kính tốt chỉ phát huy khi khung, gioăng và cách lắp đặt tương xứng. Khả năng cách nhiệt và cách âm của cả bộ cửa là kết quả của toàn bộ các thành phần cùng làm việc.",
            "Good glass performs only when the frame, gaskets and installation match it. The thermal and sound insulation of the whole door is the result of all its components working together.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Số liệu cụ thể nên lấy từ tài liệu kiểm định của từng hệ cửa. Anh chị có thể liên hệ để được tư vấn theo công trình.",
      "Specific figures should come from the test documents of each door system. You can contact us for advice on your project.",
    ),
  },
  {
    slug: "bao-tri-cua-nhom-kinh-viec-nho-giu-cua-ben",
    chuyenMuc: "Window Technology",
    tieuDe: L("Bảo trì cửa nhôm kính: những việc nhỏ giữ cửa bền lâu", "Maintaining aluminum and glass doors: small tasks that keep them lasting"),
    tomTat: L(
      "Vệ sinh ray, kiểm tra gioăng và tra phụ kiện đúng lúc giúp cửa vận hành êm lâu hơn.",
      "Cleaning the track, checking the gaskets and lubricating the hardware on time keeps doors running smoothly for longer.",
    ),
    anh: "/images/xuong/tay-nghe-phu-kien-v2.webp",
    ngay: "2026-11-12",
    noiDung: [
      {
        h: L("Vệ sinh ray và rãnh thoát nước", "Clean the track and drainage channel"),
        p: [
          L(
            "Bụi và cát tích tụ trong ray làm bánh xe và con lăn nhanh mòn, cánh trượt nặng và ồn hơn. Hút bụi và lau ray định kỳ, kiểm tra rãnh thoát nước không bị nghẹt, là việc đơn giản nhưng hiệu quả nhất.",
            "Dust and sand that build up in the track wear out wheels and rollers quickly, and make the leaf heavier and noisier. Vacuuming and wiping the track regularly, and checking that the drainage channel is not blocked, is the simplest and most effective task.",
          ),
        ],
      },
      {
        h: L("Kiểm tra gioăng và phụ kiện", "Check the gaskets and hardware"),
        p: [
          L(
            "Gioăng cao su có thể cứng hoặc nứt theo thời gian. Khi thấy gioăng hở hoặc biến dạng, nên báo để thay đúng loại. Tay nắm, bản lề và khóa cũng cần được vặn chặt và tra dầu phù hợp theo hướng dẫn của nhà cung cấp.",
            "Rubber gaskets can harden or crack over time. When a gasket looks open or deformed, report it so the right type can be fitted. Handles, hinges and locks also need tightening and suitable lubrication, as the supplier instructs.",
          ),
        ],
      },
      {
        h: L("Khi nào nên gọi kỹ thuật?", "When to call the technical team"),
        p: [
          L(
            "Nếu cánh cửa bị xệ, khó đóng, đóng không kín hoặc có tiếng kêu bất thường, đừng tự ý tháo chỉnh bộ phận chịu lực. Hãy liên hệ đội kỹ thuật để kiểm tra và hiệu chỉnh đúng cách.",
            "If a leaf sags, is hard to close, does not close tightly or makes an unusual noise, do not adjust load-bearing parts yourself. Contact the technical team to inspect and adjust it properly.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Chính sách bảo hành và hậu mãi cụ thể đang được hoàn thiện. Anh chị liên hệ GERTIO để được hỗ trợ khi cần.",
      "The specific warranty and after-sales policy is being finalized. Contact GERTIO whenever you need support.",
    ),
  },
  {
    slug: "anh-sang-tu-nhien-va-cua-kinh-lon",
    chuyenMuc: "Architecture & Design",
    tieuDe: L("Ánh sáng tự nhiên và cửa kính lớn: cân bằng thế nào?", "Natural light and large glass doors: how to balance them"),
    tomTat: L(
      "Mặt kính lớn đón sáng và tầm nhìn, nhưng cũng cần tính đến nắng nóng, chói và riêng tư.",
      "Large glass surfaces bring in light and views, but heat, glare and privacy need to be considered too.",
    ),
    anh: "/images/giai-phap/penthouse-1.webp",
    ngay: "2026-11-12",
    noiDung: [
      {
        h: L("Vì sao nên có nhiều ánh sáng tự nhiên?", "Why have plenty of natural light?"),
        p: [
          L(
            "Ánh sáng tự nhiên làm không gian thoáng và dễ chịu hơn, đồng thời giúp giảm nhu cầu bật đèn ban ngày. Cửa kính lớn là cách trực tiếp nhất để đưa ánh sáng và tầm nhìn vào nhà.",
            "Natural light makes a space airier and more comfortable, and reduces the need for lights during the day. Large glass doors are the most direct way to bring light and views into a home.",
          ),
        ],
      },
      {
        h: L("Những điều cần cân bằng", "What needs balancing"),
        p: [
          L(
            "Mặt kính hướng nắng có thể gây chói và nóng. Giải pháp thường kết hợp nhiều yếu tố: loại kính, mái hiên hoặc lam che, rèm và cách bố trí nội thất. Không có một đáp án chung, vì mỗi hướng nhà có điều kiện riêng.",
            "Sun-facing glass can cause glare and heat. The solution usually combines several factors: the glass type, eaves or louvers, curtains and the furniture layout. There is no single answer, because each orientation has its own conditions.",
          ),
          L(
            "Riêng tư cũng là câu hỏi quan trọng với nhà phố và căn hộ. Vị trí ô mở, cách chia ô kính và rèm hoặc kính mờ có thể giải quyết tùy tình huống.",
            "Privacy is also an important question for townhouses and apartments. The position of openings, how the glass is divided, and curtains or frosted glass can address it, depending on the situation.",
          ),
        ],
      },
      {
        h: L("Trao đổi sớm với kiến trúc sư", "Talk to your architect early"),
        p: [
          L(
            "Quyết định về diện tích kính nên được cân nhắc từ giai đoạn thiết kế, cùng với hướng nhà, che nắng và thông gió. Khi đó cửa không chỉ là chi tiết hoàn thiện mà là một phần của ý đồ kiến trúc.",
            "The amount of glass should be considered from the design stage, together with orientation, shading and ventilation. The door then becomes part of the architectural intent, not just a finishing detail.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Anh chị có thể gửi bản vẽ để đội kỹ thuật GERTIO cùng kiến trúc sư cân nhắc giải pháp cửa phù hợp từng hướng nhà.",
      "You can send your drawings so the GERTIO technical team and your architect can weigh up the right door solution for each orientation.",
    ),
  },
  {
    slug: "cua-truot-nang-khac-gi-cua-truot-thuong",
    chuyenMuc: "Window Technology",
    tieuDe: L("Cửa trượt nâng khác gì cửa trượt thường?", "How is a lift & slide door different from a standard sliding door?"),
    tomTat: L(
      "Hai kiểu cửa cùng trượt ngang nhưng khác nhau ở cách cánh tựa vào ray và cách đóng kín.",
      "Both types slide sideways, but they differ in how the leaf rests on the track and how it seals when closed.",
    ),
    anh: "/images/he-cua-gertio/gertio-nd120ls-mg.webp",
    kieu: "ky-thuat",
    ngay: "2026-11-10",
    noiDung: [
      {
        h: L("Cửa trượt thường vận hành thế nào?", "How does a standard sliding door work?"),
        p: [
          L(
            "Ở cửa trượt thường, cánh cửa luôn nằm trên các bánh xe chạy trong ray. Khi đóng, cánh dừng lại ở vị trí khép kín nhưng trọng lượng vẫn dồn lên bánh xe.",
            "In a standard sliding door, the leaf always sits on wheels running in the track. When closed, the leaf stops in the shut position, but its weight still rests on the wheels.",
          ),
          L(
            "Gioăng ở cửa trượt thường chủ yếu ép nhẹ vào khung, nên độ kín phụ thuộc nhiều vào độ chính xác khi lắp và mức hao mòn của bánh xe, ray theo thời gian.",
            "The gaskets in a standard sliding door mainly press lightly against the frame, so the seal depends heavily on installation accuracy and on how the wheels and track wear over time.",
          ),
        ],
      },
      {
        h: L("Cửa trượt nâng khác ở điểm nào?", "What is different about a lift & slide door?"),
        p: [
          L(
            "Cửa trượt nâng có tay nắm gắn cơ cấu nâng. Khi xoay tay nắm để mở, cánh được nâng lên khỏi gioăng và tựa vào các con lăn, nhờ đó cánh nặng vẫn trượt nhẹ.",
            "A lift & slide door has a handle linked to a lifting mechanism. When you turn the handle to open, the leaf is raised off the gaskets and rests on rollers, so even a heavy leaf glides easily.",
          ),
          L(
            "Khi đóng, cánh được hạ xuống: trọng lượng cánh ép vào gioăng quanh khung, giúp bộ cửa đóng kín chắc chắn hơn so với kiểu trượt thường.",
            "When closing, the leaf is lowered: its weight presses against the gaskets around the frame, so the door seals more firmly than a standard sliding door.",
          ),
        ],
      },
      {
        h: L("Khi nào nên chọn cửa trượt nâng?", "When to choose a lift & slide door"),
        p: [
          L(
            "Kiểu cửa này phù hợp với mặt kính lớn, cánh nặng, nơi người dùng muốn mở rộng tầm nhìn ra sân vườn, hồ bơi hoặc ban công mà vẫn cần đóng kín khi cần.",
            "This type suits large glass areas and heavy leaves, where users want to open up the view to a garden, pool or balcony while still being able to close up tightly when needed.",
          ),
          L(
            "Cần lưu ý nền sàn phẳng, ray được vệ sinh định kỳ và chọn đúng phụ kiện cho trọng lượng cánh. Kích thước và cấu hình cụ thể nên được đội kỹ thuật tư vấn theo bản vẽ.",
            "Keep in mind a level floor, regular track cleaning and the right hardware for the leaf weight. Specific sizes and configurations should be advised by the technical team from the drawings.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Chọn kiểu cửa theo khẩu độ, mục đích sử dụng và bản vẽ công trình. Anh chị có thể gửi bản vẽ để đội kỹ thuật GERTIO tư vấn.",
      "Choose the door type by span, intended use and the project drawings. You can send your drawings for the GERTIO technical team to advise.",
    ),
  },
  {
    slug: "cach-doc-chi-so-uw-cua-cach-nhiet",
    chuyenMuc: "Material & Engineering",
    tieuDe: L("Cách đọc chỉ số Uw của cửa cách nhiệt", "How to read the Uw value of a thermally insulated door"),
    tomTat: L(
      "Uw cho biết khả năng cản nhiệt của cả bộ cửa, và cách so sánh các con số này cho đúng.",
      "Uw tells you how well the whole door resists heat flow, and how to compare these figures correctly.",
    ),
    anh: "/images/he-cua-gertio/gertio-xw70ou-mg.webp",
    kieu: "ky-thuat",
    ngay: "2026-11-10",
    noiDung: [
      {
        h: L("Uw là gì?", "What is Uw?"),
        p: [
          L(
            "Uw là hệ số truyền nhiệt của toàn bộ cửa, tính cả khung, kính và phần liên kết giữa chúng. Đơn vị thường dùng là W/m²K.",
            "Uw is the heat transfer coefficient of the entire door, counting the frame, the glass and the junction between them. It is usually given in W/m²K.",
          ),
          L(
            "Số càng thấp, nhiệt truyền qua cửa càng ít, tức khả năng cách nhiệt càng tốt.",
            "The lower the number, the less heat passes through the door, meaning better thermal insulation.",
          ),
        ],
      },
      {
        h: L("Uw được tạo nên từ những gì?", "What is Uw made of?"),
        p: [
          L(
            "Uf là hệ số của riêng khung. Ug là hệ số của riêng kính. Ngoài ra còn phần cầu nhiệt ở mép kính nơi kính gặp khung.",
            "Uf is the coefficient of the frame alone. Ug is the coefficient of the glass alone. There is also the thermal bridge at the glass edge, where the glass meets the frame.",
          ),
          L(
            "Vì vậy hai bộ cửa dùng cùng loại kính vẫn có thể có Uw khác nhau nếu khung và cách lắp kính khác nhau.",
            "That is why two doors using the same glass can still have different Uw values if the frame and the way the glass is fitted differ.",
          ),
        ],
      },
      {
        h: L("So sánh các con số cho đúng", "Comparing the figures correctly"),
        p: [
          L(
            "Uw phụ thuộc kích thước cửa và cấu hình kính. Khi so sánh, cần đối chiếu cùng kích thước, cùng cấu hình và cùng phương pháp tính hoặc thử nghiệm.",
            "Uw depends on the door size and the glass configuration. When comparing, use the same size, the same configuration and the same calculation or test method.",
          ),
          L(
            "Nên yêu cầu nhà cung cấp cho xem tài liệu kiểm định hoặc bảng tính có nêu rõ điều kiện, thay vì chỉ nhìn một con số trên catalog.",
            "Ask the supplier for test documents or a calculation sheet that states the conditions, rather than relying on a single number in a catalog.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Chỉ số Uw của từng hệ cửa GERTIO sẽ được công bố cùng tài liệu kiểm định khi có xác nhận chính thức.",
      "The Uw value of each GERTIO door system will be published together with its test documents once officially confirmed.",
    ),
  },
  {
    slug: "anode-hoa-hay-son-tinh-dien",
    chuyenMuc: "Material & Engineering",
    tieuDe: L("Anode hóa hay sơn tĩnh điện: chọn thế nào?", "Anodizing or powder coating: how to choose"),
    tomTat: L(
      "Hai cách hoàn thiện bề mặt nhôm phổ biến, khác nhau về vẻ ngoài và cách ứng xử theo thời gian.",
      "Two common ways to finish aluminum, different in appearance and in how they age.",
    ),
    anh: "/images/bang-mau-vat-lieu-2.jpg",
    ngay: "2026-11-10",
    noiDung: [
      {
        h: L("Anode hóa", "Anodizing"),
        p: [
          L(
            "Anode hóa là quá trình điện hóa tạo một lớp oxit ngay trên bề mặt nhôm. Lớp này là một phần của chính tấm nhôm, giữ được vẻ ánh kim loại đặc trưng.",
            "Anodizing is an electrochemical process that forms an oxide layer right on the aluminum surface. The layer is part of the aluminum itself and keeps its characteristic metallic sheen.",
          ),
          L(
            "Bảng màu thường nhã nhặn và hạn chế hơn, nhưng cho cảm giác kim loại thật. Khi cần sửa chữa cục bộ, việc dặm lại màu đồng đều thường khó hơn.",
            "The color range is usually more subdued and limited, but it gives the feel of real metal. When a local repair is needed, touching up the color evenly is usually harder.",
          ),
        ],
      },
      {
        h: L("Sơn tĩnh điện", "Powder coating"),
        p: [
          L(
            "Sơn tĩnh điện phủ bột sơn lên bề mặt nhôm rồi nung để tạo lớp phủ. Cách này cho phép chọn nhiều màu và nhiều hiệu ứng bề mặt như mờ hoặc sần nhẹ.",
            "Powder coating applies paint powder to the aluminum surface, then bakes it to form a coating. This allows many colors and surface effects, such as matte or light texture.",
          ),
          L(
            "Lớp phủ nằm trên nhôm nên cần lưu ý chất lượng xử lý bề mặt trước khi sơn và điều kiện môi trường nơi lắp đặt.",
            "The coating sits on top of the aluminum, so pay attention to the quality of surface preparation before coating and to the environment where it will be installed.",
          ),
        ],
      },
      {
        h: L("Chọn theo tiêu chí nào?", "What to base the choice on"),
        p: [
          L(
            "Thẩm mỹ: muốn cảm giác kim loại thật hay muốn dải màu rộng. Môi trường: công trình ven biển hoặc nhiều nắng cần được tư vấn kỹ hơn. Bảo hành và bảo trì: nên xem tài liệu của nhà cung cấp.",
            "Aesthetics: real metal feel or a wide color range. Environment: coastal or very sunny projects need closer advice. Warranty and maintenance: check the supplier's documents.",
          ),
          L(
            "Màu thực tế có thể khác tùy màn hình và lô hoàn thiện, nên xem mẫu vật trước khi quyết định.",
            "Actual color can vary with your screen and the finishing batch, so look at a physical sample before deciding.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Anh chị có thể nhận hộp mẫu góc nhôm để chạm thử và so màu với không gian của mình.",
      "You can request an aluminum corner sample box to touch the finish and compare the color with your own space.",
    ),
  },
  {
    slug: "thanh-cau-cach-nhiet-trong-khung-nhom",
    chuyenMuc: "Material & Engineering",
    tieuDe: L("Thanh cầu cách nhiệt trong khung nhôm hoạt động thế nào?", "How does the thermal break in an aluminum frame work?"),
    tomTat: L(
      "Thanh cầu là phần ngăn giữa hai nửa khung nhôm, giúp hạn chế nhiệt truyền qua khung cửa.",
      "The thermal break is the barrier between the two halves of an aluminum frame, limiting heat transfer through the frame.",
    ),
    anh: "/images/mat-cat-khung-cua.jpg",
    ngay: "2026-11-10",
    noiDung: [
      {
        h: L("Vì sao khung nhôm cần ngăn dẫn nhiệt?", "Why does an aluminum frame need a heat barrier?"),
        p: [
          L(
            "Nhôm là kim loại dẫn nhiệt tốt. Nếu khung chỉ là một khối nhôm liền, nhiệt có thể truyền thẳng từ mặt ngoài vào mặt trong, hoặc ngược lại.",
            "Aluminum conducts heat well. If the frame is a single solid piece of aluminum, heat can pass straight from the outside face to the inside, or the other way round.",
          ),
          L(
            "Điều này ảnh hưởng đến cảm giác nhiệt gần khung cửa, và khi chênh lệch nhiệt độ lớn có thể gây đọng hơi nước trên bề mặt khung.",
            "This affects how warm or cool it feels near the frame, and with a large temperature difference it can cause condensation on the frame surface.",
          ),
        ],
      },
      {
        h: L("Thanh cầu nằm ở đâu?", "Where is the thermal break?"),
        p: [
          L(
            "Khung được chia thành hai nửa, một nửa hướng ra ngoài và một nửa hướng vào trong. Giữa hai nửa là các thanh làm từ vật liệu dẫn nhiệt kém hơn nhôm, thường là polyamide, nối hai nửa thành một thanh khung chắc chắn.",
            "The frame is split into two halves, one facing outside and one facing inside. Between them are bars made of a material that conducts heat less than aluminum, usually polyamide, joining the two halves into one solid frame member.",
          ),
          L(
            "Vì vậy trên bản vẽ mặt cắt, khung thường gồm hai khoang nhôm và phần nối ở giữa.",
            "That is why, in a cross-section drawing, the frame typically shows two aluminum chambers with a connecting part in the middle.",
          ),
        ],
      },
      {
        h: L("Nên xem gì khi chọn?", "What to look at when choosing"),
        p: [
          L(
            "Hãy hỏi nhà cung cấp về tài liệu kỹ thuật của hệ nhôm: cấu tạo mặt cắt, vật liệu thanh cầu và kết quả kiểm định nếu có. Khả năng cách nhiệt của cả bộ cửa còn phụ thuộc vào kính, gioăng và cách lắp đặt, không chỉ khung.",
            "Ask the supplier for the technical documents of the aluminum system: the cross-section construction, the thermal break material and test results, if available. The insulation of the whole door also depends on the glass, gaskets and installation, not just the frame.",
          ),
          L(
            "Số liệu cụ thể nên lấy từ phiếu kiểm định của từng hệ cửa.",
            "Specific figures should come from the test report of each door system.",
          ),
        ],
      },
    ],
    ketLuan: L(
      "Anh chị có thể gửi bản vẽ để đội kỹ thuật GERTIO tư vấn chi tiết phù hợp với công trình.",
      "You can send your drawings so the GERTIO technical team can advise on details that suit your project.",
    ),
  },
];

/** Chuyên mục của Tin tức. Ba mục sau chưa có bài thật nên trang hiện trạng thái đang cập nhật. */
export const MUC_TIN_TUC: { id: MucId; ten: string; mota: string; href: string }[] = [
  { id: "kien-thuc", ten: L("Kiến thức", "Knowledge"), mota: L("Bài chuyên môn về kiến trúc, công nghệ cửa, vật liệu và kỹ thuật.", "Expert articles on architecture, door technology, materials and engineering."), href: "/tin-tuc/kien-thuc" },
  { id: "hoat-dong", ten: L("Tin hoạt động", "News"), mota: L("Ra mắt, triển lãm, hợp tác và hoạt động của GERTIO.", "Launches, exhibitions, partnerships and activities from GERTIO."), href: "/tin-tuc/hoat-dong" },
  { id: "cong-trinh", ten: L("Câu chuyện công trình", "Project stories"), mota: L("Công trình và giải pháp triển khai, khi có sự đồng ý của chủ đầu tư.", "Projects and how they were delivered, with the developer's or owner's consent."), href: "/tin-tuc/cong-trinh" },
  { id: "tai-lieu", ten: L("Tài liệu", "Resources"), mota: L("Catalog, hồ sơ kỹ thuật và bảng màu khi đã được kiểm duyệt.", "Catalogs, technical files and color charts once approved."), href: "/tin-tuc/tai-lieu" },
];

/** Tên chủ đề theo ngôn ngữ (dùng chung làm khóa cho MAU_CHU_DE). */
export const CD_KIEN_TRUC = L("Kiến trúc và thiết kế", "Architecture & design");
export const CD_VAT_LIEU = L("Vật liệu và kỹ thuật", "Materials & engineering");
export const CD_CONG_NGHE = L("Công nghệ cửa", "Door technology");

export const TEN_CHU_DE: Record<string, string> = {
  "Window Technology": CD_CONG_NGHE,
  "Material & Engineering": CD_VAT_LIEU,
  "Architecture & Design": CD_KIEN_TRUC,
};

/** Mã màu theo chủ đề: chữ (đủ tương phản trên nền sáng) và thanh nhấn dưới ảnh. */
export const MAU_CHU_DE: Record<string, { chu: string; thanh: string }> = {
  [CD_KIEN_TRUC]: { chu: "#b8122b", thanh: "#e31937" },
  [CD_VAT_LIEU]: { chu: "#2f5d80", thanh: "#4f86b0" },
  [CD_CONG_NGHE]: { chu: "#8a5a12", thanh: "#d19a2e" },
};
export const mauChuDe = (ten: string) => MAU_CHU_DE[ten] ?? { chu: "#b8122b", thanh: "#e31937" };

export const mucCua = (b: BaiViet): MucId => b.muc ?? "kien-thuc";
export const chuDeCua = (b: BaiViet) => TEN_CHU_DE[b.chuyenMuc] ?? b.chuyenMuc;

/** Số phút đọc ước tính (khoảng 200 từ mỗi phút), tối thiểu 1. */
export function phutDoc(b: BaiViet): number {
  const chu = [b.tomTat, b.ketLuan, ...b.noiDung.flatMap((m) => [m.h, ...m.p])].join(" ");
  return Math.max(1, Math.round(chu.split(/\s+/).filter(Boolean).length / 200));
}

const THANG_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** 2026-11-12 -> VI: 12/11/2026 · EN: Nov 12, 2026 */
export const ngayVN = (iso: string) => {
  if (LA_VI) return iso.split("-").reverse().join("/");
  const [y, m, d] = iso.split("-");
  return `${THANG_EN[Number(m) - 1]} ${Number(d)}, ${y}`;
};

/** Dữ liệu gọn cho thành phần client (không chứa nội dung bài). */
export type TheBai = { slug: string; muc: MucId; chuDe: string; tieuDe: string; tomTat: string; anh: string; kieu?: "ky-thuat"; ngay: string; phut: number; diem: string[] };
export const THE_BAI: TheBai[] = BAI_VIET.map((b) => ({ slug: b.slug, muc: mucCua(b), chuDe: chuDeCua(b), tieuDe: b.tieuDe, tomTat: b.tomTat, anh: b.anh, kieu: b.kieu, ngay: ngayVN(b.ngay), phut: phutDoc(b), diem: b.noiDung.slice(0, 3).map((m) => m.h) }));

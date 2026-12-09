/**
 * Giải pháp theo loại công trình (viết lại 11/11/2026 theo phong cách tạp chí, 8 loại công trình).
 * Nội dung chỉ nêu cân nhắc thiết kế chung và quy trình tư vấn; KHÔNG có thông số, giá, tên hãng hay tuyên bố kỹ thuật chưa xác nhận.
 * Ảnh minh họa lấy từ Pexels (giấy phép miễn phí dùng thương mại), xem public/images/NGUON-ANH.md.
 */

import { L } from "@/lib/lang";

export type CauHoi = { h: string; d: string };
export type CanNhac = { t: string; m: string };

export type GiaiPhap = {
  slug: string;
  /** Tên ngắn dùng ở mục lục và chip. */
  ten: string;
  /** Tên đầy đủ (tiêu đề trang). */
  tenDai: string;
  tomTat: string;
  /** Câu dẫn đầu bài (dek). */
  dan: string;
  /** Thân bài: các đoạn văn. */
  baiViet: string[];
  /** Câu trích nổi bật. */
  trich: string;
  anh: string;
  anh2: string;
  pos: string;
  pos2: string;
  /** Chú thích ảnh (kiểu FIG.). */
  chuThich: string;
  khongGian: string[];
  canNhac: CanNhac[];
  heCua: string[]; // slug của KIEU_CUA
  ghiChuHeCua: string;
  faq: CauHoi[];
};

const ANH = "/images/giai-phap/";

export const GIAI_PHAP: GiaiPhap[] = [
  {
    slug: "biet-thu",
    ten: L("Biệt thự", "Villa"),
    tenDai: L("Giải pháp cửa cho biệt thự", "Door solutions for villas"),
    tomTat: L("Mặt kính lớn nhìn ra sân vườn và hồ bơi, đường nét mảnh, vận hành êm.", "Large glass walls open onto the garden and pool, with slim lines and smooth operation."),
    dan: L("Trong một căn biệt thự, cánh cửa là ranh giới mềm nhất giữa phòng khách và khu vườn.", "In a villa, the door is the softest boundary between the living room and the garden."),
    baiViet: [
      L("Biệt thự hiện đại thường được thiết kế quanh một ý tưởng: kéo thiên nhiên vào không gian sống. Mặt kính vì thế rộng hơn, thanh nhôm mảnh hơn và ít gờ chắn tầm nhìn hơn. Cửa không còn chỉ là lớp ngăn mà trở thành một phần của kiến trúc.", "Modern villas are often designed around one idea: bring nature into the living space. The glass gets wider, the aluminum profiles slimmer, and fewer ridges interrupt the view. The door is no longer just a barrier but part of the architecture."),
      L("Khi mặt tiền có nhiều lớp kính, đường nét của từng cánh cần thống nhất từ cửa chính, cửa ra vườn đến ô thoáng. Một bản vẽ chỉ đẹp khi các cánh cửa cùng nói một ngôn ngữ, từ màu hoàn thiện đến tỉ lệ khung.", "When a facade has several layers of glass, the lines of each leaf need to agree, from the main door and garden door to the vents. A drawing works only when every door speaks the same language, from finish color to frame proportion."),
    ],
    trich: L("Cánh cửa đẹp là cánh cửa mà bạn quên mất nó đang ở đó.", "The best door is the one you forget is there."),
    anh: ANH + "biet-thu-1.webp",
    anh2: ANH + "biet-thu-2.webp",
    pos: "50% 55%",
    pos2: "50% 50%",
    chuThich: L("Phòng khách mở ra hồ bơi qua mặt kính lớn", "A living room opening to the pool through a large glass wall"),
    khongGian: [
      L("Phòng khách và sảnh liên thông với sân vườn, hồ bơi.", "Living room and foyer connected to the garden and pool."),
      L("Mặt tiền nhiều lớp kính cần đường nét thống nhất.", "Multi-layer glass facades need consistent lines."),
      L("Cửa chính và cửa ra vườn cần đóng mở chắc chắn.", "The main door and garden door need to open and close with a solid feel."),
      L("Cân nhắc khẩu độ lớn, hướng nắng, gió và tầm nhìn.", "Consider large spans, sun and wind exposure, and views."),
    ],
    canNhac: [
      { t: L("Khẩu độ và tầm nhìn", "Span and view"), m: L("Mặt kính càng rộng, khung càng nên mảnh. Cần chốt sớm vị trí cánh cố định và cánh mở để không làm đứt mạch nhìn.", "The wider the glass, the slimmer the frame should be. Settle the fixed and opening leaves early so the view is not broken.") },
      { t: L("Nắng, gió và mưa", "Sun, wind and rain"), m: L("Hướng của từng mặt nhà quyết định cấu hình kính và cách che nắng. Nên xét cùng kiến trúc sư từ giai đoạn thiết kế.", "The orientation of each side of the house decides the glass configuration and shading. Review it with the architect from the design stage.") },
      { t: L("Đóng mở hằng ngày", "Daily use"), m: L("Cửa ra vườn và cửa hồ bơi được dùng nhiều nhất. Chọn kiểu mở theo thói quen của gia đình, không chỉ theo bản vẽ.", "The garden and pool doors are used the most. Choose the opening type to fit the family's habits, not just the drawing.") },
    ],
    heCua: ["cua-truot-nang", "cua-di-mo-quay", "cua-so"],
    ghiChuHeCua: L("Cửa trượt nâng cho mặt kính lớn; cửa đi mở quay cho lối vào; cửa sổ đồng bộ đường nét với mặt tiền.", "Lift & slide doors for large glass walls; hinged doors for entrances; windows that match the facade lines."),
    faq: [
      { h: L("Mặt kính lớn nên chọn kiểu cửa nào?", "Which door type suits a large glass wall?"), d: L("Với khẩu độ rộng nhìn ra sân vườn hoặc hồ bơi, cửa trượt nâng thường được cân nhắc đầu tiên vì cánh lớn, đường nét mảnh. Kiểu cuối cùng còn tùy bản vẽ, tải trọng và cách sử dụng.", "For a wide span facing the garden or pool, a lift & slide door is usually the first option because of its large leaves and slim lines. The final choice depends on the drawings, loads and how the space is used.") },
      { h: L("Làm sao để cửa chính và cửa sổ trông đồng bộ?", "How do I make the main door and windows look consistent?"), d: L("Thống nhất màu hoàn thiện, tỉ lệ khung và cách chia ô ngay từ bản vẽ. Chọn các hệ cùng một ngôn ngữ thiết kế giúp mặt tiền liền mạch.", "Agree on the finish color, frame proportion and glazing layout from the drawing stage. Choosing systems with one design language keeps the facade seamless.") },
      { h: L("Cần chuẩn bị gì trước khi nhờ GERTIO tư vấn?", "What should I prepare before asking GERTIO for advice?"), d: L("Bản vẽ kiến trúc hoặc mặt đứng, vị trí các ô cửa và mong muốn về cách mở. Chưa có bản vẽ vẫn có thể trao đổi trước về ý tưởng.", "Architectural drawings or elevations, the positions of the openings and how you want them to open. If you have no drawings yet, we can still talk through the ideas first.") },
    ],
  },
  {
    slug: "penthouse",
    ten: "Penthouse",
    tenDai: L("Giải pháp cửa cho penthouse", "Door solutions for penthouses"),
    tomTat: L("Ban công và sân thượng nhìn toàn cảnh, đường nét tối giản để giữ tầm nhìn.", "Panoramic balconies and terraces, with minimal lines to protect the view."),
    dan: L("Ở tầng cao, thứ đáng giá nhất là khoảng trời không bị khung cửa cắt ngang.", "Up high, the most valuable thing is a stretch of sky that no frame cuts across."),
    baiViet: [
      L("Penthouse sống bằng tầm nhìn. Từ sân thượng hay ban công, thành phố và đường chân trời là phần được thiết kế kỹ nhất, và cửa phải biết lùi lại để nhường chỗ cho khung cảnh đó.", "A penthouse lives on its view. From the terrace or balcony, the city and the skyline are the most carefully designed part, and the door must step back to give way to that scene."),
      L("Ở độ cao này, gió và an toàn là câu hỏi đầu tiên chứ không phải câu hỏi cuối. Cánh cửa lớn cần vận hành ổn định, đóng kín chắc chắn và được lắp đặt chuẩn xác theo từng vị trí.", "At this height, wind and safety are the first questions, not the last. Large leaves need stable operation, a firm seal and precise installation at every position."),
    ],
    trich: L("Tầng càng cao, đường nét càng cần tối giản.", "The higher the floor, the more minimal the lines should be."),
    anh: ANH + "penthouse-1.webp",
    anh2: ANH + "penthouse-2.webp",
    pos: "50% 50%",
    pos2: "50% 40%",
    chuThich: L("Sân thượng với lan can kính nhìn ra thành phố", "A terrace with a glass balustrade overlooking the city"),
    khongGian: [
      L("Ban công, sân thượng nhìn toàn cảnh thành phố hoặc biển.", "Balconies and terraces with panoramic views of the city or the sea."),
      L("Mặt kính cao, khẩu độ lớn, cần vận hành ổn định.", "Tall glass and large spans that need stable operation."),
      L("Cân nhắc gió và an toàn ở tầng cao.", "Consider wind and safety at height."),
      L("Đường nét tối giản để giữ trọn tầm nhìn.", "Minimal lines to keep the view intact."),
    ],
    canNhac: [
      { t: L("Tầm nhìn không bị cắt", "An uninterrupted view"), m: L("Hạn chế thanh ngang ở tầm mắt, ưu tiên cánh lớn và khung mảnh để đường chân trời liền một mạch.", "Limit horizontal bars at eye level and favor large leaves and slim frames so the skyline reads as one line.") },
      { t: L("Gió ở tầng cao", "Wind at height"), m: L("Cần xét điều kiện gió thực tế của tòa nhà khi chọn cấu hình kính và hệ cửa. Kiến trúc sư và đội kỹ thuật cùng chốt.", "The building's actual wind conditions must be considered when choosing the glass configuration and door system. The architect and the technical team decide together.") },
      { t: L("Vận hành và an toàn", "Operation and safety"), m: L("Cánh lớn phải đóng mở êm, khóa chắc, và có phương án an toàn cho khu vực sát lan can.", "Large leaves must open and close smoothly, lock firmly, and come with a safety plan for areas next to the balustrade.") },
    ],
    heCua: ["cua-truot-nang", "cua-xep-truot", "cua-so"],
    ghiChuHeCua: L("Cửa trượt nâng và cửa xếp trượt cho khẩu độ rộng; cửa sổ cho các phòng riêng.", "Lift & slide and bi-fold doors for wide spans; windows for private rooms."),
    faq: [
      { h: L("Penthouse cần lưu ý gì về gió?", "What should a penthouse consider about wind?"), d: L("Điều kiện gió thay đổi theo độ cao và vị trí tòa nhà. Nên đưa thông tin này cho đội kỹ thuật ngay từ đầu để đề xuất cấu hình phù hợp.", "Wind conditions change with height and the building's position. Give this information to the technical team from the start so they can propose a suitable configuration.") },
      { h: L("Cửa xếp trượt hay cửa trượt nâng phù hợp hơn?", "Bi-fold or lift & slide: which suits better?"), d: L("Cửa xếp trượt mở được gần hết khẩu độ, hợp với ban công muốn thông hẳn ra ngoài. Cửa trượt nâng cho cánh lớn, đóng kín và giữ tầm nhìn liền mạch. Tùy bản vẽ và cách dùng.", "A bi-fold door opens almost the full span, which suits a balcony that should open fully to the outside. A lift & slide door gives large leaves, a tight seal and an unbroken view. It depends on the drawings and how you use the space.") },
      { h: L("Có làm được cửa cho ô kính rất cao không?", "Can you build doors for very tall glass openings?"), d: L("Tùy khẩu độ và bản vẽ cụ thể. Đội kỹ thuật sẽ xem bản vẽ và trao đổi phương án khả thi trước khi báo hướng triển khai.", "It depends on the span and the specific drawings. The technical team will review the drawings and discuss feasible options before proposing a direction.") },
    ],
  },
  {
    slug: "can-ho-cao-cap",
    ten: L("Căn hộ cao cấp", "Premium apartment"),
    tenDai: L("Giải pháp cửa cho căn hộ cao cấp", "Door solutions for premium apartments"),
    tomTat: L("Cửa kính lớn đón sáng và tầm nhìn, giữ không gian yên tĩnh giữa đô thị.", "Large glass doors bring in light and views while keeping the space quiet in the city."),
    dan: L("Trong căn hộ, mỗi mét vuông đều quý, và ánh sáng là thứ mở rộng không gian mà không tốn diện tích.", "In an apartment every square meter counts, and light is what expands a space without using any floor area."),
    baiViet: [
      L("Căn hộ cao cấp thường có mặt kính lớn quay ra thành phố, sông hoặc biển. Cửa ban công vì vậy vừa là lối ra, vừa là khung tranh của cả phòng khách.", "Premium apartments often have large glass walls facing the city, a river or the sea. The balcony door is both the way out and the picture frame of the whole living room."),
      L("Sống giữa đô thị còn có câu chuyện tiếng ồn và sự riêng tư. Cấu hình kính, độ kín của cửa và cách bố trí cánh mở đều góp phần giữ không gian bên trong yên tĩnh, dễ chịu.", "Living in the city also brings noise and privacy. The glass configuration, the seal of the door and the layout of the opening leaves all help keep the interior quiet and comfortable."),
    ],
    trich: L("Một khung cửa tốt biến căn hộ thành một khung nhìn.", "A good door frame turns an apartment into a view."),
    anh: ANH + "can-ho-cao-cap-1.webp",
    anh2: ANH + "can-ho-cao-cap-2.webp",
    pos: "50% 50%",
    pos2: "50% 55%",
    chuThich: L("Phòng khách đón ánh sáng qua cửa kính lớn", "A living room filled with light through large glass doors"),
    khongGian: [
      L("Cửa ban công và cửa kính phòng khách nhìn ra thành phố.", "Balcony doors and living room glass doors facing the city."),
      L("Cần giữ yên tĩnh và riêng tư giữa khu đô thị đông đúc.", "Quiet and privacy are needed in a busy urban area."),
      L("Mặt tiền tòa nhà có quy định chung về màu và hình thức.", "The building facade has shared rules on color and appearance."),
      L("Cân nhắc không gian hẹp, ưu tiên kiểu mở tiết kiệm diện tích.", "Consider tight spaces and favor space-saving opening types."),
    ],
    canNhac: [
      { t: L("Quy định của tòa nhà", "Building rules"), m: L("Ban quản lý thường có yêu cầu về màu khung, hình thức mặt ngoài và cách lắp đặt. Nên kiểm tra trước khi chốt phương án.", "The management board often has requirements for frame color, exterior appearance and installation. Check them before settling on a solution.") },
      { t: L("Yên tĩnh và riêng tư", "Quiet and privacy"), m: L("Chọn cấu hình kính và độ kín phù hợp với vị trí căn hộ, nhất là mặt hướng ra đường lớn.", "Choose a glass configuration and seal that suit the apartment's position, especially on the side facing a main road.") },
      { t: L("Diện tích sử dụng", "Usable area"), m: L("Cánh trượt giúp không chiếm chỗ khi mở, phù hợp ban công và phòng khách không quá rộng.", "Sliding leaves take no room when open, which suits balconies and living rooms that are not very large.") },
    ],
    heCua: ["cua-truot-nang", "cua-so", "cua-di-mo-quay"],
    ghiChuHeCua: L("Cửa trượt cho ban công và phòng khách; cửa sổ cho phòng ngủ; cửa đi mở quay cho lối vào hoặc phòng riêng.", "Sliding doors for the balcony and living room; windows for bedrooms; hinged doors for the entrance or private rooms."),
    faq: [
      { h: L("Căn hộ có cần xin phép khi thay cửa không?", "Do I need permission to replace doors in an apartment?"), d: L("Nhiều tòa nhà có quy định riêng về mặt ngoài và thi công. Nên hỏi ban quản lý và đưa quy định đó cho đội kỹ thuật để tính vào phương án.", "Many buildings have their own rules on exteriors and construction work. Ask the management board and pass those rules to the technical team so they can be built into the proposal.") },
      { h: L("Cửa trượt hay cửa mở quay cho ban công?", "Sliding or hinged doors for the balcony?"), d: L("Ban công hẹp thường hợp cửa trượt vì không chiếm diện tích khi mở. Ban công rộng có thể cân nhắc thêm các kiểu khác tùy bản vẽ.", "A narrow balcony usually suits a sliding door because it takes no space when open. A wider balcony can consider other types, depending on the drawings.") },
      { h: L("Làm sao giảm tiếng ồn từ bên ngoài?", "How do I reduce outside noise?"), d: L("Độ kín của cửa và cấu hình kính ảnh hưởng nhiều. Đội kỹ thuật sẽ tư vấn theo vị trí căn hộ; số liệu cụ thể sẽ được cung cấp khi có xác nhận.", "The seal of the door and the glass configuration matter a lot. The technical team will advise based on the apartment's position; specific figures will be provided once confirmed.") },
    ],
  },
  {
    slug: "nha-pho-cao-cap",
    ten: L("Nhà phố cao cấp", "Premium townhouse"),
    tenDai: L("Giải pháp cửa cho nhà phố cao cấp", "Door solutions for premium townhouses"),
    tomTat: L("Mặt tiền hẹp cần lấy sáng, thông gió và đồng bộ từ cửa chính đến cửa sổ.", "A narrow frontage needs daylight, ventilation and consistency from the main door to the windows."),
    dan: L("Nhà phố có chiều ngang hẹp, nên mỗi ô cửa phải làm việc nhiều hơn một nhiệm vụ.", "A townhouse is narrow, so every opening has to do more than one job."),
    baiViet: [
      L("Mặt tiền nhà phố là nơi kiến trúc sư phải cân bằng giữa vẻ đẹp, ánh sáng và sự kín đáo. Cửa đi, cửa sổ và cửa ban công cùng xuất hiện trên một mặt đứng hẹp, nên chỉ cần lệch đường nét là thấy ngay.", "The townhouse facade is where the architect balances beauty, light and privacy. Doors, windows and balcony doors all appear on one narrow elevation, so any mismatch in lines shows immediately."),
      L("Bên trong, giếng trời và cầu thang là hai nguồn sáng quan trọng. Cửa kính lấy sáng và thông gió tự nhiên giúp ngôi nhà sâu mà vẫn thoáng, đồng thời vẫn cần tính đến tiếng ồn từ mặt phố.", "Inside, the skylight well and the staircase are two important sources of light. Glass doors that admit light and natural ventilation keep a deep house airy, while street noise still needs to be considered."),
    ],
    trich: L("Nhà hẹp không có nghĩa là tối. Có khi chỉ cần một ô kính đặt đúng chỗ.", "A narrow house does not have to be dark. Sometimes one pane of glass in the right place is enough."),
    anh: ANH + "nha-pho-cao-cap-1.webp",
    anh2: ANH + "nha-pho-cao-cap-2.webp",
    pos: "50% 50%",
    pos2: "50% 40%",
    chuThich: L("Dãy nhà phố với mặt tiền nhiều ô cửa", "A row of townhouses with multi-opening facades"),
    khongGian: [
      L("Mặt tiền hẹp, cần lấy sáng và thông gió tự nhiên.", "A narrow frontage that needs daylight and natural ventilation."),
      L("Cửa đi, cửa sổ và cửa ban công cần đồng bộ đường nét.", "Doors, windows and balcony doors need matching lines."),
      L("Giếng trời và cầu thang cần ánh sáng.", "The skylight well and staircase need light."),
      L("Cân nhắc tiếng ồn từ mặt phố khi chọn cấu hình.", "Consider street noise when choosing the configuration."),
    ],
    canNhac: [
      { t: L("Đồng bộ mặt đứng", "A consistent elevation"), m: L("Cửa chính, cửa sổ và ban công nên cùng màu và cùng tỉ lệ khung để mặt tiền trông liền khối.", "The main door, windows and balcony should share one color and frame proportion so the facade reads as one piece.") },
      { t: L("Sáng và thoáng", "Light and airy"), m: L("Bố trí ô mở và ô cố định để vừa lấy sáng, vừa thông gió chéo cho ngôi nhà sâu.", "Arrange opening and fixed panes to bring in light and cross-ventilate a deep house.") },
      { t: L("Tiếng ồn mặt phố", "Street noise"), m: L("Phòng hướng ra đường cần cấu hình kín hơn. Nên phân biệt khu cần yên tĩnh và khu cần thoáng.", "Rooms facing the street need a tighter configuration. Distinguish areas that need quiet from areas that need air.") },
    ],
    heCua: ["cua-di-mo-quay", "cua-so", "cua-xep-truot"],
    ghiChuHeCua: L("Cửa đi mở quay cho lối vào; cửa sổ cho thông gió; cửa xếp trượt cho khu sinh hoạt liên thông.", "Hinged doors for the entrance; windows for ventilation; bi-fold doors for connected living areas."),
    faq: [
      { h: L("Nhà phố hẹp nên chọn cửa nào để thoáng?", "Which doors keep a narrow townhouse airy?"), d: L("Cửa sổ mở quay hoặc mở hất cho phép thông gió tốt mà ít chiếm chỗ. Với khu sinh hoạt liên thông, cửa xếp trượt cho phép mở rộng khi cần.", "Casement or tilt windows give good ventilation while taking little room. For connected living areas, a bi-fold door lets you open the space up when needed.") },
      { h: L("Làm sao để mặt tiền trông đồng bộ?", "How do I make the facade look consistent?"), d: L("Thống nhất màu, độ dày khung và cách chia ô cho mọi loại cửa trên mặt đứng, ngay từ khi dựng bản vẽ.", "Agree on color, frame thickness and glazing layout for every door type on the elevation, right from the drawing stage.") },
      { h: L("Có thể cải tạo cửa cho nhà đã xây xong không?", "Can doors be retrofitted in a finished house?"), d: L("Được, nếu đo đạc hiện trạng chính xác. Đội kỹ thuật sẽ khảo sát và đề xuất phương án phù hợp với kết cấu hiện có.", "Yes, provided the existing conditions are measured accurately. The technical team will survey the site and propose a solution that fits the existing structure.") },
    ],
  },
  {
    slug: "khach-san-resort",
    ten: L("Khách sạn và resort", "Hotels and resorts"),
    tenDai: L("Giải pháp cửa cho khách sạn và resort", "Door solutions for hotels and resorts"),
    tomTat: L("Sảnh, nhà hàng và khu hồ bơi mở ra thiên nhiên; cần bền và dễ bảo trì.", "Lobbies, restaurants and pool areas that open to nature; they need to be durable and easy to maintain."),
    dan: L("Với khách sạn, cánh cửa đầu tiên khách chạm vào cũng là lời chào đầu tiên của thương hiệu.", "In a hotel, the first door a guest touches is the brand's first greeting."),
    baiViet: [
      L("Khách sạn và resort vận hành mỗi ngày, với dòng người đi lại liên tục. Cửa ở sảnh, nhà hàng và khu hồ bơi phải vừa đẹp để tạo ấn tượng, vừa bền và dễ bảo trì để giữ chất lượng lâu dài.", "Hotels and resorts run every day, with a constant flow of people. Doors in the lobby, restaurant and pool area must be beautiful enough to make an impression, and durable and easy to maintain to hold their quality over time."),
      L("Công trình quy mô lớn còn đặt ra bài toán thống nhất: số lượng nhiều, tiến độ chặt, vật tư phải đồng đều từ lô đầu đến lô cuối. Một đầu mối tư vấn và triển khai giúp giảm rủi ro phối hợp.", "Large projects also raise a consistency problem: high quantities, tight schedules, and materials that must be uniform from the first batch to the last. A single point of contact for advice and delivery reduces coordination risk."),
    ],
    trich: L("Công trình đẹp trong ảnh nghiệm thu chưa đủ, nó phải đẹp sau mỗi mùa cao điểm.", "Looking good in the handover photos is not enough. It has to look good after every peak season."),
    anh: ANH + "khach-san-resort-1.webp",
    anh2: ANH + "khach-san-resort-2.webp",
    pos: "50% 50%",
    pos2: "50% 45%",
    chuThich: L("Khu hồ bơi và sảnh mở ra thiên nhiên", "A pool area and lobby opening to nature"),
    khongGian: [
      L("Sảnh, nhà hàng và khu hồ bơi mở ra thiên nhiên.", "Lobbies, restaurants and pool areas that open to nature."),
      L("Số lượng lớn, cần thống nhất vật tư và tiến độ.", "Large quantities that need consistent materials and schedules."),
      L("Vận hành thường xuyên, cần bền và dễ bảo trì.", "Frequent use, so doors must be durable and easy to maintain."),
      L("Cân nhắc dòng người đi lại và an toàn.", "Consider foot traffic and safety."),
    ],
    canNhac: [
      { t: L("Thống nhất từ lô đầu đến lô cuối", "Consistent from first batch to last"), m: L("Số lượng lớn đòi hỏi vật tư đồng đều và quy trình sản xuất ổn định để các phòng, các tầng đồng nhất.", "Large quantities call for uniform materials and a stable production process so that rooms and floors match.") },
      { t: L("Bền và dễ bảo trì", "Durable and easy to maintain"), m: L("Chọn kiểu cửa và phụ kiện theo tần suất sử dụng thực tế, có phương án bảo trì rõ ràng cho đội vận hành.", "Choose door types and hardware to match real usage frequency, with a clear maintenance plan for the operations team.") },
      { t: L("Dòng người và an toàn", "Foot traffic and safety"), m: L("Khu sảnh và hồ bơi cần xét lối đi, cách mở cánh và an toàn khi đông người.", "Lobby and pool areas need attention to circulation, leaf opening and safety in crowds.") },
    ],
    heCua: ["cua-xep-truot", "cua-truot-nang", "cua-so"],
    ghiChuHeCua: L("Cửa xếp trượt cho khu mở; cửa trượt nâng cho mặt kính lớn; cửa sổ cho phòng nghỉ.", "Bi-fold doors for open areas; lift & slide doors for large glass walls; windows for guest rooms."),
    faq: [
      { h: L("Dự án nhiều hạng mục thì làm việc thế nào?", "How do you work on projects with many packages?"), d: L("GERTIO tiếp nhận toàn bộ bản vẽ, bóc tách theo từng hạng mục và đề xuất cấu hình thống nhất. Một đầu mối phụ trách giúp tiến độ và vật tư đồng bộ.", "GERTIO receives the full set of drawings, takes off quantities for each package and proposes a consistent configuration. One point of contact keeps schedule and materials in sync.") },
      { h: L("Cửa cho khu có độ ẩm cao như hồ bơi cần lưu ý gì?", "What should doors in humid areas like pools consider?"), d: L("Cần chọn hoàn thiện bề mặt và phụ kiện phù hợp môi trường. Đội kỹ thuật sẽ tư vấn khi nắm điều kiện cụ thể của công trình.", "Surface finishes and hardware must suit the environment. The technical team will advise once they know the project's specific conditions.") },
      { h: L("Có hỗ trợ khảo sát tại công trình không?", "Do you offer site surveys?"), d: L("Có thể trao đổi để sắp xếp khảo sát tùy quy mô và vị trí. Liên hệ để được hướng dẫn cụ thể.", "We can arrange a survey depending on scale and location. Contact us for details.") },
    ],
  },
  {
    slug: "van-phong-hang-a",
    ten: L("Văn phòng hạng A", "Grade A offices"),
    tenDai: L("Giải pháp cửa cho văn phòng hạng A", "Door solutions for Grade A offices"),
    tomTat: L("Vách kính và cửa lớn tạo không gian làm việc sáng, thoáng và chuyên nghiệp.", "Glass walls and large doors create a bright, open, professional workspace."),
    dan: L("Một văn phòng tốt nhận ra mình qua ánh sáng: đủ sáng để làm việc, đủ kín để tập trung.", "A good office is known by its light: bright enough to work, enclosed enough to focus."),
    baiViet: [
      L("Văn phòng hạng A cần tạo ấn tượng ngay từ sảnh đón, đồng thời phải thực dụng trong từng phòng họp và khu làm việc. Vách kính và cửa kính lớn giúp ánh sáng tự nhiên đi sâu vào không gian, giữ cảm giác thoáng mà vẫn phân chia được khu chức năng.", "A Grade A office has to make an impression from the reception lobby while staying practical in every meeting room and work area. Glass walls and large glass doors let natural light reach deep into the space, keeping it open while still dividing the functional zones."),
      L("Điều quan trọng là sự đồng bộ. Khi mặt ngoài tòa nhà, sảnh và các phòng bên trong cùng một ngôn ngữ đường nét, thương hiệu doanh nghiệp được thể hiện nhất quán, không cần thêm một chi tiết trang trí nào.", "What matters is consistency. When the building exterior, the lobby and the rooms inside share one language of lines, the company's brand comes through coherently without any added decoration."),
    ],
    trich: L("Ánh sáng tự nhiên là tiện nghi đắt giá nhất của một văn phòng.", "Natural light is an office's most valuable amenity."),
    anh: ANH + "van-phong-hang-a-1.webp",
    anh2: ANH + "van-phong-hang-a-2.webp",
    pos: "50% 50%",
    pos2: "50% 50%",
    chuThich: L("Vách kính phân chia không gian làm việc", "Glass partitions dividing the workspace"),
    khongGian: [
      L("Sảnh đón và phòng họp cần vách kính lớn, sáng và sang.", "Reception lobbies and meeting rooms need large, bright, refined glass walls."),
      L("Phân chia khu chức năng mà vẫn giữ cảm giác thoáng.", "Divide functional zones while keeping the space open."),
      L("Cần giữ yên tĩnh cho phòng họp và khu làm việc tập trung.", "Keep meeting rooms and focus areas quiet."),
      L("Đồng bộ đường nét từ mặt ngoài đến nội thất.", "Matching lines from the exterior to the interior."),
    ],
    canNhac: [
      { t: L("Ánh sáng và chói", "Light and glare"), m: L("Mặt kính lớn đón sáng nhưng cũng cần cách xử lý chói và nhiệt. Nên xét cùng thiết kế che nắng và nội thất.", "Large glass admits light but also needs a way to handle glare and heat. Review it together with shading and interior design.") },
      { t: L("Yên tĩnh cho phòng họp", "Quiet for meeting rooms"), m: L("Vách phân chia nên chọn cấu hình phù hợp nhu cầu riêng tư và cách âm của từng phòng.", "Choose a partition configuration that fits each room's privacy and acoustic needs.") },
      { t: L("Hình ảnh thương hiệu", "Brand image"), m: L("Cửa sảnh là điểm chạm đầu tiên với đối tác. Đường nét gọn và vận hành êm tạo cảm giác chuyên nghiệp.", "The lobby door is the first touchpoint with partners. Clean lines and smooth operation feel professional.") },
    ],
    heCua: ["cua-di-mo-quay", "cua-so", "cua-truot-nang"],
    ghiChuHeCua: L("Cửa đi mở quay cho sảnh và phòng họp; cửa sổ cho mặt ngoài; cửa trượt cho khu liên thông.", "Hinged doors for the lobby and meeting rooms; windows for the exterior; sliding doors for connected areas."),
    faq: [
      { h: L("Cửa cho phòng họp cần lưu ý gì?", "What should doors for meeting rooms consider?"), d: L("Quan trọng là độ kín và cách âm tương đối cho cuộc họp riêng tư. Đội kỹ thuật sẽ đề xuất cấu hình theo yêu cầu của từng phòng.", "A tight seal and reasonable sound insulation matter for private meetings. The technical team will propose a configuration for each room's requirements.") },
      { h: L("Có thể đồng bộ cửa ngoài và vách trong không?", "Can exterior doors and interior partitions match?"), d: L("Có. Thống nhất màu hoàn thiện và tỉ lệ khung giúp mặt ngoài và nội thất đọc như một tổng thể.", "Yes. Matching the finish color and frame proportion makes the exterior and interior read as one whole.") },
      { h: L("Dự án văn phòng có tiến độ gấp thì sao?", "What if an office project has a tight schedule?"), d: L("Cần trao đổi sớm về mốc bàn giao để sắp xếp bóc tách, gia công và lắp đặt hợp lý. Liên hệ để được tư vấn kế hoạch cụ thể.", "Talk to us early about the handover date so quantity take-off, fabrication and installation can be planned sensibly. Contact us for a specific plan.") },
    ],
  },
  {
    slug: "nha-hang-quan-ca-phe",
    ten: L("Nhà hàng và quán cà phê", "Restaurants and cafes"),
    tenDai: L("Giải pháp cửa cho nhà hàng và quán cà phê", "Door solutions for restaurants and cafes"),
    tomTat: L("Mặt kính lớn mời khách từ ngoài phố, mở ra khi cần để không gian liền mạch.", "Large glass fronts invite guests in from the street and open up when needed so the space flows."),
    dan: L("Một quán ăn đẹp bắt đầu từ ô kính mặt tiền, nơi người qua đường quyết định có bước vào hay không.", "A great restaurant starts with the glass at the front, where passersby decide whether to step in."),
    baiViet: [
      L("Với nhà hàng và quán cà phê, mặt kính là phương tiện giới thiệu rẻ nhất mà hiệu quả nhất. Ánh đèn, bàn ghế và người ngồi bên trong trở thành bức tranh sống động nhìn từ ngoài phố.", "For restaurants and cafes, glass is the cheapest and most effective way to introduce yourself. The lights, the furniture and the people inside become a living picture seen from the street."),
      L("Cửa mở ra còn giúp không gian linh hoạt theo thời tiết và giờ cao điểm, biến mặt tiền thành khu ngồi ngoài trời khi cần. Cánh cửa phải vận hành thuận tay, vì nhân viên và khách ra vào cả ngày.", "Doors that open also make the space flexible with the weather and peak hours, turning the frontage into outdoor seating when needed. The door must work comfortably by hand, because staff and guests pass through all day."),
    ],
    trich: L("Mặt kính là bảng hiệu đẹp nhất của một quán.", "Glass is a restaurant's best sign."),
    anh: ANH + "nha-hang-quan-ca-phe-1.webp",
    anh2: ANH + "nha-hang-quan-ca-phe-2.webp",
    pos: "50% 55%",
    pos2: "50% 40%",
    chuThich: L("Quán ăn mở mặt kính nhìn ra phố", "A restaurant with glass opening onto the street"),
    khongGian: [
      L("Mặt tiền kính lớn thu hút khách từ ngoài phố.", "A large glass frontage draws guests in from the street."),
      L("Cần mở rộng khu ngồi khi thời tiết đẹp hoặc giờ cao điểm.", "Seating needs to expand in good weather or at peak hours."),
      L("Cửa vận hành liên tục, cần êm và bền.", "Doors run continuously and need to be smooth and durable."),
      L("Cân nhắc ánh sáng, nhiệt và độ riêng tư theo từng khung giờ.", "Consider light, heat and privacy at different times of day."),
    ],
    canNhac: [
      { t: L("Mặt tiền như một bảng hiệu", "A frontage that works as a sign"), m: L("Đường nét khung mảnh giúp kính nổi bật; màu khung nên hòa với nhận diện thương hiệu của quán.", "Slim frame lines let the glass stand out; the frame color should blend with the venue's brand identity.") },
      { t: L("Mở khi cần", "Open when needed"), m: L("Cửa xếp trượt hoặc cửa trượt cho phép nối khu trong và ngoài nhà, linh hoạt theo thời tiết.", "Bi-fold or sliding doors connect indoors and outdoors, flexible with the weather.") },
      { t: L("Vận hành cả ngày", "All-day operation"), m: L("Cửa ra vào được dùng liên tục, nên ưu tiên phụ kiện bền và dễ bảo trì.", "Entry doors are used constantly, so favor durable, easy-to-maintain hardware.") },
    ],
    heCua: ["cua-xep-truot", "cua-di-mo-quay", "cua-truot-nang"],
    ghiChuHeCua: L("Cửa xếp trượt để mở rộng mặt tiền; cửa đi mở quay cho lối vào; cửa trượt nâng cho mặt kính lớn.", "Bi-fold doors to open up the frontage; hinged doors for the entrance; lift & slide doors for large glass walls."),
    faq: [
      { h: L("Làm sao để quán thoáng mà vẫn kín khi máy lạnh chạy?", "How can the venue feel open yet stay sealed when the air conditioning runs?"), d: L("Chọn cửa có độ kín tốt khi đóng và cho phép mở rộng khi cần. Đội kỹ thuật sẽ tư vấn theo cách quán vận hành.", "Choose doors that seal well when closed and open wide when needed. The technical team will advise based on how the venue operates.") },
      { h: L("Mặt tiền kính lớn có phù hợp quán nhỏ không?", "Does a large glass frontage suit a small venue?"), d: L("Có, miễn là tỉ lệ cửa và vị trí cánh mở được tính trong bản vẽ. Quán nhỏ càng cần mặt kính để tạo cảm giác rộng.", "Yes, as long as the door proportions and the position of the opening leaves are planned in the drawings. A small venue needs glass even more to feel spacious.") },
      { h: L("Có thể làm màu khung theo nhận diện thương hiệu không?", "Can the frame color follow our brand identity?"), d: L("Có thể trao đổi về màu hoàn thiện phù hợp. Liên hệ để xem mẫu và phương án.", "We can discuss a suitable finish color. Contact us to see samples and options.") },
    ],
  },
  {
    slug: "cong-trinh-dac-thu",
    ten: L("Công trình đặc thù", "Special-purpose projects"),
    tenDai: L("Giải pháp cửa cho công trình kiến trúc đặc thù", "Door solutions for special-purpose architecture"),
    tomTat: L("Hình khối, góc cắt hoặc kích thước ngoài tiêu chuẩn, cần chi tiết riêng theo bản vẽ.", "Unusual forms, angled cuts or non-standard sizes that need custom details drawn to the plan."),
    dan: L("Khi hình khối đã khác thường, cánh cửa cũng phải được vẽ riêng cho nó.", "When the form is unusual, the door has to be drawn for it too."),
    baiViet: [
      L("Có những công trình không đi theo lối mòn: mặt kính cong, góc cắt xiên, kích thước vượt khuôn mẫu. Ở đó, hệ cửa tiêu chuẩn chỉ là điểm khởi đầu và phần còn lại được hoàn thiện bằng chi tiết riêng theo ý đồ của kiến trúc sư.", "Some projects do not follow the beaten path: curved glass, angled cuts, sizes beyond the standard. There, a standard door system is only the starting point, and the rest is completed with custom details that follow the architect's intent."),
      L("Loại công trình này đòi hỏi phối hợp chặt chẽ giữa kiến trúc sư, nhà thầu và đội kỹ thuật ngay từ sớm. Phương án thi công, lắp đặt và dung sai càng được làm rõ sớm thì rủi ro phát sinh càng ít.", "This type of project calls for close coordination between the architect, the contractor and the technical team from an early stage. The earlier the construction method, installation and tolerances are clarified, the fewer risks arise."),
    ],
    trich: L("Công trình đặc thù cần một người đối thoại, không chỉ một nhà cung cấp.", "A special-purpose project needs someone to talk to, not just a supplier."),
    anh: ANH + "cong-trinh-dac-thu-1.webp",
    anh2: ANH + "cong-trinh-dac-thu-2.webp",
    pos: "50% 45%",
    pos2: "50% 50%",
    chuThich: L("Mặt đứng kính cong của một công trình đặc thù", "A curved glass elevation on a special-purpose project"),
    khongGian: [
      L("Hình khối, góc cắt hoặc kích thước ngoài tiêu chuẩn.", "Unusual forms, angled cuts or non-standard sizes."),
      L("Cần chi tiết riêng theo bản vẽ của kiến trúc sư.", "Custom details that follow the architect's drawings."),
      L("Phối hợp chặt chẽ giữa kiến trúc sư, nhà thầu và đội kỹ thuật.", "Close coordination between the architect, contractor and technical team."),
      L("Cân nhắc phương án thi công và lắp đặt từ sớm.", "Consider construction and installation methods early."),
    ],
    canNhac: [
      { t: L("Bản vẽ làm điểm xuất phát", "Drawings as the starting point"), m: L("Mọi đề xuất đi từ bản vẽ của kiến trúc sư. Càng có chi tiết, đội kỹ thuật càng đề xuất sát ý đồ.", "Every proposal starts from the architect's drawings. The more detail there is, the closer the technical team can stay to the design intent.") },
      { t: L("Dung sai và lắp đặt", "Tolerances and installation"), m: L("Hình khối phức tạp cần làm rõ dung sai và trình tự lắp đặt từ đầu để tránh sửa đổi tại công trình.", "Complex forms need tolerances and installation sequence clarified from the start to avoid changes on site.") },
      { t: L("Phối hợp nhiều bên", "Coordinating several parties"), m: L("Kiến trúc sư, nhà thầu và đội kỹ thuật nên có đầu mối trao đổi chung, cập nhật theo từng mốc.", "The architect, contractor and technical team should share one point of contact, updated at each milestone.") },
    ],
    heCua: ["cua-truot-nang", "cua-di-mo-quay", "cua-xep-truot", "cua-so"],
    ghiChuHeCua: L("Lựa chọn tùy bản vẽ; đội kỹ thuật đề xuất kiểu cửa và chi tiết phù hợp từng hạng mục.", "The choice depends on the drawings; the technical team proposes door types and details for each package."),
    faq: [
      { h: L("Công trình có hình khối đặc biệt có làm được không?", "Can you handle projects with special forms?"), d: L("Tùy bản vẽ cụ thể. Đội kỹ thuật sẽ xem xét và trao đổi phương án khả thi trước khi đề xuất hướng triển khai.", "It depends on the specific drawings. The technical team will review them and discuss feasible options before proposing a direction.") },
      { h: L("Nên liên hệ ở giai đoạn nào của dự án?", "At what stage of the project should I get in touch?"), d: L("Càng sớm càng tốt, lý tưởng là giai đoạn thiết kế cơ sở hoặc kỹ thuật. Khi đó có thể tối ưu chi tiết thay vì xử lý lại sau.", "The earlier the better, ideally at the schematic or technical design stage. Details can then be optimized instead of reworked later.") },
      { h: L("Kiến trúc sư có làm việc trực tiếp với đội kỹ thuật không?", "Can the architect work directly with the technical team?"), d: L("Có. GERTIO sắp xếp để kiến trúc sư trao đổi trực tiếp với đội kỹ thuật về chi tiết và phương án triển khai.", "Yes. GERTIO arranges for the architect to talk directly with the technical team about details and delivery options.") },
    ],
  },
];

export type BuocQuyTrinh = { t: string; m: string };

/** Quy trình triển khai (5 bước), dùng chung cho trang tổng và trang chi tiết. */
export const QUY_TRINH_5_BUOC: BuocQuyTrinh[] = [
  { t: L("Tiếp nhận", "Intake"), m: L("Nhận bản vẽ, mặt đứng và yêu cầu kiến trúc. Chưa có bản vẽ vẫn có thể bắt đầu bằng trao đổi ý tưởng.", "We receive drawings, elevations and architectural requirements. Without drawings, we can still start by talking through ideas.") },
  { t: L("Đề xuất", "Proposal"), m: L("Gợi ý kiểu cửa, hệ nhôm, kính và phụ kiện phù hợp từng vị trí trong công trình.", "We suggest door types, aluminum systems, glass and hardware suited to each position in the project.") },
  { t: L("Bóc tách", "Quantity take-off"), m: L("Tư vấn chi tiết theo bản vẽ, thống nhất cấu hình và các điểm cần làm rõ cùng kiến trúc sư.", "Detailed advice from the drawings, agreeing the configuration and the points to clarify with the architect.") },
  { t: L("Gia công", "Fabrication"), m: L("Sản xuất theo bản vẽ đã chốt, kiểm soát vật tư để các hạng mục đồng đều.", "Production to the approved drawings, with material control so every package matches.") },
  { t: L("Lắp đặt và nghiệm thu", "Installation and handover"), m: L("Lắp đặt tại công trình, kiểm tra vận hành và nghiệm thu cùng chủ đầu tư.", "Installation on site, operation checks and handover together with the developer.") },
];

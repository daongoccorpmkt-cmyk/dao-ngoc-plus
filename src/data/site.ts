export const site = {
  name: "Đảo Ngọc Plus",
  mark: "TL",
  tagline: "DESIGN & BUILDING",
  description:
    "Đảo Ngọc Plus thiết kế kiến trúc, nội thất và thi công trọn gói tại Đà Nẵng, với giải pháp phù hợp cho từng công trình.",
  phone: "0901 956 222",
  phoneHref: "0901956222",
  email: "daongocplus@gmail.com",
  address: "422 Đường 2/9, Đà Nẵng",
  footerBlurb: "Kiến tạo không gian sống có chiều sâu và bền vững.",
  copyright: "© 2026 Đảo Ngọc Plus",
  footerNote: "Thiết kế với sự quan tâm đến từng chi tiết.",
  socials: [
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/daongocplus",
    },
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/daongocplus/",
    },
    {
      id: "tiktok",
      label: "TikTok",
      href: "https://www.tiktok.com/@daongocplus",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "https://www.youtube.com/@daongoc",
    },
  ] as const,
};

export const nav = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/du-an", label: "Dự án" },
  { href: "/quy-trinh", label: "Quy trình" },
  { href: "/goc-dao-ngoc", label: "Góc Đảo Ngọc" },
  {
    href: "https://drive.google.com/file/d/19raObDlAOcu6vLYv-HL5SWf4t6vU-WBD/view?usp=sharing",
    label: "Hồ sơ năng lực",
    external: true,
  },
  { href: "/lien-he", label: "Liên hệ" },
];

export const stats = [
  { value: "10+", label: "Năm kinh nghiệm" },
  { value: "80+", label: "Công trình hoàn thiện" },
  { value: "96%", label: "Khách hàng hài lòng" },
];

export const services = [
  {
    slug: "thiet-ke-kien-truc",
    number: "01",
    title: "Thiết kế kiến trúc",
    summary:
      "Tổ chức không gian, hình khối và vật liệu theo khí hậu, thói quen sống và ngân sách thực tế.",
    image: "/images/services/architecture.png",
    points: [
      "Khảo sát đất, khí hậu và nhu cầu sử dụng",
      "Phương án kiến trúc kèm định hướng chi phí",
      "Hồ sơ kỹ thuật đầy đủ để triển khai thi công",
    ],
  },
  {
    slug: "thiet-ke-noi-that",
    number: "02",
    title: "Thiết kế nội thất",
    summary:
      "Phát triển trải nghiệm đồng nhất từ kiến trúc đến từng chi tiết nội thất, ánh sáng và đồ rời.",
    image: "/images/services/interior.png",
    points: [
      "Đồng bộ ngôn ngữ vật liệu với kiến trúc",
      "Thiết kế ánh sáng, công năng và chi tiết hoàn thiện",
      "Bản vẽ sản xuất và lựa chọn đồ rời phù hợp",
    ],
  },
  {
    slug: "thi-cong-tron-goi",
    number: "03",
    title: "Thi công trọn gói",
    summary:
      "Quản lý tiến độ, chất lượng và chi phí xuyên suốt với một đầu mối chịu trách nhiệm.",
    image: "/images/services/construction.png",
    points: [
      "Một đầu mối điều phối từ hiện trường đến bàn giao",
      "Kiểm soát tiến độ, vật tư và nghiệm thu từng giai đoạn",
      "Báo cáo rõ ràng, xử lý phát sinh trước khi thực hiện",
    ],
  },
  {
    slug: "cai-tao-cong-trinh",
    number: "04",
    title: "Cải tạo công trình",
    summary:
      "Đánh giá hiện trạng, giữ lại giá trị tốt và tái cấu trúc không gian cho nhu cầu sử dụng mới.",
    image: "/images/services/renovation.png",
    points: [
      "Khảo sát kết cấu và đánh giá hiện trạng",
      "Giữ giá trị tốt, tối ưu lại công năng sử dụng",
      "Thi công cải tạo có kiểm soát chi phí và tiến độ",
    ],
  },
];

export const reasons = [
  {
    number: "01",
    category: "Tư duy thiết kế",
    title: "Công năng trước hình thức",
    body: "Mỗi không gian bắt đầu từ thói quen sống, nhu cầu thực tế và bài toán ngân sách của gia chủ.",
  },
  {
    number: "02",
    category: "Giá trị tài sản",
    title: "Tối ưu hôm nay, bền vững ngày mai",
    body: "Định hướng vật liệu, thiết kế và khai thác để công trình vừa đẹp vừa có giá trị lâu dài.",
  },
  {
    number: "03",
    category: "Sự tỉ mỉ trong dự án",
    title: "Chỉn chu trong từng chi tiết",
    body: "Mỗi nút giao vật liệu, đường điện nước và hạng mục hoàn thiện đều được kiểm soát bằng tiêu chuẩn rõ ràng.",
  },
  {
    number: "04",
    category: "Trách nhiệm trọn đời",
    title: "Đồng hành sau ngày bàn giao",
    body: "Chúng tôi lưu trữ hồ sơ, bảo hành và tiếp tục hỗ trợ khi công trình bước vào quá trình vận hành.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Lắng nghe",
    body: "Gặp gỡ, khảo sát hiện trạng và làm rõ nhu cầu, ngân sách, kỳ vọng.",
    image: "/images/hero/project-courtyard.png",
  },
  {
    number: "02",
    title: "Định hình",
    body: "Đề xuất ý tưởng, mặt bằng, ngôn ngữ vật liệu và kế hoạch triển khai.",
    image: "/images/services/architecture.png",
  },
  {
    number: "03",
    title: "Phát triển",
    body: "Hoàn thiện hồ sơ kỹ thuật, dự toán và tiến độ trước khi thi công.",
    image: "/images/services/construction.png",
  },
  {
    number: "04",
    title: "Hiện thực hóa",
    body: "Thi công, giám sát chất lượng, nghiệm thu và đồng hành sau bàn giao.",
    image: "/images/hero/hero-residence.png",
  },
];

export const processAssurances = [
  "Báo cáo tiến độ định kỳ",
  "Dự toán minh bạch theo hạng mục",
  "Nghiệm thu theo tiêu chuẩn thống nhất",
  "Bảo hành và hỗ trợ sau bàn giao",
];

export const values = [
  {
    number: "01",
    title: "Chân thật",
    body: "Chân thật trong vật liệu, giải pháp và mọi trao đổi với khách hàng.",
  },
  {
    number: "02",
    title: "Vừa vặn",
    body: "Thiết kế đúng nhu cầu, bối cảnh và nguồn lực thay vì chạy theo xu hướng.",
  },
  {
    number: "03",
    title: "Bền vững",
    body: "Cân nhắc khí hậu, năng lượng, tuổi thọ và khả năng thích nghi theo thời gian.",
  },
];

export const brandStory = {
  eyebrow: "Câu chuyện thương hiệu",
  title: "Đảo Ngọc Plus được tạo nên từ niềm tin vào không gian sống tốt.",
  paragraphs: [
    "Đảo Ngọc Plus bắt đầu từ một nhóm kiến trúc sư, kỹ sư và người làm nghề tại Đà Nẵng — những người cùng tin rằng một công trình đẹp phải đồng thời dùng tốt, minh bạch về chi phí và bền vững theo thời gian.",
    "Chúng tôi chọn cách làm nghề chỉn chu: lắng nghe kỹ trước khi thiết kế, kiểm soát kỹ trước khi thi công, và đồng hành sau ngày bàn giao. Mỗi dự án là một lời giải riêng cho con người, mảnh đất và ngân sách thực tế của gia chủ.",
    "Tên gọi Đảo Ngọc Plus mang ý nghĩa về một không gian được trau chuốt như viên ngọc — có chiều sâu, có giá trị, và có khả năng nâng tầm trải nghiệm sống cũng như giá trị tài sản.",
  ],
};

export const missionVision = [
  {
    label: "Sứ mệnh",
    title: "Kiến tạo không gian sống có chiều sâu và bền vững.",
    body: "Đem đến giải pháp kiến trúc – nội thất – thi công đồng bộ, giúp gia chủ an tâm từ ý tưởng đến hiện thực, với tiêu chuẩn rõ ràng ở mọi giai đoạn.",
  },
  {
    label: "Tầm nhìn",
    title: "Trở thành đối tác kiến tạo không gian đáng tin cậy tại Đà Nẵng.",
    body: "Xây dựng một hệ sinh thái nghề nghiệp nơi thẩm mỹ, công năng và giá trị tài sản được cân bằng — để mỗi công trình đều đẹp để sống và thông minh để đầu tư.",
  },
];

export const testimonials = [
  {
    quote:
      "Từ khảo sát đến bàn giao, đội ngũ luôn giải thích rõ từng hạng mục. Chúng tôi cảm thấy được lắng nghe và kiểm soát được ngân sách thực tế.",
    name: "Anh Minh",
    role: "Gia chủ Villa Yên Khê",
  },
  {
    quote:
      "Không gian căn hộ được tối ưu theo thói quen sống của gia đình. Hoàn thiện chỉn chu, ánh sáng và vật liệu hài hòa hơn kỳ vọng ban đầu.",
    name: "Chị Hương",
    role: "Gia chủ Tô Hiệu Apartment",
  },
  {
    quote:
      "Điểm chúng tôi đánh giá cao là một đầu mối chịu trách nhiệm xuyên suốt. Tiến độ báo cáo đều, phát sinh được trao đổi trước khi thực hiện.",
    name: "Anh Tuấn",
    role: "Gia chủ Villa Sơn Thủy Đông",
  },
];

export type Project = {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  cover: string;
  gallery: string[];
  /** Alt mô tả từng ảnh gallery (cùng thứ tự với gallery) */
  imageAlts?: string[];
  excerpt: string;
  body: string[];
  seoTitle?: string;
  seoDescription?: string;
};

export const projects: Project[] = [
  {
    slug: "biet-thu-marina",
    title: "Biệt thự Marina",
    category: "Villa, biệt thự",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/biet-thu-marina-cover.jpg",
    gallery: [
      "/images/projects/biet-thu-marina-cover.jpg",
      "/images/projects/biet-thu-marina-phong-ngu-go.jpg",
      "/images/projects/biet-thu-marina-san-vuon.jpg",
      "/images/projects/biet-thu-marina-phong-lam-viec.jpg",
      "/images/projects/biet-thu-marina-phong-ngu-master.jpg",
      "/images/projects/biet-thu-marina-phong-ngu-ban-cong.jpg",
      "/images/projects/biet-thu-marina-phong-ngu-tranh.jpg",
      "/images/projects/biet-thu-marina-phong-tam.jpg",
    ],
    imageAlts: [
      "Nội thất biệt thự Marina Đà Nẵng — phòng ngủ master có lò sưởi và ghế thư giãn, thiết kế Đảo Ngọc Plus",
      "Phòng ngủ biệt thự Marina với vách gỗ sáng, bàn trang điểm đá và khu làm việc liền kề",
      "Sân vườn biệt thự Marina — sàn gỗ, ghế mây và tiểu cảnh cây xanh nhìn vào phòng khách",
      "Phòng làm việc biệt thự Marina với kệ trưng bày, bàn gỗ và ghế công thái học",
      "Phòng ngủ master biệt thự Marina tông kem, đầu giường bọc nỉ và đèn bàn thủy tinh",
      "Phòng ngủ biệt thự Marina mở ra ban công kính, tường gỗ và đèn thả đồng",
      "Phòng ngủ biệt thự Marina với tranh mosaic, lò sưởi kính và ghế mây cạnh cửa sổ",
      "Phòng tắm biệt thự Marina đá xám, bồn tắm độc lập và vách kính sen đứng",
    ],
    seoTitle: "Biệt thự Marina Đà Nẵng — Thiết kế nội thất villa",
    seoDescription:
      "Biệt thự Marina tại Đà Nẵng do Đảo Ngọc Plus thiết kế nội thất: phòng ngủ master, sân vườn, phòng làm việc và phòng tắm đá. Xem hình ảnh và giải pháp không gian.",
    excerpt:
      "Biệt thự Marina là công trình villa tại Đà Nẵng, nơi nội thất hiện đại gặp vật liệu ấm — gỗ, đá và ánh sáng gián tiếp — để tạo không gian nghỉ ngơi riêng tư, sang và dễ sống.",
    body: [
      "Biệt thự Marina được Đảo Ngọc Plus thiết kế nội thất theo hướng villa hiện đại: đường nét gọn, vật liệu thật và từng phòng có công năng rõ. Từ phòng ngủ master đến sân vườn, không gian ưu tiên sự yên tĩnh, ánh sáng dịu và cảm giác ở lâu dài tại Đà Nẵng.",
      "1. Phòng ngủ master là trung tâm nghỉ ngơi — Các phòng ngủ dùng đầu giường bọc nỉ, chăn ga tông kem – nâu và đèn bàn thủy tinh. Vách gỗ sáng kết hợp đá tối tạo chiều sâu mà vẫn giữ sự ấm. Một số phòng bố trí lò sưởi âm tường và ghế thư giãn, biến góc ngủ thành nơi đọc sách và nghỉ ngơi buổi tối.",
      "Phòng mở ra ban công kính đón ánh sáng tự nhiên, rèm voan và rèm dày giúp điều tiết nắng miền Trung. Tủ và bàn trang điểm được bố trí gọn để lối đi thông thoáng.",
      "2. Sân vườn nối nội thất với thiên nhiên — Sân lát gỗ, ghế mây và tiểu cảnh đá – cây xanh tạo khoảng nghỉ ngoài trời. Cửa kính lớn nhìn thẳng vào phòng khách, giúp villa thoáng và gắn với vườn trong sinh hoạt hằng ngày.",
      "3. Phòng làm việc riêng, đủ sáng và tập trung — Phòng làm việc tách khỏi khu ngủ, với kệ trưng bày có đèn, bàn gỗ và ghế công thái học. Mảng tường gỗ và tượng trang trí giữ không khí trang trọng nhưng không nặng nề — phù hợp làm việc tại nhà trong biệt thự.",
      "4. Phòng tắm đá, sạch và dễ bảo trì — Phòng tắm dùng đá xám vân lớn, bồn tắm độc lập và khu sen đứng sau vách kính. Ánh sáng âm trần và cửa sổ có rèm giữ sự riêng tư, đồng thời đủ sáng cho sinh hoạt.",
      "Với Biệt thự Marina, Đảo Ngọc Plus hướng đến thiết kế nội thất biệt thự vừa thẩm mỹ vừa dùng được mỗi ngày: phòng ngủ ấm, sân vườn thoáng, góc làm việc yên và phòng tắm hoàn thiện chỉn chu.",
      "ĐẢO NGỌC PLUS – Từ ý tưởng thiết kế đến công trình hoàn thiện, kiến tạo những không gian sống mang dấu ấn riêng.",
    ],
  },
  {
    slug: "le-hoang-apartment",
    title: "Lê Hoàng Apartment",
    category: "Căn hộ, thiết kế nội thất",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/le-hoang-apartment-cover.jpg",
    gallery: [
      "/images/projects/le-hoang-apartment-cover.jpg",
      "/images/projects/le-hoang-apartment-mat-bang-3d.jpg",
      "/images/projects/le-hoang-apartment-studio-tong-quan.jpg",
      "/images/projects/le-hoang-apartment-phong-khach.jpg",
      "/images/projects/le-hoang-apartment-bep-can-a3.jpg",
      "/images/projects/le-hoang-apartment-khach-bep.jpg",
      "/images/projects/le-hoang-apartment-bep-can-a1.jpg",
      "/images/projects/le-hoang-apartment-phong-ngu-a2.jpg",
      "/images/projects/le-hoang-apartment-phong-ngu-go.jpg",
      "/images/projects/le-hoang-apartment-phong-tam.jpg",
      "/images/projects/le-hoang-apartment-rooftop-pool.jpg",
    ],
    imageAlts: [
      "Mặt tiền Lê Hoàng Apartment Đà Nẵng — kiến trúc boutique neoclassical của Đảo Ngọc Plus",
      "Mặt bằng 3D tầng căn hộ Lê Hoàng Apartment Đà Nẵng với bố cục studio hiện đại",
      "Nội thất studio Lê Hoàng Apartment — giường, bếp và sofa tông gỗ sáng xanh navy",
      "Phòng khách – bàn ăn tối giản tại Lê Hoàng Apartment Đà Nẵng với sofa kem và ghế xanh",
      "Bếp và bàn ăn căn hộ A3 Lê Hoàng Apartment — tủ gỗ sáng, tủ lạnh inox, ghế navy",
      "Không gian khách – bếp studio Lê Hoàng Apartment với vách lam gỗ và TV treo tường",
      "Bếp compact căn hộ A1 Lê Hoàng Apartment Đà Nẵng — tủ gỗ, vòi đen, kệ mở",
      "Phòng ngủ căn hộ A2 Lê Hoàng Apartment — tủ mây tre, giường xám và ánh sáng tự nhiên",
      "Phòng ngủ nền gỗ Lê Hoàng Apartment với giường platform và vách lam gắn TV",
      "Phòng tắm terrazzo be Lê Hoàng Apartment — sen mưa đen và bàn đá nổi gỗ",
      "Sân thượng hồ bơi Lê Hoàng Apartment Đà Nẵng — deck gỗ và không gian thư giãn",
    ],
    excerpt:
      "Lê Hoàng Apartment là công trình căn hộ boutique tại Đà Nẵng — mặt tiền neoclassical thanh lịch kết hợp nội thất studio tối giản, tối ưu từng mét vuông và trải nghiệm sống tiện nghi.",
    body: [
      "Lê Hoàng Apartment được Đảo Ngọc Plus thiết kế – triển khai với định hướng căn hộ boutique: diện mạo kiến trúc chỉn chu từ mặt phố, bên trong là hệ không gian studio linh hoạt, dễ vận hành và phù hợp nhu cầu sống hoặc khai thác cho thuê tại Đà Nẵng.",
      "1. Kiến trúc mặt tiền ấn tượng — Công trình nổi bật với lớp mặt tiền be ấm, hệ cửa kính khung đen và các chi tiết cong – sunburst mang hơi hướng neoclassical hiện đại. Ban công Juliet trồng xanh mềm hóa khối nhà, tạo cảm giác boutique giữa đô thị.",
      "Tầng trệt dùng đá ốp chân tường và cửa vòm làm điểm nhấn lối vào. Phần mái có sân thượng mở, kết nối tầm nhìn và tiện ích ngoài trời cho cư dân.",
      "2. Bố cục căn studio tối ưu công năng — Mỗi căn được tổ chức theo mô hình open-plan: ngủ, khách, bếp và bàn ăn liền mạch trên nền gỗ sáng. Gam trắng – gỗ – navy giúp không gian gọn, sáng và dễ phối nội thất.",
      "Hệ tủ âm tường, bàn đa năng và vách lam gỗ phân vùng nhẹ — giữ sự riêng tư cho khu ngủ mà không làm hẹp tầm nhìn. Các căn A1, A2, A3 được chăm chi tiết bếp, phòng ngủ và vật liệu hoàn thiện đồng bộ.",
      "3. Nội thất ấm, vật liệu gần gũi — Tủ mây tre, sàn gỗ, đá mặt bếp và vải nệm xanh navy tạo lớp cảm xúc ấm nhưng vẫn hiện đại. Phòng tắm dùng terrazzo be kết hợp sen mưa đen và bàn đá nổi gỗ — sạch sẽ, dễ bảo trì.",
      "4. Tiện ích sân thượng hồ bơi — Sân thượng bố trí hồ bơi, deck gỗ, khu ngồi và cây xanh bao quanh, mở rộng trải nghiệm sống ngoài căn hộ và tăng giá trị tổng thể dự án.",
      "Với Lê Hoàng Apartment, Đảo Ngọc Plus hướng đến một sản phẩm căn hộ hoàn chỉnh: đẹp từ mặt tiền, tiện nghi bên trong và có tiện ích chung đủ sức hút cho cả gia chủ lẫn nhà đầu tư tại Đà Nẵng.",
      "ĐẢO NGỌC PLUS – Từ ý tưởng thiết kế đến công trình hoàn thiện, kiến tạo những không gian sống mang dấu ấn riêng.",
    ],
  },
  {
    slug: "to-hieu-apartment",
    title: "Tô Hiệu Apartment",
    category: "Căn hộ, biệt thự",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/to-hieu-cover.jpg",
    gallery: [
      "/images/projects/to-hieu-cover.jpg",
      "/images/projects/to-hieu-01M726NQWM1D8R0VG8VXX1Z35C.jpg",
      "/images/projects/to-hieu-01M726NQWN90TRMYYM15G7SXJ0.jpg",
      "/images/projects/to-hieu-01M726NQWN90TRMYYM15G7SXJ1.jpg",
      "/images/projects/to-hieu-01M726NQWN90TRMYYM15G7SXJ2.jpg",
      "/images/projects/to-hieu-01M726NQWPWHEKHRP6S38CEFJQ.jpg",
      "/images/projects/to-hieu-01M726NQWPWHEKHRP6S38CEFJR.jpg",
      "/images/projects/to-hieu-01M726NQWQ0W60SX1W74KA07C3.jpg",
    ],
    excerpt:
      "Không chỉ là một công trình căn hộ, Tô Hiệu Apartment còn là sự kết hợp giữa tư duy kiến trúc hiện đại và giải pháp không gian hướng đến nhu cầu sống tiện nghi.",
    body: [
      "Ngay từ mặt tiền, công trình gây ấn tượng với bố cục hình khối vuông vức, gam màu trắng – be – nâu gỗ hài hòa. Những ô cửa kính được sắp xếp theo nhịp điệu đồng nhất, kết hợp cùng hệ đèn trang trí và mảng vật liệu tạo điểm nhấn, mang đến diện mạo thanh lịch, hiện đại nhưng không kém phần ấm áp.",
      "Điểm đặc biệt của công trình nằm ở cách tổ chức không gian bên trong. Thay vì giới hạn bởi những bố cục quen thuộc, thiết kế căn hộ tận dụng giải pháp gác lửng để mở rộng diện tích sử dụng theo chiều cao. Khu vực sinh hoạt, tiếp khách và nghỉ ngơi được kết nối khéo léo, tạo nên một không gian đa năng, thông thoáng và đầy tính sáng tạo.",
      "Chất liệu gỗ được sử dụng xuyên suốt trong nội thất, từ cầu thang, sàn nhà đến hệ bàn ghế và các chi tiết trang trí. Kết hợp cùng gam màu sáng và ánh sáng tự nhiên, tổng thể mang đến cảm giác gần gũi, nhẹ nhàng và thư thái. Mỗi mét vuông đều được tính toán để phát huy tối đa công năng, vừa đảm bảo sự tiện nghi trong sinh hoạt, vừa giữ được tính thẩm mỹ cho toàn bộ không gian.",
      "Với Tô Hiệu Apartment, Đảo Ngọc Plus hướng đến một công trình không chỉ đẹp về kiến trúc mà còn có giá trị sử dụng lâu dài, đáp ứng nhu cầu sống hiện đại.",
      "ĐẢO NGỌC PLUS – Từ ý tưởng thiết kế đến công trình hoàn thiện, kiến tạo những không gian sống mang dấu ấn riêng.",
    ],
  },
  {
    slug: "villa-yen-khe",
    title: "Villa Yên Khê 2",
    category: "Nhà ở đô thị",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/yen-khe-cover.jpg",
    gallery: [
      "/images/projects/yen-khe-cover.jpg",
      "/images/projects/yen-khe-01M6D2GGK1SPZ4YZJFSAB8ER2D.jpg",
      "/images/projects/yen-khe-01M6D2GGK2C5R45YHWCS5TGW05.jpg",
      "/images/projects/yen-khe-01M6D2GGK2C5R45YHWCS5TGW06.jpg",
      "/images/projects/yen-khe-01M6D2GGK3VG0N363J7GC0SQ55.jpg",
      "/images/projects/yen-khe-01M6D2GGK3VG0N363J7GC0SQ56.jpg",
      "/images/projects/yen-khe-01M6D2GGK4911RNEPRTG070B9D.jpg",
      "/images/projects/yen-khe-01M6D2GGK4911RNEPRTG070B9E.jpg",
    ],
    excerpt:
      "Villa Yên Khê 2 là công trình biệt thự mang phong cách kiến trúc hiện đại, nổi bật với đường nét thiết kế tinh tế, không gian sống xanh và sự kết hợp hài hòa giữa kiến trúc ngoại thất với nội thất.",
    body: [
      "Công trình thể hiện định hướng kiến tạo không gian sống tiện nghi, thẩm mỹ và mang dấu ấn riêng của gia chủ. Với sự đồng hành của Công ty Đảo Ngọc Plus, Villa Yên Khê 2 là hình ảnh tiêu biểu cho xu hướng thiết kế biệt thự hiện đại tại Đà Nẵng, nơi giá trị thẩm mỹ được kết hợp cùng công năng sử dụng và trải nghiệm sống.",
      "1. Kiến trúc biệt thự hiện đại với đường nét độc đáo — Điểm nhấn nổi bật của Villa Yên Khê 2 nằm ở tổng thể kiến trúc hiện đại, được tạo nên từ những hình khối mạnh mẽ, đường nét dứt khoát và hệ mái cách điệu đầy cá tính.",
      "Công trình sử dụng bảng màu trắng, xám và các chi tiết màu gỗ, tạo nên sự tương phản tinh tế nhưng vẫn giữ được vẻ đẹp sang trọng, gần gũi. Hệ cửa kính rộng giúp tăng khả năng đón ánh sáng tự nhiên, đồng thời tạo sự kết nối giữa không gian bên trong và cảnh quan bên ngoài.",
      "Bên cạnh đó, hệ ban công được bố trí cây xanh cùng các mảng xanh rủ xuống mặt tiền, mang đến cảm giác mềm mại cho kiến trúc. Sự kết hợp giữa vật liệu hiện đại, ánh sáng và thiên nhiên góp phần tạo nên diện mạo riêng biệt cho Villa Yên Khê 2.",
      "2. Không gian sống xanh, hài hòa với thiên nhiên — Không chỉ chú trọng hình thức kiến trúc, Villa Yên Khê 2 còn hướng đến việc tạo dựng môi trường sống gần gũi với thiên nhiên. Cây xanh được bố trí tại ban công, khu vực hàng rào và các khoảng không gian xung quanh nhà.",
      "Cách tổ chức cảnh quan này giúp tăng tính thẩm mỹ cho tổng thể công trình, tạo cảm giác thư thái và góp phần cải thiện trải nghiệm sinh hoạt hằng ngày. Hệ ban công rộng kết hợp với các khoảng mở mang đến sự thông thoáng cho không gian.",
      "3. Thiết kế nội thất biệt thự tinh tế và tiện nghi — Đây cũng là xu hướng được nhiều gia chủ quan tâm khi lựa chọn thiết kế biệt thự tại Đà Nẵng, nơi việc cân bằng giữa kiến trúc, cảnh quan và nhu cầu sử dụng đóng vai trò quan trọng.",
    ],
  },
  {
    slug: "villa-son-thuy-dong",
    title: "Villa Sơn Thủy Đông",
    category: "Villa, biệt thự",
    location: "Đà Nẵng",
    year: "2025",
    cover: "/images/projects/son-thuy-cover.png",
    gallery: [
      "/images/projects/son-thuy-cover.png",
      "/images/projects/son-thuy-01M6J5HGGBK6SF4YXZZJDYH6EE.png",
      "/images/projects/son-thuy-01M6J5HGGBK6SF4YXZZJDYH6EF.png",
      "/images/projects/son-thuy-01M6J5HGGCA6J6Y57P4GQTMQ5E.png",
      "/images/projects/son-thuy-01M6J5HGGCA6J6Y57P4GQTMQ5F.png",
      "/images/projects/son-thuy-01M6J5HGGDWA7RZKK6QCB1FB3J.png",
    ],
    excerpt:
      "Một ngôi nhà đẹp không chỉ nằm ở vẻ ngoài ấn tượng, mà còn ở cách mỗi không gian được chăm chút để mang đến sự tiện nghi và cảm giác thư thái cho gia chủ.",
    body: [
      "Tại Villa Sơn Thủy Đông, Đảo Ngọc Plus lựa chọn ngôn ngữ kiến trúc hiện đại, kết hợp hài hòa giữa những đường nét hình khối mạnh mẽ, gam màu trung tính và hệ vật liệu cao cấp. Ngoại thất gây ấn tượng với thiết kế cao tầng thanh thoát, những mảng khối vuông vức cùng hệ lam trang trí chạy dọc mặt tiền.",
      "Không gian xanh được bố trí khéo léo tại các tầng, vừa tạo điểm nhấn mềm mại cho kiến trúc, vừa mang thiên nhiên đến gần hơn với cuộc sống thường ngày.",
      "Bước vào bên trong, không gian tiếp tục thể hiện tinh thần sang trọng và tinh tế. Phòng khách nổi bật với sự kết hợp giữa đá vân tự nhiên, gam màu đen – trắng tương phản và hệ ánh sáng được bố trí có chủ đích. Tất cả tạo nên một tổng thể hiện đại, có chiều sâu và đầy cuốn hút.",
      "Phòng ngủ lại mang đến cảm giác ấm áp, riêng tư với bảng màu nhẹ nhàng, nội thất tối giản, hệ tủ kính kết hợp đèn LED trang trí và cách xử lý ánh sáng tinh tế. Mỗi chi tiết đều hướng đến sự thoải mái trong sinh hoạt và nghỉ ngơi.",
      "Không phô trương bằng những chi tiết cầu kỳ, Villa Sơn Thủy Đông chinh phục bằng sự chỉn chu trong từng đường nét, sự hài hòa giữa thẩm mỹ và công năng.",
      "Đảo Ngọc Plus – Đơn vị thi công, hiện thực hóa không gian sống từ bản vẽ đến công trình thực tế. Chúng tôi tin rằng, giá trị của một ngôi nhà không chỉ được nhìn thấy qua kiến trúc, mà còn được cảm nhận trong từng khoảnh khắc sống của gia chủ.",
    ],
  },
  {
    slug: "villa-my-khe-7",
    title: "Villa Mỹ Khê 7",
    category: "Villa, biệt thự",
    location: "Đà Nẵng",
    year: "2025",
    cover: "/images/projects/my-khe-cover.png",
    gallery: [
      "/images/projects/my-khe-cover.png",
      "/images/projects/my-khe-01M6MTZSRNRA1FENR67K8K026V.jpg",
      "/images/projects/my-khe-01M6MTZSRNRA1FENR67K8K026W.jpg",
      "/images/projects/my-khe-01M6MTZSRPT0JREKBBQWFQF750.jpg",
      "/images/projects/my-khe-01M6MTZSRPT0JREKBBQWFQF751.jpg",
      "/images/projects/my-khe-01M6MTZSRPT0JREKBBQWFQF752.jpg",
      "/images/projects/my-khe-01M6MTZSRQGDKPDGX3FRP8FFE6.jpg",
    ],
    excerpt:
      "Có những ngôi nhà gây ấn tượng ngay từ ánh nhìn đầu tiên, nhưng cũng có những không gian càng khám phá càng cảm nhận được sự tinh tế trong từng chi tiết. Villa Mỹ Khê 7 là sự kết hợp hài hòa giữa hai giá trị ấy.",
    body: [
      "Mang phong cách kiến trúc hiện đại, công trình nổi bật với những hình khối vuông vức, đường nét khỏe khoắn cùng cách phối hợp vật liệu đầy dụng ý. Hệ ban công kính rộng mở, mái lam hiện đại và những khoảng xanh đan xen giữa các tầng tạo nên diện mạo thanh thoát, đồng thời mang thiên nhiên đến gần hơn với không gian sống.",
      "Điểm nhấn của mặt tiền nằm ở hệ trần ốp gỗ với ánh sáng LED âm tinh tế, kết hợp cùng các mảng đá và gam màu trung tính. Khi ánh đèn lên, tổng thể công trình trở nên ấm áp, sang trọng nhưng vẫn giữ được nét phóng khoáng đặc trưng của kiến trúc đương đại.",
      "Bên trong, không gian phòng khách được thiết kế theo tinh thần sang trọng và tối giản. Sự kết hợp giữa gam màu trầm, chất liệu gỗ, đá tự nhiên cùng bộ sofa tông nâu ấm tạo nên cảm giác gần gũi mà vẫn đẳng cấp. Thiết kế mở kết nối phòng khách với khu vực bếp và bàn ăn, giúp các thành viên dễ dàng tương tác, gắn kết trong sinh hoạt thường ngày.",
      "Không chỉ chú trọng vẻ đẹp thẩm mỹ, từng khu vực còn được tính toán để đảm bảo sự tiện nghi, thông thoáng và tối ưu trải nghiệm sử dụng. Villa Mỹ Khê 7 – nơi kiến trúc không chỉ tạo nên một ngôi nhà đẹp, mà còn kiến tạo phong cách sống riêng.",
      "Với Đảo Ngọc Plus, mỗi công trình là một hành trình hiện thực hóa ý tưởng, gửi gắm sự chỉn chu và tâm huyết vào từng chi tiết.",
    ],
  },
];

export type Insight = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  image: string;
  imageAlt?: string;
  /** Ảnh chèn sau đoạn body theo chỉ số (0-based) */
  inlineImages?: { after: number; src: string; alt: string }[];
  body: string[];
};

export const insights: Insight[] = [
  {
    slug: "thiet-ke-noi-that-nha-pho-da-nang",
    category: "Góc chuyên môn",
    title:
      "Thiết Kế Nội Thất Nhà Phố Đà Nẵng Theo Từng Không Gian",
    summary:
      "Gợi ý thiết kế nội thất nhà phố Đà Nẵng theo từng không gian: phòng khách, bếp, phòng ngủ, phòng tắm và khoảng lấy sáng — tối ưu công năng cho nhà ống.",
    image: "/images/insights/thiet-ke-noi-that-nha-pho-da-nang.jpg",
    imageAlt:
      "Phòng khách nhà phố hiện đại tại Đà Nẵng với gỗ sáng, sofa kem và ánh sáng tự nhiên",
    inlineImages: [
      {
        after: 3,
        src: "/images/insights/noi-that-phong-khach-nha-pho.jpg",
        alt: "Không gian khách liền bếp nhà phố — bàn ăn gỗ và ánh sáng từ khoảng mở",
      },
      {
        after: 5,
        src: "/images/insights/noi-that-bep-nha-pho-da-nang.jpg",
        alt: "Bếp nhà phố Đà Nẵng với tủ gỗ sáng, mặt đá và cửa sổ lấy sáng",
      },
      {
        after: 7,
        src: "/images/insights/noi-that-phong-ngu-nha-pho.jpg",
        alt: "Phòng ngủ nhà phố có tủ âm tường, giường tông be và ánh sáng dịu",
      },
    ],
    body: [
      "Thiết kế nội thất nhà phố Đà Nẵng cần đi từ hình dạng nhà ống: mặt tiền hẹp, chiều sâu lớn, nhiều tầng và ánh sáng thường chỉ vào được từ trước, sau hoặc giếng trời. Nếu chỉ chọn đồ đẹp mà bỏ qua lối đi, chỗ để đồ và hướng nắng, không gian sẽ bí và nhanh xuống cấp trong khí hậu ẩm nóng.",
      "Bài viết này chia giải pháp theo từng không gian, để gia chủ hình dung rõ nên ưu tiên gì khi thiết kế nội thất nhà phố tại Đà Nẵng, gồm cả nội thất nhà ống và cách bố trí công năng nhà ở.",
      "Nguyên tắc chung: giữ trục đi lại thẳng, đưa tủ vào tường, dùng màu sáng để nhà hẹp trông rộng hơn, và chọn vật liệu dễ lau trong môi trường ẩm. Mỗi phòng nên có một việc chính, tránh nhồi nhiều chức năng vào cùng một góc.",
      "1. Phòng khách và phòng ăn — Nên đặt liền nhau để tiết kiệm diện tích, nhưng vẫn phân vùng bằng thảm, đèn hoặc kệ thấp. Sofa gọn, bàn trà không chắn lối lên cầu thang. Bàn ăn dài vừa đủ số người thường dùng; ghế có thể xếp gọn khi không tiếp khách.",
      "Ánh sáng phòng khách nên kết hợp đèn trần, đèn hắt và một điểm nhấn. Với nhà phố quay hướng nắng gắt, rèm hai lớp giúp dịu sáng mà vẫn giữ được gió.",
      "2. Bếp và khu phụ — Bếp chữ I hoặc chữ L hợp với nhà ngang hẹp. Tủ trên sát trần để tăng chỗ chứa. Mặt bàn đá hoặc vật liệu ít thấm nước dễ vệ sinh hơn. Bồn rửa đặt gần cửa sổ hoặc gần trục thông gió để giảm mùi và hơi ẩm.",
      "Khu giặt và kho nhỏ nên nằm cuối trục bếp, không cắt ngang lối đi chính. Ổ cắm, máy hút mùi và chỗ để tủ lạnh cần tính từ lúc thiết kế, tránh đục sửa sau khi hoàn thiện.",
      "3. Phòng ngủ — Ưu tiên giường có lối đi hai bên nếu phòng đủ rộng; nếu hẹp, để một lối đi và dùng tủ âm tường. Đầu giường không nên chắn cửa sổ. Màu chăn ga trung tính giúp phòng nhỏ sáng hơn.",
      "Phòng ngủ trẻ em nên có bàn học gần nguồn sáng tự nhiên và kệ thấp vừa tầm. Phòng ngủ master có thể thêm bàn trang điểm nhỏ, nhưng không nên làm hẹp lối mở tủ.",
      "4. Phòng tắm — Nhà phố thường có phòng tắm nhỏ, nên dùng vách kính, lavabo gọn và tủ treo. Nền chống trơn, thoát nước tốt và thông gió là điều kiện cần ở Đà Nẵng. Gương lớn giúp phòng tắm sáng và trông rộng hơn.",
      "Chống thấm phải làm trước khi ốp lát. Nội thất phòng tắm chỉ bền khi lớp chống thấm và độ dốc sàn đã đúng.",
      "5. Cầu thang, hành lang và chỗ lấy sáng — Cầu thang là trục xương sống của nhà phố. Lan can thoáng, đèn bậc và khoảng trống dưới thang có thể thành tủ hoặc góc đọc sách. Giếng trời hoặc ô kính trên cao đưa sáng xuống các tầng giữa nhà.",
      "Hành lang không nên đặt tủ đứng chắn lối. Đèn cảm biến hoặc đèn hắt chân tường giúp đi lại buổi tối an toàn.",
      "6. Ban công và khoảng đệm — Ban công nhà phố Đà Nẵng chịu nắng và mưa nhiều. Nên chọn sàn chống thấm, cây chịu nắng và chỗ ngồi gọn. Cửa kính mở hết khổ giúp phòng phía trong thoáng hơn.",
      "7. Checklist trước khi chốt thiết kế nội thất nhà phố — Đo đúng hiện trạng. Chốt số người ở và thói quen sinh hoạt. Xác định chỗ để xe, giày dép, đồ dùng theo mùa. Thống nhất vật liệu theo ngân sách. Xem phối cảnh từng phòng trước khi sản xuất nội thất.",
      "Đảo Ngọc Plus thiết kế nội thất theo công năng từng phòng, đồng bộ với kiến trúc và điều kiện thi công thực tế tại Đà Nẵng. Nếu bạn đang chuẩn bị hoàn thiện nhà phố, hãy chuẩn bị mặt bằng, số tầng và nhu cầu từng thành viên để buổi trao đổi đi vào giải pháp cụ thể.",
      "Kết luận: Thiết kế nội thất nhà phố Đà Nẵng hiệu quả khi từng không gian được giải đúng việc của nó — khách và ăn liền mạch, bếp đủ chứa, ngủ yên, tắm khô thoáng, và ánh sáng đi được vào giữa nhà. Làm theo từng phòng sẽ dễ kiểm soát chi phí hơn là chọn nội thất theo cảm tính.",
    ],
  },
  {
    slug: "cong-ty-xay-dung-uy-tin-tai-da-nang",
    category: "Góc chuyên môn",
    title:
      "Công Ty Xây Dựng Uy Tín Tại Đà Nẵng: Tiêu Chí Chọn Đúng Nhà Thầu 2026",
    summary:
      "Hướng dẫn chọn công ty xây dựng uy tín tại Đà Nẵng: kiểm tra pháp lý, công trình thực tế, dự toán minh bạch, giám sát và bảo hành — cùng checklist để tránh rủi ro khi xây nhà.",
    image: "/images/insights/cong-ty-xay-dung-uy-tin-da-nang-hero.jpg",
    imageAlt:
      "Công trình nhà phố đang hoàn thiện tại Đà Nẵng — minh họa chọn công ty xây dựng uy tín",
    inlineImages: [
      {
        after: 3,
        src: "/images/insights/tu-van-xay-dung-da-nang.jpg",
        alt: "Tư vấn thiết kế và dự toán xây nhà với công ty xây dựng uy tín tại Đà Nẵng",
      },
      {
        after: 8,
        src: "/images/insights/thi-cong-cong-trinh-da-nang.jpg",
        alt: "Giám sát thi công công trình tại Đà Nẵng — kiểm soát chất lượng nhà thầu uy tín",
      },
    ],
    body: [
      "Tìm công ty xây dựng uy tín tại Đà Nẵng không chỉ là tìm đơn vị “có thợ”. Đó là chọn đối tác chịu trách nhiệm xuyên suốt chất lượng, tiến độ, ngân sách và an toàn pháp lý của ngôi nhà bạn sẽ sống nhiều năm.",
      "Thị trường xây dựng Đà Nẵng đa dạng: từ nhà thầu phần thô, đơn vị hoàn thiện đến mô hình thiết kế – thi công trọn gói. Bài viết này giúp bạn nhận diện công ty xây dựng uy tín tại Đà Nẵng bằng tiêu chí cụ thể, checklist thực tế và những lỗi thường gặp khi chọn nhà thầu.",
      "Khi so sánh các đơn vị, hãy xem họ nhận xây nhà trọn gói tại Đà Nẵng, thiết kế thi công một đầu mối và giám sát công trình, hay chỉ nhận từng phần việc.",
      "1. Vì sao cần chọn công ty xây dựng uy tín tại Đà Nẵng? — Khí hậu miền Trung (nắng, mưa, mặn gió biển) đòi hỏi vật liệu và chi tiết kỹ thuật phù hợp. Nhà thầu kém kinh nghiệm địa phương dễ phát sinh thấm dột, ăn mòn, nứt kết cấu hoặc đội vốn giữa chừng. Một công ty xây dựng uy tín tại Đà Nẵng hiểu điều kiện công trường, quy hoạch và thói quen nghiệm thu của gia chủ trong khu vực.",
      "2. Kiểm tra pháp lý và hồ sơ năng lực trước khi tin lời quảng cáo — Yêu cầu xem Giấy phép kinh doanh, mã số thuế, hồ sơ năng lực (nhân sự chủ chốt, máy móc, đối tác vật liệu) và danh mục công trình đã bàn giao. Đơn vị uy tín sẵn sàng cung cấp thông tin, không né tránh khi bạn hỏi sâu về phạm vi dịch vụ xây dựng Đà Nẵng họ thực nhận.",
      "3. Xem công trình thực tế — không chỉ ảnh trên mạng — Hãy đến công trình đang thi công hoặc nhà đã bàn giao. Quan sát độ thẳng tường, mạch gạch, chống thấm vệ sinh – ban công, hệ khung cửa, và cách đội ngũ ứng xử trên hiện trường. Công ty xây dựng uy tín tại Đà Nẵng thường chủ động mời bạn đi thực tế thay vì chỉ gửi catalogue.",
      "4. Dự toán phải tách hạng mục, không “trọn gói mơ hồ” — Báo giá rõ phần thô, hoàn thiện, điện nước, kỹ thuật (nếu có), vật liệu chính và điều kiện phát sinh. So sánh ít nhất 2–3 phương án cùng tiêu chuẩn vật liệu. Nhà thầu uy tín giải thích được vì sao đơn giá cao/thấp, không ép ký nhanh bằng mức giá “rẻ bất thường”.",
      "5. Quy trình giám sát và đầu mối chịu trách nhiệm — Hỏi rõ: ai điều phối tiến độ hàng tuần? Ai nghiệm thu từng giai đoạn? Báo cáo ảnh/video có định kỳ không? Mô hình một đầu mối (thiết kế – thi công) giúp giảm lệch bản vẽ và thực tế — điểm nhiều gia chủ đánh giá cao khi tìm công ty xây dựng uy tín tại Đà Nẵng theo hướng trọn gói.",
      "6. Hợp đồng chi tiết: phạm vi – tiến độ – thanh toán – bảo hành — Ghi rõ khối lượng công việc, lịch thanh toán theo mốc nghiệm thu, trách nhiệm bảo hành kết cấu và hoàn thiện, cách xử lý phát sinh. Tránh hợp đồng chỉ vài trang chung chung. Công ty xây dựng uy tín chấp nhận điều khoản rõ ràng vì họ tự tin vào quy trình.",
      "7. Checklist nhanh trước khi chọn nhà thầu xây dựng Đà Nẵng — (1) Có pháp lý và công trình tham chiếu? (2) Đã xem hiện trường thật? (3) Dự toán tách hạng mục? (4) Có timeline và người phụ trách tên tuổi? (5) Bảo hành viết trong hợp đồng? (6) Thái độ tư vấn có giải thích kỹ thuật thay vì chỉ chốt giá?",
      "8. Dấu hiệu cần thận trọng — Ép cọc giữ chỗ lớn; báo giá thấp hơn thị trường rõ rệt nhưng không chỉ rõ vật liệu; không cho xem công trình; đổi người phụ trách liên tục; hứa “xong nhanh – rẻ – đẹp tuyệt đối” mà thiếu hồ sơ. Những tín hiệu này thường đi cùng rủi ro khi làm việc với đơn vị kém uy tín.",
      "9. Đảo Ngọc Plus đồng hành như thế nào? — Đảo Ngọc Plus là đơn vị thiết kế & xây dựng tại Đà Nẵng, làm việc theo hướng minh bạch dự toán, một đầu mối chịu trách nhiệm và hoàn thiện có kiểm soát. Bạn có thể xem danh mục dự án thực tế trên website, trao đổi nhu cầu đất/nhà ở và nhận định hướng giải pháp trước khi quyết định.",
      "Nếu bạn đang tìm công ty xây dựng uy tín tại Đà Nẵng cho nhà phố, villa hoặc căn hộ, hãy bắt đầu bằng cuộc tư vấn ngắn: mang theo thông tin lô đất, nhu cầu sử dụng và ngân sách dự kiến. Đội ngũ sẽ giúp bạn khoanh vùng hạng mục ưu tiên để tránh phát sinh không cần thiết.",
      "Kết luận: Công ty xây dựng uy tín tại Đà Nẵng là đơn vị chứng minh được pháp lý, công trình thực tế, dự toán rõ và quy trình giám sát – bảo hành viết thành văn. Dùng checklist trong bài để so sánh khách quan; ưu tiên nhà thầu sẵn sàng giải thích kỹ thuật và đưa bạn đi xem hiện trường trước khi ký hợp đồng.",
    ],
  },
  {
    slug: "kinh-nghiem-lua-chon-cong-ty-xay-dung",
    category: "Góc chuyên môn",
    title: "Kinh Nghiệm Chọn Nhà Thầu Xây Dựng Tại Đà Nẵng",
    summary:
      "Kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng: chuẩn bị hồ sơ, đặt câu hỏi khi gặp đơn vị thi công và so sánh phương án trước khi ký hợp đồng.",
    image: "/images/insights/chon-nha-thau.png",
    imageAlt:
      "Buổi trao đổi chọn nhà thầu xây dựng tại Đà Nẵng trước khi ký hợp đồng",
    body: [
      "Kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng bắt đầu từ việc gia chủ chuẩn bị đủ thông tin về đất, nhu cầu ở và ngân sách. Khi đã rõ mình cần nhà phố, biệt thự hay cải tạo, việc so sánh các đơn vị sẽ cụ thể hơn và ít bị dẫn bởi mức giá ban đầu.",
      "Bài này tập trung vào cách làm việc với nhà thầu trong các buổi gặp đầu tiên. Các tiêu chí đánh giá độ uy tín của một công ty xây dựng được trình bày riêng trong bài về công ty xây dựng uy tín tại Đà Nẵng.",
      "1. Chuẩn bị trước buổi tư vấn — Mang theo diện tích đất, số tầng dự kiến, số người ở và những phòng bắt buộc phải có. Nếu đã có bản vẽ, hãy mang theo để nhà thầu báo giá trên cùng một phạm vi công việc.",
      "Nên ghi sẵn ngân sách tối đa và những hạng mục có thể điều chỉnh. Cách này giúp so sánh báo giá mà không bị lệch tiêu chuẩn vật liệu.",
      "2. Hỏi rõ ai sẽ làm việc với bạn — Người tư vấn ban đầu chưa chắc là người phụ trách công trình. Hãy hỏi tên người điều phối, tần suất báo cáo và cách xử lý khi phát sinh tại hiện trường Đà Nẵng, nơi thời tiết có thể làm chậm hạng mục chống thấm hoặc hoàn thiện ngoài trời.",
      "3. Yêu cầu báo giá trên cùng một mặt bằng — Hai báo giá chỉ so sánh được khi cùng diện tích, cùng chủng loại vật liệu và cùng mức hoàn thiện. Nếu một bên ghi “trọn gói” nhưng không liệt kê thiết bị vệ sinh, cửa hoặc sơn, tổng tiền cuối cùng sẽ khác xa con số ban đầu.",
      "4. Xem cách đơn vị giải thích phát sinh — Nhà thầu có kinh nghiệm sẽ nói trước những việc dễ đội vốn: xử lý nền yếu, thay đổi mặt bằng, nâng cấp vật liệu hoặc phát sinh điện nước. Hãy hỏi phát sinh được báo giá và xác nhận thế nào trước khi làm.",
      "5. Đọc tiến độ theo từng mốc — Tiến độ nên gắn với móng, phần thô, mái, hoàn thiện và bàn giao. Mỗi mốc cần có người nghiệm thu. Lịch quá ngắn so với quy mô nhà thường đi kèm rủi ro rút ngắn thời gian bảo dưỡng bê tông hoặc chống thấm.",
      "6. Giữ lại hồ sơ sau mỗi buổi làm việc — Lưu bản vẽ, bảng vật liệu, biên bản khảo sát và tin nhắn chốt thay đổi. Khi chọn nhà thầu xây dựng, hồ sơ này giúp hai bên tránh hiểu khác nhau lúc thi công.",
      "7. Chỉ ký khi phạm vi đã rõ — Hợp đồng cần khớp với báo giá đã thống nhất: hạng mục bao gồm, hạng mục chủ nhà tự làm, lịch thanh toán và bảo hành. Nếu còn điểm chưa rõ, nên hỏi lại trước khi đặt cọc.",
      "Đảo Ngọc Plus làm việc với gia chủ từ khảo sát đến bàn giao, theo một đầu mối chịu trách nhiệm. Nếu bạn đang chọn nhà thầu tại Đà Nẵng, hãy chuẩn bị thông tin lô đất và nhu cầu sử dụng để buổi trao đổi đi vào phương án cụ thể.",
    ],
  },
  {
    slug: "chi-phi-xay-nha-tron-goi",
    category: "Góc chuyên môn",
    title: "Chi Phí Xây Nhà Trọn Gói Tại Đà Nẵng Gồm Những Gì",
    summary:
      "Chi phí xây nhà trọn gói tại Đà Nẵng phụ thuộc quy mô, kết cấu, vật liệu và mức hoàn thiện. Xem các nhóm hạng mục cần tính trước khi lập ngân sách.",
    image: "/images/insights/chi-phi.png",
    imageAlt:
      "Hồ sơ dự toán và bản vẽ dùng để tính chi phí xây nhà trọn gói tại Đà Nẵng",
    body: [
      "Chi phí xây nhà trọn gói tại Đà Nẵng không có một đơn giá đúng cho mọi công trình. Cùng một diện tích, nhà phố nhiều tầng, biệt thự có sân vườn và nhà cải tạo sẽ khác nhau về kết cấu, hoàn thiện và thời gian thi công.",
      "Khi lập ngân sách, gia chủ nên tách các nhóm việc thay vì chỉ nhìn một con số trọn gói. Cách này giúp biết tiền đang nằm ở phần nào và hạng mục nào có thể điều chỉnh.",
      "1. Khảo sát, thiết kế và hồ sơ kỹ thuật — Chi phí bắt đầu từ khảo sát hiện trạng, thiết kế kiến trúc, kết cấu và nội thất nếu làm đồng bộ. Hồ sơ càng rõ thì dự toán thi công càng sát, vì khối lượng được tính từ bản vẽ thay vì ước lượng miệng.",
      "2. Phần thô và kết cấu — Móng, cột, dầm, sàn, tường và mái chiếm phần lớn ngân sách giai đoạn đầu. Nền đất yếu, nhà sát công trình bên cạnh hoặc yêu cầu tầng hầm sẽ làm phần này tăng. Khí hậu Đà Nẵng cũng đòi hỏi chống thấm kỹ ở mái, sàn vệ sinh và tường ngoài.",
      "3. Hoàn thiện — Trát, ốp lát, sơn, trần, cửa và thiết bị vệ sinh tạo ra khoảng chênh lớn giữa các báo giá. Cùng gọi là hoàn thiện, vật liệu phổ thông và vật liệu cao cấp không thể so với nhau nếu bảng chủng loại chưa được ghi rõ.",
      "4. Điện, nước và thiết bị kỹ thuật — Dây dẫn, tủ điện, cấp thoát nước, điều hòa, máy nước nóng và chiếu sáng cần được tính từ lúc thiết kế. Nếu để phát sinh sau khi đã hoàn thiện, chi phí sửa thường cao hơn làm ngay từ đầu.",
      "5. Nội thất — Tủ bếp, tủ áo, giường và đồ rời có thể nằm trong hoặc ngoài gói xây nhà. Nên hỏi rõ phạm vi này, vì nhiều gia chủ tưởng báo giá đã gồm nội thất trong khi báo giá chỉ dừng ở phần xây dựng.",
      "6. Những khoản dễ bị bỏ quên — Phí xin phép nếu đơn vị không nhận phần này, vận chuyển vật tư, che chắn nhà liền kề, vệ sinh sau thi công và chi phí ở tạm trong thời gian xây. Các khoản nhỏ cộng lại vẫn ảnh hưởng ngân sách.",
      "Để kiểm soát chi phí mà vẫn giữ chất lượng, nên chốt công năng trước khi chọn hình thức, chọn vật liệu phù hợp nắng mưa miền Trung, và xác nhận thay đổi bằng văn bản trước khi thi công. Một đầu mối quản lý giúp hạn chế việc mỗi bên hiểu một phạm vi khác nhau.",
      "Mỗi công trình có bài toán riêng. Khi cần định hướng chi phí xây nhà trọn gói tại Đà Nẵng, hãy chuẩn bị diện tích đất, số tầng, mức hoàn thiện mong muốn và những hạng mục ưu tiên để buổi tư vấn bám sát ngân sách thực tế.",
    ],
  },
  {
    slug: "xay-dung-tron-goi-da-nang",
    category: "Góc chuyên môn",
    title: "Xây Dựng Trọn Gói Đà Nẵng Từ Thiết Kế Đến Bàn Giao",
    summary:
      "Xây dựng trọn gói tại Đà Nẵng là mô hình một đầu mối lo thiết kế, dự toán, thi công và bàn giao. Xem phạm vi công việc và những điểm cần hỏi trước khi chọn gói.",
    image: "/images/insights/tron-goi.jpg",
    imageAlt:
      "Công trình nhà ở được thi công theo mô hình xây dựng trọn gói tại Đà Nẵng",
    body: [
      "Xây dựng trọn gói tại Đà Nẵng phù hợp với gia chủ muốn một đơn vị chịu trách nhiệm từ ý tưởng đến lúc bàn giao nhà. Thay vì tự điều phối kiến trúc sư, đội thi công và bên nội thất, chủ nhà làm việc với một đầu mối xuyên suốt.",
      "Mô hình này chỉ rõ ràng khi phạm vi được ghi cụ thể. “Trọn gói” có thể gồm thiết kế và xây dựng, hoặc chỉ gồm thi công theo bản vẽ có sẵn. Nội thất, sân vườn và thiết bị rời đôi khi nằm ngoài gói.",
      "1. Khi nào nên chọn xây dựng trọn gói — Cách làm này hợp với người không có thời gian theo dõi nhiều nhà thầu, hoặc muốn thiết kế và thi công khớp với nhau. Nếu đã có hồ sơ thiết kế riêng, gia chủ vẫn có thể thuê thi công, nhưng cần một bên chịu trách nhiệm đối chiếu bản vẽ với hiện trường.",
      "2. Phạm vi cần hỏi trước khi nhận báo giá — Hãy hỏi gói có gồm khảo sát, thiết kế, xin phép, phần thô, hoàn thiện, điện nước và vệ sinh bàn giao hay không. Mỗi hạng mục bị loại ra sẽ thành chi phí riêng sau này.",
      "Với nhà tại Đà Nẵng, nên hỏi thêm cách xử lý chống thấm, vật liệu ngoài trời chịu nắng mưa và thời gian bảo dưỡng các hạng mục dễ bị ảnh hưởng bởi thời tiết.",
      "3. Một đầu mối giúp kiểm soát thay đổi — Khi thiết kế và thi công cùng một quy trình, thay đổi vật liệu hoặc mặt bằng được cập nhật trên cùng bộ hồ sơ. Gia chủ vẫn cần xác nhận trước khi làm, để tiến độ và chi phí không đổi ngoài dự kiến.",
      "4. Tiến độ nên gắn với nghiệm thu — Xây dựng trọn gói không có nghĩa là chỉ xem nhà khi đã xong. Các mốc móng, phần thô, hoàn thiện và bàn giao cần được kiểm tra. Ảnh hiện trường và biên bản nghiệm thu giúp chủ nhà theo dõi dù không có mặt mỗi ngày.",
      "5. Bàn giao và bảo hành — Khi nhận nhà, nên kiểm tra điện nước, cửa, chống thấm và các hạng mục hoàn thiện theo danh sách đã thống nhất. Chính sách bảo hành cần ghi rõ thời hạn và đầu mối liên hệ sau khi bàn giao.",
      "Đảo Ngọc Plus triển khai thiết kế và thi công theo hướng một đầu mối: lắng nghe nhu cầu, định hình giải pháp, hoàn thiện hồ sơ kỹ thuật rồi thi công có báo cáo tiến độ. Nếu bạn đang tìm giải pháp xây dựng trọn gói tại Đà Nẵng, hãy bắt đầu bằng thông tin mảnh đất, số tầng dự kiến và mức hoàn thiện mong muốn.",
    ],
  },
];

export const PROJECTS_PER_PAGE = 10;
export const INSIGHTS_PER_PAGE = 10;

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsPage(page: number) {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const total = projects.length;
  const totalPages = Math.max(1, Math.ceil(total / PROJECTS_PER_PAGE));
  const currentPage = Math.min(safePage, totalPages);
  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const items = projects.slice(start, start + PROJECTS_PER_PAGE);

  return {
    items,
    page: currentPage,
    totalPages,
    total,
    perPage: PROJECTS_PER_PAGE,
    startIndex: start,
  };
}

export function getInsight(slug: string) {
  return insights.find((i) => i.slug === slug);
}

export function getInsightsPage(page: number) {
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;
  const total = insights.length;
  const totalPages = Math.max(1, Math.ceil(total / INSIGHTS_PER_PAGE));
  const currentPage = Math.min(safePage, totalPages);
  const start = (currentPage - 1) * INSIGHTS_PER_PAGE;
  const items = insights.slice(start, start + INSIGHTS_PER_PAGE);

  return {
    items,
    page: currentPage,
    totalPages,
    total,
    perPage: INSIGHTS_PER_PAGE,
    startIndex: start,
  };
}

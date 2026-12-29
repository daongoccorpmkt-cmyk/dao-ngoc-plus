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
    slug: "nha-pho-thanh-tan-da-nang",
    title: "Nhà phố Thanh Tân Đà Nẵng",
    category: "Nhà phố",
    location: "Thanh Tân, Đà Nẵng",
    year: "2026",
    cover: "/images/projects/nha-pho-thanh-tan-da-nang.jpg",
    gallery: [
      "/images/projects/nha-pho-thanh-tan-da-nang.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-mat-tien-goc.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-khach-tv.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-khach-bep.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-bep-phong-an.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-khach-tong-the.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-ngu-ban-hoc.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-ngu-may-tivi.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-ngu-cua-tron.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-ngu-giuong.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-tho.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-phong-giat.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-ban-cong-an.jpg",
      "/images/projects/nha-pho-thanh-tan-da-nang-ban-cong-pergola.jpg",
    ],
    imageAlts: [
      "Mặt tiền nhà phố Thanh Tân Đà Nẵng hai tầng màu trắng, cửa vòm và lan can gỗ, thiết kế Đảo Ngọc Plus",
      "Góc mặt tiền nhà phố Thanh Tân với cửa kính, ban công sắt và ô vòm trang trí",
      "Phòng khách nhà phố Thanh Tân với vách cam đất, tivi và ghế cong màu kem",
      "Phòng khách mở bếp nhà phố Thanh Tân, sofa vòng cung và vách cam terracotta",
      "Bếp và phòng ăn Thanh Tân với mặt terrazzo, bàn oval và cầu thang gỗ",
      "Không gian mở phòng khách bếp nhà phố Thanh Tân, tone trắng gỗ và đá terrazzo",
      "Phòng ngủ Thanh Tân tích hợp bàn học, tủ đan mây và cửa sổ tròn",
      "Phòng ngủ nhà phố Thanh Tân với tủ áo mây, vách TV và đèn mũ treo",
      "Phòng ngủ Thanh Tân đầu giường mây, các ô vòm tường và cửa sổ tròn",
      "Phòng ngủ Thanh Tân giường gỗ, đèn mũ và tủ áo cánh đan",
      "Phòng thờ nhà phố Thanh Tân với bàn thờ gỗ, tranh Phật và ô vòm",
      "Phòng giặt Thanh Tân tủ mây, máy giặt âm và vách terrazzo",
      "Ban công ăn uống nhà phố Thanh Tân với bàn gỗ, ghế mây và cây xanh",
      "Ban công Thanh Tân pergola sắt, ghế treo và hoa leo",
    ],
    seoTitle: "Nhà phố Thanh Tân Đà Nẵng",
    seoDescription:
      "Nhà phố Thanh Tân tại Đà Nẵng do Đảo Ngọc Plus thiết kế: mặt tiền cửa vòm, nội thất Japandi, bếp terrazzo, phòng ngủ và ban công xanh. Xem ảnh công trình.",
    excerpt:
      "Nhà phố Thanh Tân tại Đà Nẵng có mặt tiền trắng với cửa vòm, nội thất ấm (gỗ, terrazzo, mây). Không gian gồm phòng khách — bếp mở, phòng ngủ, phòng thờ, khu giặt và ban công cây xanh.",
    body: [
      "Nhà phố Thanh Tân Đà Nẵng là công trình nhà ở do Đảo Ngọc Plus thiết kế tại khu Thanh Tân. Phong cách gần Japandi: trắng, gỗ sáng, đá terrazzo và chi tiết mây đan. Mặt tiền dùng cửa vòm và lan can gỗ; bên trong bố trí phòng khách — bếp mở, các phòng ngủ, phòng thờ, khu giặt và ban công dùng được mỗi ngày.",
      "Bộ ảnh gồm mặt tiền, không gian sinh hoạt chung, phòng ngủ, phòng thờ, tiện ích và ban công. Công trình phù hợp tham chiếu khi cải tạo nhà phố hẹp tại Đà Nẵng nhưng vẫn cần sáng, gọn và có góc thờ — ban công.",
      "1. Mặt tiền trắng, cửa vòm và ban công lan can — Mặt đứng sơn trắng, chia hai tầng bằng bệ đá và dãy cửa vòm kính. Cửa chính và ô phụ dùng khung trắng, nhìn thẳng vào phòng khách. Tầng hai có ban công lan can sắt uốn và các ô cửa vòm lặp nhịp với tầng dưới.",
      "Góc nhìn thứ hai cho thấy lối vào gồm bậc tam cấp đá, cửa kính kéo và ô vòm lớn bên phải. Cây xanh hai bên mềm mặt tiền. Kiểu nhà phố Đà Nẵng: hẹp mặt tiền nhưng cửa cao, vòm và kính để đủ sáng mà vẫn giữ nét riêng trên phố.",
      "2. Phòng khách vách cam đất và kệ tivi bo cong — Phòng khách dùng sàn gạch xám, thảm tròn đay và sofa cong màu kem. Vách tivi phủ sơn cam đất, bo cong, đèn led viền — điểm nhấn ấm giữa nền trắng. Kệ tivi treo trắng, bình khô cọ lau sát tường.",
      "Ghế đơn khung gỗ đặt đối diện sofa. Bên trái cây chậu cao và vách cam arch nhỏ lặp ngôn ngữ vòm của mặt tiền. Cửa kính sau sofa đưa sáng vào sâu trong nhà.",
      "3. Bếp terrazzo và phòng ăn cạnh cầu thang — Bếp có tủ dưới gỗ, tủ trên xám và mặt đá terrazzo trắng đốm. Đèn hắt dưới tủ chiếu mặt bàn bếp. Bồn rửa, bếp từ và tủ lạnh âm khung xếp một dãy gọn.",
      "Phòng ăn đặt bàn oval mặt đá trắng, ghế gỗ mây và đèn thả khối kính. Cầu thang gỗ kế bên, lan can sắt elip, gầm thang làm tủ trắng. Cửa kính cuối nhà nhìn ra cây — ánh sáng và thông gió cho bếp.",
      "Một góc rộng cho thấy phòng khách — bếp — phòng ăn cùng một mặt phẳng. Vách cam arch phía sau bếp nối với phòng khách. Không gian mở giúp sinh hoạt gia đình và tiếp khách không bị chia kín.",
      "4. Phòng ngủ gỗ, mây và cửa sổ tròn — Các phòng ngủ dùng sàn gỗ, thảm sáng và trần có beam gỗ hoặc đèn mũ treo. Tủ áo cánh mây, bàn học âm tường và kệ treo tận dụng hết chiều dài nhà phố.",
      "Một phòng có cửa sổ tròn lớn — điểm nhấn kiến trúc, đưa sáng mềm vào giường. Vách đầu giường ô vòm lặp nhịp. Phòng khác kết hợp TV treo, bàn trang điểm gỗ mây và ghế nhung tròn.",
      "Đầu giường bọc mây, gối be trung tính. Đèn mũ ba chiếc treo thấp tạo ánh vàng ấm. Ngôn ngữ vật liệu thống nhất với bếp và phòng khách: gỗ sáng, mây, trắng — xám.",
      "5. Phòng thờ gọn trong ô vòm — Phòng thờ đặt bàn thờ gỗ hai tầng trong ô vòm gỗ, tường trắng và hoạ tiết tròn phía sau. Tranh Phật treo bên trái, không gian yên tách khỏi khu sinh hoạt. Lối vòm bên phải nối khu giặt và cầu thang — tiện sinh hoạt nhưng vẫn giữ phần linh riêng.",
      "6. Phòng giặt tích hợp và ban công ăn uống — Khu giặt có tủ mây, máy giặt chìm dưới mặt terrazzo, kệ treo chai tẩy. Vách terrazzo đồng bộ với bếp. Lan can trắng elip tách khu thang.",
      "Ban công lát gạch gỗ xám, bàn ăn gỗ kèm ghế mây và đèn mây treo. Cây leo hoa đỏ trên cột xanh và mái pergola sắt — chỗ ăn sáng hoặc tiếp khách ngoài trời. Ban công thứ hai có ghế treo đan và pergola, nhìn ra mái nhà xung quanh.",
      "Nhà phố Thanh Tân Đà Nẵng thể hiện cách Đảo Ngọc Plus gắn kiến trúc mặt tiền (vòm, kính) với nội thất ấm và tiện ích đủ dùng trên từng tầng. Gia chủ cần phương án tương tự cho nhà phố cần cải tạo hoặc thiết kế mới tại Đà Nẵng có thể liên hệ Đảo Ngọc Plus để khảo sát và tư vấn.",
    ],
  },
  {
    slug: "nha-pho-phung-house-da-nang",
    title: "Nhà phố Phung's House Đà Nẵng",
    category: "Nhà phố",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/nha-pho-phung-house-da-nang.jpg",
    gallery: [
      "/images/projects/nha-pho-phung-house-da-nang.jpg",
      "/images/projects/nha-pho-phung-house-da-nang-mat-tien-goc-pho.jpg",
      "/images/projects/nha-pho-phung-house-da-nang-bep-phong-an.jpg",
      "/images/projects/nha-pho-phung-house-da-nang-phong-ngu-xam.jpg",
      "/images/projects/nha-pho-phung-house-da-nang-phong-ngu-tu-go.jpg",
      "/images/projects/nha-pho-phung-house-da-nang-phong-lam-viec.jpg",
    ],
    imageAlts: [
      "Mặt tiền nhà phố Phung's House Đà Nẵng với mái ngói, lam gỗ, cổng và hoa giấy, thiết kế Đảo Ngọc Plus",
      "Góc phố nhà Phung's House Đà Nẵng với mái hiên ngói, cổng gỗ và hàng rào bông gió",
      "Bếp và phòng ăn Phung's House Đà Nẵng với tủ gỗ, bàn tròn đá và giếng trời cây xanh",
      "Phòng ngủ Phung's House tông xám bê tông với giường bọc nỉ và rèm cửa sổ",
      "Phòng ngủ Phung's House Đà Nẵng với tủ áo gỗ và tường màu be ấm",
      "Phòng làm việc Phung's House với bàn học âm tường, kệ gỗ có đèn và đàn piano",
    ],
    seoTitle: "Nhà phố Phung's House Đà Nẵng",
    seoDescription:
      "Phung's House tại Đà Nẵng do Đảo Ngọc Plus thiết kế: mặt tiền mái ngói, hoa giấy, bếp phòng ăn, phòng ngủ và phòng làm việc. Xem ảnh công trình.",
    excerpt:
      "Phung's House là nhà phố tại Đà Nẵng kết hợp mái ngói, lam gỗ và cây xanh ngoài mặt tiền. Bên trong có bếp phòng ăn mở, phòng ngủ ấm và phòng làm việc tích hợp kệ gỗ.",
    body: [
      "Phung's House là nhà phố tại Đà Nẵng do Đảo Ngọc Plus thiết kế cho gia đình cần một ngôi nhà gọn mặt phố nhưng vẫn đủ thoáng và gần gũi thiên nhiên. Phương án giao giữa hình khối hiện đại với mái ngói, lam gỗ và các lớp cây trên ban công. Nội thất theo tông trung tính, gỗ ấm và ánh sáng vàng, phù hợp khí hậu ven biển.",
      "Bộ ảnh công trình gồm mặt tiền, không gian bếp — phòng ăn, hai phòng ngủ và phòng làm việc trên tầng. Mỗi khu vực được tách việc rõ: tiếp khách và sinh hoạt chung ở tầng dưới, nghỉ ngơi và làm việc tập trung ở tầng trên.",
      "1. Mặt tiền mái ngói, lam gỗ và hoa giấy — Mặt đứng dùng sơn kem, chia tầng bằng các mái hiên ngói đỏ nghiêng như nhà phố truyền thống miền Trung. Tầng hai có lam gỗ dọc che nắng cho cửa mở ra ban công. Cây xanh đặt sát mặt tiền, tán lá lớn làm mát và che bớt tầm nhìn từ đường phố.",
      "Cổng vào bằng gỗ sáng, nan đứng, kết hợp tấm panel có họa tiết vuông mở. Phía trên cổng là pergola gỗ phủ hoa giấy hồng, tạo điểm nhấn màu trên nền tường sáng. Bảng tên Phung's House đặt cạnh cổng, giữ tỉ lệ nhỏ gọn so với khối nhà. Vỉa hè rộng, cây cảnh hai bên và ánh sáng ban ngày rõ khối mái và chiều sâu ban công.",
      "Từ góc phố, công trình đọc được như một ống nhà phố ba tầng: tầng trệt kín bằng hàng rào, tầng giữa mở lam, tầng trên thu vào trong mái ngói và có thêm lớp cây trên sân mái. Đây là cách xử lý phổ biến tại Đà Nẵng khi lô đất hẹp nhưng gia chủ vẫn muốn cảm giác villa nhỏ giữa phố.",
      "2. Góc nhìn thứ hai: hàng rào bông gió và mái che cổng — Góc ảnh khác cho thấy tường rào bên phải dùng gạch bông gió hình sao, vừa lấy gió vừa tạo hoạ tiết. Lam gỗ trên tầng hai kéo dài đều nhịp, đồng bộ với cổng gỗ phía dưới. Hoa giấy tràn từ mái che xuống tường rào, nối liền xanh — hồng của mặt tiền.",
      "Mái ngói lặp lại theo từng tầng giúp mặt tiền có chiều sâu thay vì một mảng phẳng. Cây dừa và cây cảnh nền cho thấy bối cảnh khu phố xanh. Chi tiết này quan trọng khi thiết kế nhà phố Đà Nẵng: mặt tiền không chỉ đẹp trong ảnh render mà cần chịu nắng mưa và vẫn dễ bảo trì.",
      "3. Bếp mở và phòng ăn tròn bên giếng trời cây — Khu bếp dùng tủ dưới gỗ, tủ trên trắng và mặt đá sáng. Đèn hắt dưới tủ chiếu thẳng mặt bàn bếp. Một bên là tủ lạnh âm tường và lò nướng, bố trí thẳng hàng để đường đi gọn. Trần cao phẳng, đèn âm và ống gió được giấu trong trần.",
      "Phòng ăn đặt bàn tròn mặt đá trắng với sáu ghế bọc vải kem. Đèn chùm hình hoa lớn treo giữa bàn, là điểm nhấn trang trí duy nhất trong khu vực. Bên cạnh bếp là vách đá tự nhiên cao từ sàn đến trần, tạo ranh giới mềm sang khu cây.",
      "Giếng trời nhỏ trong nhà có cỏ nhân tạo, chậu cây và cây cao vươn lên tầng trên. Ánh sáng tự nhiên đi xuống bếp và phòng ăn, giảm bật đèn ban ngày. Trên tủ bếp có ô thờ gia tiên, tích hợp gọn trong tủ trắng — phù hợp thói quen gia đình Việt mà không chiếm hết tường. Sàn gạch lớn màu xám nhạt nối liền bếp, phòng ăn và phần khách phía bên phải.",
      "4. Phòng ngủ tông xám với tường bê tông và rèm cửa — Phòng ngủ chính dùng tường sau giường giả bê tông xám, đầu giường bọc nỉ xám và chăn ga be. Bốn tranh khung gỗ treo trên tường, chủ đề thiên nhiên và chữ truyền cảm hứng, giữ màu xanh — xám. Hai táp gỗ hai bên giường đồng bộ tông ấm.",
      "Cửa sổ lớn có rèm mỏng trắng và rèm xám đặc, điều chỉnh nắng chiều Đà Nẵng. Thảm tròn dệt sáng đặt dưới giường, tạo vùng mềm trên sàn gỗ. Đèn trần âm và đèn bàn vàng ấm. Không gian hướng đến nghỉ ngơi, ít đồ rời, dễ dọn dẹp.",
      "5. Phòng ngủ phụ: tường be và tủ áo gỗ cánh trượt — Phòng ngủ thứ hai chọn tường be ấm thay vì xám. Tủ áo gỗ sáng phủ một vách, tay nắm đen dọc. Giường thấp, gối xám và một gối caro đen trắng. Tranh lá xanh và ảnh phong cảnh treo phía trên giường.",
      "Cửa sổ có rèm sáo trắng, nhìn ra cây xanh. Thảm tròn cùng kiểu với phòng ngủ chính giúp hai phòng ngủ liên kết về ngôn ngữ thiết kế. Táp gỗ bên trái có đèn khối và đồng hồ nhỏ. Phòng phù hợp con hoặc khách ở dài ngày, vẫn đủ tủ và ánh sáng tự nhiên.",
      "6. Phòng làm việc tích hợp kệ gỗ, bàn học và piano — Tầng trên có phòng làm việc dùng toàn bộ một vách kệ gỗ âm tường, ô chia đều để sách, cây nhỏ và đồ trang trí. Đèn LED hắt dưới kệ chiếu bàn làm việc chữ L, đủ chỗ cho ba ghế và máy tính.",
      "Sàn gỗ xương cá màu ấm. Hai cửa gỗ phía sau dẫn sang phòng khác; gần cầu thang là lavabo nhỏ tiện dụng. Một góc đặt đàn piano điện và ghế đệm trắng, kệ treo phía trên. Không gian phục vụ làm việc tại nhà, học online và giải trí nhẹ mà không tách hẳn khỏi các phòng ngủ.",
      "Phung's House thể hiện hướng thiết kế nhà phố Đà Nẵng mà Đảo Ngọc Plus hay triển khai: mặt tiền có mái ngói và cây, bên trong thoáng nhờ giếng trời, nội thất gỗ — trắng — đá dễ bảo trì. Gia chủ cần phương án tương tự cho lô phố hẹp có thể liên hệ Đảo Ngọc Plus để được tư vấn khảo sát và dự toán sơ bộ.",
    ],
  },
  {
    slug: "nha-pho-van-cao-da-nang",
    title: "Nhà phố Văn Cao Đà Nẵng",
    category: "Nhà phố",
    location: "Văn Cao, Đà Nẵng",
    year: "2026",
    cover: "/images/projects/nha-pho-van-cao-da-nang.jpg",
    gallery: [
      "/images/projects/nha-pho-van-cao-da-nang.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-khach-cau-thang.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-khach-cua-kinh.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-khach-sofa.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-bep-phong-khach.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-bep-cau-thang.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-tu-kinh-cau-thang.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-khach-sofa-xam.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-ngu-da.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-ngu-cua-so.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-ngu-go.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-ngu-tu-ao.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-ngu-tivi.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-phong-tam.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-san-thuong.jpg",
      "/images/projects/nha-pho-van-cao-da-nang-san-thuong-cho-ngoi.jpg",
    ],
    imageAlts: [
      "Mặt tiền nhà phố Văn Cao Đà Nẵng ba tầng, tường trắng, ban công cây xanh và cầu thang ngoài, thiết kế Đảo Ngọc Plus",
      "Phòng khách nhà phố Văn Cao Đà Nẵng với cầu thang đá có đèn hắt, tivi và cửa kính lớn",
      "Phòng khách nhà phố Văn Cao nhìn ra cửa kính và cửa sắt, sofa nâu và bàn trà",
      "Sofa nâu đặt trước khối đá trắng trong phòng khách nhà phố Văn Cao Đà Nẵng",
      "Bếp liền phòng khách nhà phố Văn Cao với tủ xám, mặt đá và tường tivi",
      "Bếp nhà phố Văn Cao Đà Nẵng cạnh tủ lạnh và cầu thang, tủ bếp xám",
      "Tủ kính dưới cầu thang nhà phố Văn Cao, cạnh tủ lạnh và khu bếp",
      "Phòng khách tông xám nhà phố Văn Cao Đà Nẵng với sofa, tivi và cửa kính",
      "Phòng ngủ nhà phố Văn Cao với tường đá xám, tủ áo kính và cửa sổ có rèm sáo",
      "Phòng ngủ nhà phố Văn Cao Đà Nẵng nhìn ra cửa sổ, giường thấp và tủ kính",
      "Phòng ngủ nhà phố Văn Cao với đầu giường ốp gỗ sáng và tủ áo cánh kính",
      "Phòng ngủ nhà phố Văn Cao có tủ áo kính, giường và cửa sổ bên phải",
      "Phòng ngủ nhà phố Văn Cao Đà Nẵng với tivi gắn tường đá và kệ có đèn",
      "Phòng tắm nhà phố Văn Cao ốp đá xám, kệ đứng có đèn và sen cây màu đen",
      "Sân thượng nhà phố Văn Cao Đà Nẵng có mái lam gỗ, bàn ghế và bồn cây",
      "Chỗ ngồi trên sân thượng nhà phố Văn Cao với ghế sắt trắng và cây xanh",
    ],
    seoTitle: "Nhà phố Văn Cao Đà Nẵng",
    seoDescription:
      "Nhà phố Văn Cao tại Đà Nẵng do Đảo Ngọc Plus thiết kế, mặt tiền trắng, ban công cây xanh, phòng khách, bếp, phòng ngủ và sân thượng. Xem ảnh công trình.",
    excerpt:
      "Nhà phố Văn Cao tại Đà Nẵng có mặt tiền trắng, ban công cây xanh và nội thất đá, gỗ. Các phòng gồm phòng khách, bếp, phòng ngủ, phòng tắm và sân thượng.",
    body: [
      "Nhà phố Văn Cao Đà Nẵng là ngôi nhà ở do Đảo Ngọc Plus thiết kế tại khu Văn Cao, Đà Nẵng. Mặt tiền màu trắng, ban công có cây rủ và cầu thang ngoài dẫn lên sân thượng. Bên trong, các phòng dùng đá, gỗ, kính và ánh sáng ấm cho việc tiếp khách, nấu ăn và nghỉ ngơi.",
      "Bộ ảnh công trình cho thấy một nhà phố ba tầng. Tầng dưới mở ra phố bằng cửa kính và cổng sắt. Các tầng trên có cửa sổ lớn, ban công và khoảng mái.",
      "1. Mặt tiền ba tầng có ban công cây xanh và cầu thang ngoài — Mặt đứng dùng tông trắng, chia khối rõ giữa phần ở và khoảng cầu thang bên phải. Tầng trệt có mái che, cửa kính khung tối và cổng sắt đứng. Cửa sổ ngang bên trái đưa ánh sáng vào tầng dưới mà vẫn giữ sự riêng tư từ ngoài phố.",
      "Tầng hai có khung cửa lớn, ban công sắt và các dây cây xanh rủ xuống. Cây làm mềm mặt tiền và che bớt nắng chiều. Phía trên cùng là sân thượng có trần lam gỗ và cây xanh. Cầu thang xoắn ngoài nhà nối các tầng với khoảng mái, nên việc lên sân thượng không phải đi xuyên hết các phòng ở.",
      "Đèn tường giữ mặt tiền dễ nhận ra vào buổi tối. Tường rào thấp và hàng cây trước nhà tách lối đi bộ với phần sân. Từ phố, ngôi nhà đọc được ngay nhờ khối trắng, ban công xanh và ô cầu thang bên hông.",
      "2. Phòng khách tầng sinh hoạt mở ra cửa kính lớn — Phòng khách dùng sàn đá xám bóng, tường lam gỗ tối và khối đá trắng vân mây làm nền cho tivi. Sofa nâu đặt đối diện màn hình. Bàn trà thấp có ngăn hở, đủ chỗ để sách và đồ dùng nhỏ mà không chắn lối đi.",
      "Cửa kính lớn chiếm gần hết mặt tiền phòng khách. Bên ngoài có lớp cửa sắt đứng, vừa lấy sáng vừa giữ an toàn cho nhà phố. Trần có đèn ray và đèn hắt dọc kệ.",
      "Cầu thang nằm sát phòng khách. Bậc đá sáng có đèn vàng dưới mỗi bậc, lan can kính màu tối. Người ngồi trong phòng vẫn thấy lối lên tầng trên. Một góc khác cho thấy sofa đặt sát khối đá, cửa kính bên trái và hai cửa gỗ phía trong, giữ lối đi từ cửa chính vào nhà được thông.",
      "3. Bếp nằm cạnh phòng khách và gầm cầu thang — Ở khu sinh hoạt tông xám, bếp dùng tủ trên màu tối, tủ dưới xám và mặt đá sáng. Đèn hắt dưới tủ chiếu vào mặt bếp. Bồn rửa và bếp được đặt trên một dãy, để người nấu vẫn nhìn sang phòng khách.",
      "Tủ lạnh đứng cạnh cầu thang. Dưới bậc thang là tủ kính có đèn, dùng để cất chai và ly. Khoảng gầm cầu thang vốn dễ bỏ trống, ở đây thành chỗ chứa đồ nhìn từ phòng khách vẫn gọn.",
      "Phòng khách liền bếp dùng sofa xám, bàn trà thấp và sàn đá. Tivi gắn trên tường đá tối, hai bên có đèn hắt. Cửa kính bên trái đưa cây xanh vào tầm nhìn. Bếp và chỗ ngồi nằm cùng một tầng nên việc nấu ăn và tiếp khách không bị tách thành hai phòng kín.",
      "4. Phòng ngủ dùng đá, gỗ và tủ kính — Các phòng ngủ trong bộ ảnh có hai cách hoàn thiện. Phòng thứ nhất dùng tường đá xám sau giường, đầu giường bọc da nâu và chăn ga màu ghi. Cửa sổ có rèm sáo, nhìn ra cây xanh. Tủ áo cánh kính khung đen đặt sát tường, bên trong có đèn.",
      "Góc nhìn ra cửa sổ cho thấy giường đặt giữa lối đi và tủ kính. Tranh treo giữ mặt tường trắng bớt trống. Rèm sáo điều tiết nắng, phù hợp với nhà tại Đà Nẵng khi buổi chiều nắng gắt.",
      "Phòng ngủ khác dùng tường ốp gỗ sáng phía trên giường, phần dưới là đá tối. Tủ kính vẫn đặt cạnh giường. Hai phòng khác vật liệu đầu giường nhưng cùng cách dùng: giường thấp, tủ kính, cửa sổ lớn và ít đồ rời.",
      "Một phòng ngủ có tivi gắn trên tường đá, phía trên là tủ gỗ và đèn hắt. Kệ đứng bên phải có đèn và vài cuốn sách. Tivi gắn tường giữ mặt sàn trống, lối đi quanh giường không bị bàn kệ chắn.",
      "5. Phòng tắm ốp đá xám, có kệ đứng và sen cây — Phòng tắm dùng đá xám vân lớn từ tường xuống nền. Cột kệ âm tường có đèn, đặt khăn, cây nhỏ và đồ dùng tắm. Sen cây màu đen gắn trên tường. Cửa gỗ giữ phòng tắm kín khi sử dụng.",
      "Đá xám dễ lau. Kệ âm tường giảm nhu cầu đặt kệ rời, phù hợp với phòng tắm nhà phố. Đèn âm và đèn trong kệ đủ sáng cho việc tắm buổi tối.",
      "6. Sân thượng có mái lam, chỗ ngồi và cây xanh — Sân thượng lát gạch xám, có mái lam gỗ và đèn âm. Một phía là ghế xây, phía còn lại là bồn cây. Bàn tròn và ghế sắt trắng tạo chỗ ngồi ngoài trời, nhìn ra cây xanh và các khối nhà xung quanh.",
      "Mái lam che nắng trực tiếp nhưng vẫn để gió đi qua. Cây trong bồn giúp sân bớt nóng vào buổi trưa. Với nhà phố tại Đà Nẵng, sân thượng là chỗ ngồi buổi tối. Cầu thang ngoài trên mặt tiền cho thấy khoảng mái này là một phần sinh hoạt của nhà.",
      "Nhà phố Văn Cao Đà Nẵng cho thấy cách Đảo Ngọc Plus xử lý một ngôi nhà phố từ mặt tiền đến các phòng bên trong. Mặt đứng có ban công xanh và lối lên mái. Phòng khách, bếp, phòng ngủ, phòng tắm và sân thượng mỗi chỗ một việc. Gia chủ cần phương án tương tự có thể xem thêm các dự án khác của Đảo Ngọc Plus tại Đà Nẵng.",
    ],
  },
  {
    slug: "shophouse-fpt-da-nang",
    title: "ShopHouse FPT Đà Nẵng",
    category: "Nhà phố, shophouse",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/shophouse-fpt-da-nang.jpg",
    gallery: [
      "/images/projects/shophouse-fpt-da-nang.jpg",
      "/images/projects/shophouse-fpt-da-nang-phong-khach.jpg",
      "/images/projects/shophouse-fpt-da-nang-khach-lavabo.jpg",
      "/images/projects/shophouse-fpt-da-nang-vach-go-lavabo.jpg",
      "/images/projects/shophouse-fpt-da-nang-loi-lavabo.jpg",
      "/images/projects/shophouse-fpt-da-nang-phong-tho.jpg",
      "/images/projects/shophouse-fpt-da-nang-phong-ngu.jpg",
      "/images/projects/shophouse-fpt-da-nang-phong-ngu-cua-so.jpg",
      "/images/projects/shophouse-fpt-da-nang-phong-tam.jpg",
      "/images/projects/shophouse-fpt-da-nang-phong-tam-sen.jpg",
      "/images/projects/shophouse-fpt-da-nang-khu-sen.jpg",
      "/images/projects/shophouse-fpt-da-nang-khu-giat.jpg",
    ],
    imageAlts: [
      "Mặt tiền ShopHouse FPT Đà Nẵng ba tầng, ốp đá sáng, ban công kính và lam gỗ, thiết kế Đảo Ngọc Plus",
      "Phòng khách ShopHouse FPT Đà Nẵng với tivi, kệ treo tường và vách lam gỗ",
      "Phòng khách ShopHouse FPT nhìn sang khu lavabo qua ô cửa bo góc",
      "Vách lam gỗ và khu lavabo đá trong ShopHouse FPT Đà Nẵng",
      "Lối vào khu lavabo ShopHouse FPT với khung gỗ bo góc và bồn rửa nổi",
      "Phòng thờ ShopHouse FPT Đà Nẵng với vách gỗ hoa văn, bàn thờ và hai cây cảnh",
      "Phòng ngủ ShopHouse FPT với tủ áo, kệ sách, giường và bàn trang điểm cạnh cửa sổ",
      "Phòng ngủ ShopHouse FPT Đà Nẵng nhìn ra cửa sổ lớn, đầu giường ốp lam gỗ",
      "Phòng tắm ShopHouse FPT với bồn cầu trắng, vách kính và sen đen",
      "Phòng tắm ShopHouse FPT ốp gạch sáng, có vách kính và sen cây màu đen",
      "Khu tắm đứng ShopHouse FPT với sen mưa đen và nền gạch terrazzo",
      "Khu giặt ShopHouse FPT Đà Nẵng với máy giặt chồng, tủ gỗ và bồn rửa",
    ],
    seoTitle: "ShopHouse FPT Đà Nẵng, thiết kế nhà phố",
    seoDescription:
      "ShopHouse FPT tại Đà Nẵng do Đảo Ngọc Plus thiết kế, với mặt tiền đá sáng, phòng khách gỗ lam, phòng thờ, phòng ngủ và khu giặt. Xem hình ảnh công trình.",
    excerpt:
      "ShopHouse FPT là nhà phố tại Đà Nẵng. Mặt tiền đá sáng đi cùng nội thất gỗ và màu be, từ phòng khách, phòng thờ đến phòng ngủ và khu giặt.",
    body: [
      "ShopHouse FPT Đà Nẵng được Đảo Ngọc Plus thiết kế theo hướng nhà phố hiện đại. Mặt tiền gọn, bên trong dùng gỗ, đá sáng và màu be để các phòng ở vừa đủ sáng, vừa dễ dùng hằng ngày.",
      "1. Mặt tiền ba tầng, lấy sáng và có ban công — Công trình cao ba tầng, mặt đứng ốp đá màu sáng. Tầng trệt mở bằng cửa kính. Các tầng trên có cửa sổ lớn, ban công kính và các thanh gỗ đứng. Tầng trên cùng có khoảng ban công trần gỗ và cây xanh, làm mềm khối nhà khi nhìn từ phố.",
      "Cách chia mặt tiền giúp nhà nhận ra được trong dãy nhà phố, đồng thời vẫn giữ nhịp cửa sổ đều với các nhà bên cạnh.",
      "2. Phòng khách gắn với khu lavabo — Phòng khách dùng tường be, sàn gỗ sáng và một mảng lam gỗ làm điểm nhấn. Tivi gắn trên kệ treo tường, phía dưới có đèn hắt. Bên cạnh là tranh đường nét và một chậu cây nhỏ.",
      "Từ phòng khách có ô cửa bo góc nhìn sang khu lavabo. Lavabo dùng mặt đá sáng, tủ gỗ và vòi đen. Khung gỗ bo góc tách khu rửa tay khỏi chỗ ngồi mà không cần đóng kín.",
      "3. Phòng thờ riêng, vật liệu gỗ — Phòng thờ nằm trong một không gian hẹp, hai bên tường có khung trang trí. Mặt sau là vách gỗ hoa văn. Bàn thờ, ghế dài và hai chậu cây được đặt cân đối, đủ chỗ thắp hương và giữ không khí trang nghiêm.",
      "4. Phòng ngủ có chỗ để đồ và góc trang điểm — Phòng ngủ dùng đầu giường ốp lam gỗ, hai tranh treo và giường thấp. Một bên là tủ áo kết hợp kệ sách. Bên kia là bàn trang điểm, gương tròn và cửa sổ lớn có rèm. Cách bố trí này giữ lối đi quanh giường và đưa ánh sáng vào phòng.",
      "5. Phòng tắm và khu giặt dễ lau chùi — Phòng tắm ốp gạch sáng, nền terrazzo, sen cây màu đen và vách kính. Bồn cầu đặt tách khỏi khu tắm đứng. Khu giặt có máy giặt và máy sấy chồng lên nhau, tủ gỗ sát trần, bồn rửa và chỗ treo đồ. Cửa sổ và chậu cây bên cạnh giúp khu này thoáng hơn.",
      "ShopHouse FPT Đà Nẵng cho thấy một nhà phố có thể vừa ở, vừa giữ các phòng sinh hoạt rõ việc: tiếp khách, thờ cúng, ngủ, tắm và giặt đồ. Gia chủ cần phương án nhà phố tương tự có thể xem thêm các dự án khác của Đảo Ngọc Plus tại Đà Nẵng.",
    ],
  },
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
      "Nội thất biệt thự Marina tại Đà Nẵng, phòng ngủ có lò sưởi và ghế thư giãn do Đảo Ngọc Plus thiết kế",
      "Phòng ngủ biệt thự Marina với vách gỗ sáng, bàn trang điểm đá và góc làm việc liền kề",
      "Sân vườn biệt thự Marina với sàn gỗ, ghế mây và cây xanh nhìn vào phòng khách",
      "Phòng làm việc biệt thự Marina với kệ trưng bày, bàn gỗ và ghế làm việc",
      "Phòng ngủ master biệt thự Marina tông kem, đầu giường bọc nỉ và đèn bàn thủy tinh",
      "Phòng ngủ biệt thự Marina mở ra ban công kính, tường gỗ và đèn thả",
      "Phòng ngủ biệt thự Marina với tranh trang trí, lò sưởi kính và ghế mây cạnh cửa sổ",
      "Phòng tắm biệt thự Marina ốp đá xám, có bồn tắm độc lập và vách kính khu sen",
    ],
    seoTitle: "Biệt thự Marina Đà Nẵng, thiết kế nội thất villa",
    seoDescription:
      "Biệt thự Marina tại Đà Nẵng do Đảo Ngọc Plus thiết kế nội thất, với phòng ngủ, sân vườn, phòng làm việc và phòng tắm đá. Xem hình ảnh công trình.",
    excerpt:
      "Biệt thự Marina là công trình villa tại Đà Nẵng. Nội thất dùng gỗ, đá và ánh sáng dịu để các phòng nghỉ ngơi riêng tư, ấm và thuận tiện khi ở lâu dài.",
    body: [
      "Biệt thự Marina được Đảo Ngọc Plus thiết kế nội thất theo hướng villa hiện đại. Đường nét gọn, vật liệu rõ và từng phòng có một công năng chính. Từ phòng ngủ đến sân vườn, không gian ưu tiên sự yên tĩnh và ánh sáng vừa đủ cho sinh hoạt tại Đà Nẵng.",
      "1. Phòng ngủ là nơi nghỉ ngơi chính — Các phòng ngủ dùng đầu giường bọc nỉ, chăn ga tông kem và nâu, cùng đèn bàn thủy tinh. Vách gỗ sáng kết hợp đá tối tạo chiều sâu nhưng vẫn giữ cảm giác ấm. Một số phòng có lò sưởi âm tường và ghế thư giãn, dùng để đọc sách vào buổi tối.",
      "Phòng mở ra ban công kính để đón ánh sáng tự nhiên. Rèm voan và rèm dày giúp điều tiết nắng miền Trung. Tủ và bàn trang điểm được đặt gọn để lối đi vẫn thông.",
      "2. Sân vườn nối trong nhà với khoảng ngoài trời — Sân lát gỗ, ghế mây và tiểu cảnh đá cùng cây xanh tạo chỗ nghỉ ngoài trời. Cửa kính lớn nhìn vào phòng khách, giúp villa thoáng và gắn với vườn trong sinh hoạt hằng ngày.",
      "3. Phòng làm việc tách khỏi khu ngủ — Phòng làm việc có kệ trưng bày gắn đèn, bàn gỗ và ghế làm việc. Mảng tường gỗ giữ không khí trang trọng mà không nặng nề, phù hợp khi làm việc tại nhà trong biệt thự.",
      "4. Phòng tắm đá, dễ lau chùi — Phòng tắm dùng đá xám vân lớn, bồn tắm độc lập và khu sen đứng sau vách kính. Ánh sáng âm trần và cửa sổ có rèm giữ sự riêng tư, đồng thời đủ sáng cho sinh hoạt.",
      "Với biệt thự Marina, thiết kế nội thất hướng đến việc dùng được mỗi ngày: phòng ngủ ấm, sân vườn thoáng, góc làm việc yên và phòng tắm hoàn thiện gọn. Gia chủ cần phương án tương tự có thể xem thêm các dự án biệt thự khác của Đảo Ngọc Plus tại Đà Nẵng.",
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
      "Mặt tiền Lê Hoàng Apartment tại Đà Nẵng, kiến trúc căn hộ boutique do Đảo Ngọc Plus thiết kế",
      "Mặt bằng 3D tầng căn hộ Lê Hoàng Apartment tại Đà Nẵng với bố cục studio",
      "Nội thất studio Lê Hoàng Apartment với giường, bếp và sofa tông gỗ sáng và xanh navy",
      "Phòng khách và bàn ăn tại Lê Hoàng Apartment Đà Nẵng, sofa kem và ghế xanh",
      "Bếp và bàn ăn căn A3 Lê Hoàng Apartment với tủ gỗ sáng và ghế navy",
      "Không gian khách liền bếp studio Lê Hoàng Apartment, vách lam gỗ và tivi treo tường",
      "Bếp gọn căn A1 Lê Hoàng Apartment tại Đà Nẵng, tủ gỗ, vòi đen và kệ mở",
      "Phòng ngủ căn A2 Lê Hoàng Apartment với tủ mây tre, giường xám và ánh sáng tự nhiên",
      "Phòng ngủ nền gỗ Lê Hoàng Apartment với giường thấp và vách lam gắn tivi",
      "Phòng tắm terrazzo be tại Lê Hoàng Apartment, sen mưa đen và bàn đá nổi",
      "Sân thượng có hồ bơi tại Lê Hoàng Apartment Đà Nẵng, sàn gỗ và chỗ thư giãn",
    ],
    seoTitle: "Lê Hoàng Apartment Đà Nẵng, thiết kế căn hộ studio",
    seoDescription:
      "Lê Hoàng Apartment tại Đà Nẵng do Đảo Ngọc Plus thiết kế, với mặt tiền boutique, căn studio tối ưu diện tích và sân thượng có hồ bơi.",
    excerpt:
      "Lê Hoàng Apartment là công trình căn hộ tại Đà Nẵng. Mặt tiền thanh lịch đi cùng nội thất studio gọn, tận dụng từng mét vuông cho việc ở hoặc cho thuê.",
    body: [
      "Lê Hoàng Apartment được Đảo Ngọc Plus thiết kế và triển khai theo hướng căn hộ boutique. Mặt phố được chăm từ bên ngoài, bên trong là các căn studio linh hoạt, dễ vận hành, phù hợp để ở hoặc khai thác cho thuê tại Đà Nẵng.",
      "1. Mặt tiền rõ khối và có khoảng xanh — Công trình dùng mặt tiền màu be, cửa kính khung đen và các chi tiết cong mang hơi hướng tân cổ điển hiện đại. Ban công nhỏ có cây xanh làm mềm khối nhà. Tầng trệt ốp đá chân tường và có cửa vòm ở lối vào. Phần mái có sân thượng mở.",
      "Tầng trệt và lối vào được xử lý để người ở nhận ra công trình ngay từ mặt phố, trong khi các tầng trên giữ nhịp cửa sổ đồng đều.",
      "2. Căn studio bố trí trên một mặt bằng mở — Mỗi căn tổ chức chỗ ngủ, chỗ ngồi, bếp và bàn ăn liền nhau trên nền gỗ sáng. Gam trắng, gỗ và xanh navy giúp không gian gọn và sáng.",
      "Tủ âm tường, bàn đa năng và vách lam gỗ chia khu ngủ mà không chắn tầm nhìn. Các căn A1, A2 và A3 được hoàn thiện đồng bộ ở bếp, phòng ngủ và vật liệu.",
      "3. Vật liệu gần gũi, dễ bảo trì — Tủ mây tre, sàn gỗ, đá mặt bếp và vải xanh navy tạo cảm giác ấm nhưng vẫn hiện đại. Phòng tắm dùng terrazzo màu be, sen mưa đen và bàn đá nổi, thuận tiện khi lau chùi.",
      "4. Sân thượng có hồ bơi — Sân thượng bố trí hồ bơi, sàn gỗ, chỗ ngồi và cây xanh. Khoảng này mở rộng sinh hoạt ra ngoài căn hộ và là tiện ích chung của dự án.",
      "Lê Hoàng Apartment cho thấy cách thiết kế căn hộ tại Đà Nẵng có thể đi cùng lúc từ mặt tiền, bên trong từng căn và tiện ích chung.",
    ],
  },
  {
    slug: "to-hieu-apartment",
    title: "Tô Hiệu Apartment",
    category: "Căn hộ, biệt thự",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/to-hieu-apartment-da-nang.jpg",
    gallery: [
      "/images/projects/to-hieu-apartment-da-nang.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-1.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-2.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-3.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-4.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-5.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-6.jpg",
      "/images/projects/to-hieu-apartment-da-nang-khong-gian-7.jpg",
    ],
    imageAlts: [
      "Tô Hiệu Apartment tại Đà Nẵng, ảnh đại diện công trình căn hộ do Đảo Ngọc Plus thực hiện",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 2",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 3",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 4",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 5",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 6",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 7",
      "Tô Hiệu Apartment tại Đà Nẵng, hình ảnh không gian công trình, ảnh 8",
    ],
    seoTitle: "Tô Hiệu Apartment Đà Nẵng, căn hộ có gác lửng",
    seoDescription:
      "Tô Hiệu Apartment tại Đà Nẵng do Đảo Ngọc Plus thiết kế, với mặt tiền trắng be, nội thất gỗ và gác lửng để tăng diện tích sử dụng.",
    excerpt:
      "Tô Hiệu Apartment là công trình căn hộ tại Đà Nẵng. Thiết kế dùng gác lửng để tăng chỗ sử dụng theo chiều cao, kết hợp gỗ và ánh sáng tự nhiên.",
    body: [
      "Tô Hiệu Apartment tại Đà Nẵng được Đảo Ngọc Plus thiết kế với mặt tiền hình khối vuông vức và gam trắng, be cùng nâu gỗ. Các ô cửa kính xếp theo nhịp đều, kết hợp đèn trang trí và mảng vật liệu làm điểm nhấn.",
      "1. Mặt tiền gọn và ấm — Bố cục mặt tiền giữ các đường ngang dọc rõ. Màu sáng làm nhà thanh, còn gỗ và đèn làm dịu tổng thể. Cách xử lý này phù hợp với căn hộ nằm trong khu ở, nơi mặt tiền cần gọn và dễ nhận ra.",
      "Cửa kính được đặt đều để lấy sáng và giữ nhịp cho cả mặt đứng. Đây là phần tạo ấn tượng đầu tiên của công trình.",
      "2. Gác lửng tăng diện tích theo chiều cao — Bên trong, thiết kế dùng gác lửng thay vì chỉ chia phòng trên một mặt sàn. Chỗ sinh hoạt, tiếp khách và nghỉ ngơi được nối với nhau, nên căn hộ có thêm chỗ dùng mà vẫn thoáng.",
      "Giải pháp này hợp với căn hộ có chiều cao đủ để bố trí tầng lửng, đồng thời vẫn giữ lối đi và ánh sáng cho khu bên dưới.",
      "3. Gỗ dùng xuyên suốt nội thất — Gỗ xuất hiện ở cầu thang, sàn, bàn ghế và chi tiết trang trí. Kết hợp với màu sáng và ánh sáng tự nhiên, không gian gần gũi và dễ ở. Mỗi mét vuông được tính để vừa đủ công năng, vừa giữ được sự thống nhất của vật liệu.",
      "Với Tô Hiệu Apartment, Đảo Ngọc Plus hướng đến một căn hộ dùng được lâu dài: mặt tiền rõ ràng, bên trong tận dụng chiều cao và nội thất gỗ đồng bộ.",
    ],
  },
  {
    slug: "villa-yen-khe",
    title: "Villa Yên Khê 2",
    category: "Nhà ở đô thị",
    location: "Đà Nẵng",
    year: "2026",
    cover: "/images/projects/villa-yen-khe-2-da-nang.jpg",
    gallery: [
      "/images/projects/villa-yen-khe-2-da-nang.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-1.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-2.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-3.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-4.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-5.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-6.jpg",
      "/images/projects/villa-yen-khe-2-da-nang-khong-gian-7.jpg",
    ],
    imageAlts: [
      "Villa Yên Khê 2 tại Đà Nẵng, ảnh đại diện biệt thự hiện đại do Đảo Ngọc Plus thực hiện",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 2",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 3",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 4",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 5",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 6",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 7",
      "Villa Yên Khê 2 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 8",
    ],
    seoTitle: "Villa Yên Khê 2 Đà Nẵng, thiết kế biệt thự hiện đại",
    seoDescription:
      "Villa Yên Khê 2 tại Đà Nẵng do Đảo Ngọc Plus thực hiện, với kiến trúc hiện đại, ban công nhiều cây xanh và không gian sống gắn với sân vườn.",
    excerpt:
      "Villa Yên Khê 2 là biệt thự hiện đại tại Đà Nẵng. Công trình dùng hình khối rõ, màu trắng xám và cây xanh trên ban công để gắn nhà với khoảng ngoài trời.",
    body: [
      "Villa Yên Khê 2 tại Đà Nẵng được Đảo Ngọc Plus thực hiện theo hướng biệt thự hiện đại. Thiết kế kết hợp thẩm mỹ bên ngoài với công năng ở và khoảng xanh quanh nhà.",
      "1. Kiến trúc hình khối rõ, mái có điểm nhấn — Tổng thể dùng hình khối mạnh, đường nét dứt khoát và hệ mái cách điệu. Màu trắng, xám và chi tiết gỗ tạo tương phản vừa phải, vẫn giữ cảm giác gần gũi.",
      "Cửa kính rộng giúp lấy ánh sáng tự nhiên và nối bên trong với cảnh quan. Ban công có cây xanh, một phần rủ xuống mặt tiền, làm mềm khối nhà.",
      "2. Cây xanh bố trí quanh nhà — Cây được đặt ở ban công, hàng rào và các khoảng quanh nhà. Cách bố trí này tăng bóng mát và làm lối đi quanh biệt thự dễ chịu hơn trong khí hậu Đà Nẵng.",
      "Ban công rộng và các khoảng mở giúp không gian thoáng. Cây xanh ở đây vừa là cảnh quan, vừa là lớp đệm giữa nhà và bên ngoài.",
      "3. Nội thất đi cùng kiến trúc và nhu cầu ở — Phần nội thất của biệt thự cần khớp với ánh sáng từ cửa kính, lối ra ban công và thói quen sinh hoạt của gia chủ. Khi thiết kế biệt thự tại Đà Nẵng, việc cân bằng kiến trúc, cảnh quan và chỗ dùng hằng ngày quan trọng hơn việc thêm chi tiết trang trí.",
      "Villa Yên Khê 2 là một ví dụ về biệt thự hiện đại có khoảng xanh đi cùng mặt tiền và sinh hoạt bên trong.",
    ],
  },
  {
    slug: "villa-son-thuy-dong",
    title: "Villa Sơn Thủy Đông",
    category: "Villa, biệt thự",
    location: "Đà Nẵng",
    year: "2025",
    cover: "/images/projects/villa-son-thuy-dong-da-nang.jpg",
    gallery: [
      "/images/projects/villa-son-thuy-dong-da-nang.jpg",
      "/images/projects/villa-son-thuy-dong-da-nang-khong-gian-1.jpg",
      "/images/projects/villa-son-thuy-dong-da-nang-khong-gian-2.jpg",
      "/images/projects/villa-son-thuy-dong-da-nang-khong-gian-3.jpg",
      "/images/projects/villa-son-thuy-dong-da-nang-khong-gian-4.jpg",
      "/images/projects/villa-son-thuy-dong-da-nang-khong-gian-5.jpg",
    ],
    imageAlts: [
      "Villa Sơn Thủy Đông tại Đà Nẵng, ảnh đại diện biệt thự do Đảo Ngọc Plus thực hiện",
      "Villa Sơn Thủy Đông tại Đà Nẵng, hình ảnh không gian công trình, ảnh 2",
      "Villa Sơn Thủy Đông tại Đà Nẵng, hình ảnh không gian công trình, ảnh 3",
      "Villa Sơn Thủy Đông tại Đà Nẵng, hình ảnh không gian công trình, ảnh 4",
      "Villa Sơn Thủy Đông tại Đà Nẵng, hình ảnh không gian công trình, ảnh 5",
      "Villa Sơn Thủy Đông tại Đà Nẵng, hình ảnh không gian công trình, ảnh 6",
    ],
    seoTitle: "Villa Sơn Thủy Đông Đà Nẵng, kiến trúc và nội thất",
    seoDescription:
      "Villa Sơn Thủy Đông tại Đà Nẵng do Đảo Ngọc Plus thực hiện, với mặt tiền nhiều tầng, lam trang trí, phòng khách đá và phòng ngủ tông sáng.",
    excerpt:
      "Villa Sơn Thủy Đông là biệt thự tại Đà Nẵng. Mặt tiền nhiều tầng dùng khối vuông và lam trang trí, bên trong có phòng khách đá và phòng ngủ tông nhẹ.",
    body: [
      "Tại Villa Sơn Thủy Đông ở Đà Nẵng, Đảo Ngọc Plus dùng ngôn ngữ kiến trúc hiện đại: hình khối rõ, màu trung tính và vật liệu hoàn thiện cao. Ngoại thất là nhà nhiều tầng, các mảng khối vuông và hệ lam chạy dọc mặt tiền.",
      "1. Mặt tiền nhiều tầng có khoảng xanh — Cây xanh được đặt ở các tầng, làm mềm kiến trúc và đưa khoảng xanh vào sinh hoạt hằng ngày. Lam trang trí vừa che nắng, vừa tạo nhịp cho mặt đứng.",
      "Khối nhà thanh vì các tầng được xếp theo chiều đứng, trong khi cây xanh làm giảm cảm giác cứng của mảng tường lớn.",
      "2. Phòng khách dùng đá và màu tương phản — Phòng khách kết hợp đá vân, gam đen trắng và ánh sáng được bố trí theo từng vùng. Tổng thể hiện đại, có chiều sâu, nhưng vẫn giữ lối đi và chỗ ngồi rõ ràng.",
      "Ánh sáng ở phòng khách không chỉ để đủ sáng. Đèn được đặt để làm nổi mặt đá và tách khu tiếp khách với các khu còn lại.",
      "3. Phòng ngủ tông nhẹ, nội thất gọn — Phòng ngủ dùng màu nhẹ, nội thất tối giản, tủ kính và đèn LED trang trí. Cách xử lý ánh sáng hướng đến việc nghỉ ngơi, với ít đồ rời chắn lối.",
      "Villa Sơn Thủy Đông được hoàn thiện theo hướng chỉn chu ở đường nét, cân bằng giữa vẻ ngoài và công năng từng phòng. Đảo Ngọc Plus theo công trình từ bản vẽ đến lúc bàn giao.",
    ],
  },
  {
    slug: "villa-my-khe-7",
    title: "Villa Mỹ Khê 7",
    category: "Villa, biệt thự",
    location: "Đà Nẵng",
    year: "2025",
    cover: "/images/projects/villa-my-khe-7-da-nang.jpg",
    gallery: [
      "/images/projects/villa-my-khe-7-da-nang.jpg",
      "/images/projects/villa-my-khe-7-da-nang-khong-gian-1.jpg",
      "/images/projects/villa-my-khe-7-da-nang-khong-gian-2.jpg",
      "/images/projects/villa-my-khe-7-da-nang-khong-gian-3.jpg",
      "/images/projects/villa-my-khe-7-da-nang-khong-gian-4.jpg",
      "/images/projects/villa-my-khe-7-da-nang-khong-gian-5.jpg",
      "/images/projects/villa-my-khe-7-da-nang-khong-gian-6.jpg",
    ],
    imageAlts: [
      "Villa Mỹ Khê 7 tại Đà Nẵng, ảnh đại diện biệt thự hiện đại do Đảo Ngọc Plus thực hiện",
      "Villa Mỹ Khê 7 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 2",
      "Villa Mỹ Khê 7 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 3",
      "Villa Mỹ Khê 7 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 4",
      "Villa Mỹ Khê 7 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 5",
      "Villa Mỹ Khê 7 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 6",
      "Villa Mỹ Khê 7 tại Đà Nẵng, hình ảnh không gian công trình, ảnh 7",
    ],
    seoTitle: "Villa Mỹ Khê 7 Đà Nẵng, biệt thự hiện đại",
    seoDescription:
      "Villa Mỹ Khê 7 tại Đà Nẵng do Đảo Ngọc Plus thực hiện, với ban công kính, mái lam, khoảng xanh giữa các tầng và phòng khách mở sang bếp.",
    excerpt:
      "Villa Mỹ Khê 7 là biệt thự hiện đại tại Đà Nẵng. Công trình có ban công kính, mái lam, khoảng xanh giữa các tầng và phòng khách nối với bếp.",
    body: [
      "Villa Mỹ Khê 7 tại Đà Nẵng theo phong cách kiến trúc hiện đại, với hình khối vuông, đường nét khỏe và vật liệu được chọn có chủ đích. Ban công kính rộng, mái lam và khoảng xanh giữa các tầng làm mặt nhà thoáng hơn.",
      "1. Mặt tiền có trần gỗ và ánh sáng âm — Điểm nhấn mặt tiền là trần ốp gỗ với đèn LED âm, kết hợp mảng đá và màu trung tính. Khi đèn bật, mặt nhà ấm hơn nhưng vẫn giữ nét của kiến trúc hiện đại.",
      "Ban công kính giúp tầng trên có tầm nhìn ra ngoài, còn cây xanh xen giữa các tầng làm dịu các mảng tường lớn.",
      "2. Phòng khách mở sang bếp và bàn ăn — Phòng khách dùng gam trầm, gỗ, đá tự nhiên và sofa tông nâu. Thiết kế mở nối phòng khách với bếp và bàn ăn, để các thành viên dễ gặp nhau trong sinh hoạt thường ngày.",
      "Cách bố trí này phù hợp với biệt thự có nhu cầu tiếp khách và ăn uống trong cùng một khu, nhưng vẫn giữ được sự gọn của nội thất.",
      "3. Từng khu được tính theo việc sử dụng — Ngoài thẩm mỹ, các khu trong nhà được bố trí để đi lại thoáng và đủ chỗ dùng. Villa Mỹ Khê 7 là công trình Đảo Ngọc Plus theo đuổi sự thống nhất từ mặt tiền đến nội thất.",
      "Gia chủ quan tâm thiết kế biệt thự tại Đà Nẵng có thể xem thêm các dự án villa khác trong mục dự án.",
    ],
  },
];

export type Insight = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  seoTitle?: string;
  seoDescription?: string;
  image: string;
  imageAlt?: string;
  /** Ảnh chèn sau đoạn body theo chỉ số (0-based) */
  inlineImages?: { after: number; src: string; alt: string }[];
  body: string[];
};

export const insights: Insight[] = [
  {
    slug: "thiet-ke-shophouse-da-nang",
    category: "Góc chuyên môn",
    title:
      "Thiết kế shophouse Đà Nẵng: tầng trệt kinh doanh và tầng trên ở",
    seoTitle: "Thiết kế shophouse Đà Nẵng",
    summary:
      "Thiết kế shophouse tại Đà Nẵng cần tách lối kinh doanh và lối ở, mặt tiền kính an toàn, thông gió tầng trệt và hồ sơ phù hợp quy định.",
    seoDescription:
      "Thiết kế shophouse Đà Nẵng: mặt tiền, chia tầng, lối vào riêng, thông gió tầng trệt và phòng ngủ phía trên. Việc gia chủ nên chốt trước khi thi công.",
    image: "/images/insights/thiet-ke-shophouse-da-nang.jpg",
    imageAlt:
      "Mặt tiền shophouse FPT Đà Nẵng ba tầng, đá sáng, lam gỗ và ban công kính",
    inlineImages: [
      {
        after: 7,
        src: "/images/insights/tang-tret-shophouse-kinh-doanh-da-nang.jpg",
        alt: "Tầng trệt shophouse mở cửa kính lớn, phía trong cầu thang lên khu ở các tầng trên",
      },
      {
        after: 9,
        src: "/images/insights/phong-khach-shophouse-da-nang.jpg",
        alt: "Phòng khách tầng trên shophouse Đà Nẵng với tivi, kệ gỗ và vách lam",
      },
      {
        after: 11,
        src: "/images/insights/loi-vao-rieng-shophouse-da-nang.jpg",
        alt: "Lối từ phòng khách shophouse sang khu lavabo và phòng chức năng, tách luồng khách",
      },
      {
        after: 13,
        src: "/images/insights/phong-tho-shophouse-da-nang.jpg",
        alt: "Phòng thờ nhà shophouse Đà Nẵng gọn, tường gỗ và bàn thờ",
      },
      {
        after: 15,
        src: "/images/insights/phong-tam-shophouse-da-nang.jpg",
        alt: "Phòng tắm shophouse có sen và cửa sổ lấy sáng, ốp đá sáng",
      },
    ],
    body: [
      "Thiết kế shophouse tại Đà Nẵng là bài toán nhà phố vừa kinh doanh vừa ở. Tầng trệt mở ra đường để bán hàng, tiếp khách hoặc văn phòng nhỏ; các tầng trên là sinh hoạt gia đình. Nếu không tách lối đi, thông gió và âm thanh, việc bán hàng sẽ ảnh hưởng giấc ngủ và quyền riêng tư. Nếu mặt tiền toàn kính mà không có cửa phụ và kho bãi, an ninh và vận hành cũng khó.",
      "Bài này nói về shophouse nhà phố (không phải căn shophouse trong khu đô thị thương mại quy hoạch riêng): cách chia tầng, mặt tiền, lối vào, phòng chức năng và chuẩn bị thi công. Dự án ShopHouse FPT Đà Nẵng trên website minh họa một phương án ba tầng tầng trệt mở, tầng trên ở.",
      "1. Chốt mô hình kinh doanh trước khi vẽ — Gia chủ cần rõ tầng trệt bán gì: thực phẩm, quán nhỏ, showroom hay văn phòng. Mỗi loại cần mặt bằng, điện nước và mùi khác nhau. Quán ăn cần bếp, thoát mùi và cống dầu mỡ; showroom cần không gian mở và đèn trưng bày.",
      "Ghi số người ở, số phòng ngủ và giờ hoạt động kinh doanh. Shophouse mở ban ngày khác quán mở tới khuya. Yêu cầu này quyết định cách chống ồn và cách chia phòng ngủ tầng trên.",
      "2. Tách lối khách và lối ở — Tầng trệt nên có cửa chính cho khách và một lối riêng lên nhà (cầu thang trong hoặc cửa hông). Dùng chung một cửa khiến khách và đồ hàng đi qua khu sinh hoạt. Cầu thang đặt sau khối kinh doanh hoặc sát vách trong giúp lên tầng ở không đi qua quầy.",
      "Nếu lô hẹp, có thể dùng cửa phụ có khóa hoặc tầng hai làm sảnh vào nhà. Phương án phải vẽ trên mặt bằng, không chỉ cam kết miệng khi thi công.",
      "3. Mặt tiền kính, an ninh và che nắng — Shophouse Đà Nẵng thường dùng cửa kính lớn để trưng bày. Cần cổng cuốn hoặc cửa sắt đứng bên trong để khóa ngoài giờ. Kính hướng nắng gắt cần mái hiên, lam hoặc phim chống nóng để tầng trệt không bị nóng bán hàng.",
      "Ban công tầng hai trở lên vẫn cần lan an và thoát nước. Mặt tiền nhà nằm trong dãy phố nên cao độ cửa và nhịp cửa sổ nên hài hòa hàng xóm.",
      "4. Tầng trệt: điện tải, kho và vệ sinh công cộng — Kinh doanh cần điện đủ công suất cho máy lạnh, tủ đông, bảng hiệu. Nên dự trù ổ cắm và tuyến điện riêng cho thiết bị lớn. Kho nhỏ để hàng nên nằm cuối lô hoặc dưới cầu thang, không chắn lối thoát.",
      "Nhà vệ sinh cho khách đặt gần khu bán, tách khu bếp và khu ăn gia đình nếu có. Sàn tầng trệt cao hơn vỉa hè một bậc để hạn chế nước mưa tràn vào.",
      "5. Tầng trên: phòng khách, ngủ và phòng thờ — Các tầng trên là không gian yên. Phòng khách có thể là nơi gia đình sinh hoạt ban ngày khi tầng trệt bận. Vách lam gỗ, kệ tivi và sofa gọn phù hợp nhà ống.",
      "Phòng thờ nên yên, gần phòng ngủ hoặc đầu cầu thang, không đối diện cửa chính kinh doanh. Diện tích nhỏ vẫn có thể làm gọn bằng tủ và vách gỗ. Phòng ngủ cần cửa sổ và kính cách âm nếu đường phố ồn.",
      "6. Phòng tắm, giặt và thông gió — Nhà ở phía trên cần đủ phòng tắm theo số người. Ống nước nên xếp gần nhau theo chiều đọc để dễ bảo trì. Phòng tắm có cửa sổ hoặc giếng trời nhỏ giúp khô khu vệ sinh — quan trọng ở Đà Nẵng.",
      "Khu giặt có thể đặt sân thượng hoặc tầng kỹ thuật, có thoát nước và ống thoát máy giặt. Tránh đặt giặt phơi trước mặt tiền kinh doanh.",
      "7. Chống thấm, PCCC và xin phép — Shophouse vừa ở vừa kinh doanh thường phải đúng quy định sử dụng đất và phòng cháy. Cửa thoát hiểm, lối đi và vật liệu lan cháy cần được tư vấn khi thiết kế. Mái, ban công và sàn vệ sinh phải chống thấm đúng quy trình.",
      "Hồ sơ xin phép phải khớp mặt bằng thi công: số tầng, công năng tầng trệt và cửa mở. Thay đổi sau khi cấp phép có thể bị yêu cầu chỉnh lại.",
      "8. Thi công và vận hành sau bàn giao — Khi thi công, nên hoàn thành phần thô và chống thấm trước khi lắp kính mặt tiền. Lắp cửa kính sớm dễ vỡ và khó làm mái. Gia chủ nên có lịch bảo trì: thoát nước tầng trệt, vệ sinh cống mỡ, kiểm tra khóa cửa.",
      "Thiết kế shophouse Đà Nẵng hiệu quả khi mặt bằng đặt lối và công năng trước mặt tiền đẹp: tách kinh doanh và ở, mặt tiền vừa sáng vừa an toàn, tầng trên đủ yên cho gia đình. Đảo Ngọc Plus thiết kế và thi công nhà phố kết hợp kinh doanh tại Đà Nẵng; xem thêm dự án ShopHouse FPT và bài thiết kế nhà phố Đà Nẵng. Chuẩn bị loại hình kinh doanh, giờ mở cửa và số phòng ngủ trước buổi tư vấn.",
    ],
  },
  {
    slug: "cai-tao-nha-pho-da-nang",
    category: "Góc chuyên môn",
    title:
      "Cải tạo nhà phố tại Đà Nẵng: khảo sát, thứ tự thi công và chi phí",
    seoTitle: "Cải tạo nhà phố tại Đà Nẵng",
    summary:
      "Cải tạo nhà phố tại Đà Nẵng cần khảo sát kết cấu, kế hoạch ở tạm, chống thấm và hồ sơ rõ trước khi đục tường. Xem thứ tự thi công và các khoản dễ phát sinh.",
    seoDescription:
      "Cải tạo nhà phố tại Đà Nẵng: khảo sát hiện trạng, tháo dỡ, gia cố, thông gió, chống thấm và hoàn thiện. Thứ tự thi công và chi phí gia chủ nên chốt trước.",
    image: "/images/insights/cai-tao-nha-pho-da-nang.jpg",
    imageAlt:
      "Mặt tiền nhà phố tại Đà Nẵng trước và sau hướng cải tạo, ban công và tường trắng",
    inlineImages: [
      {
        after: 7,
        src: "/images/insights/khao-sat-cai-tao-nha-pho-da-nang.jpg",
        alt: "Khảo sát hiện trạng và trao đổi hồ sơ trước khi cải tạo nhà phố tại Đà Nẵng",
      },
      {
        after: 9,
        src: "/images/insights/thi-cong-cai-tao-nha-pho-da-nang.jpg",
        alt: "Thi công cải tạo nhà phố tại Đà Nẵng với giàn giáo và đội thợ trên hiện trường",
      },
      {
        after: 11,
        src: "/images/insights/mo-mat-bang-cai-tao-nha-pho-da-nang.jpg",
        alt: "Mở giếng trời và cầu thang khi cải tạo nhà phố, lấy sáng vào giữa nhà ống",
      },
      {
        after: 13,
        src: "/images/insights/chong-tham-cai-tao-nha-pho-da-nang.jpg",
        alt: "Sân thượng nhà phố sau cải tạo với chống thấm, mái che và thoát nước tại Đà Nẵng",
      },
      {
        after: 15,
        src: "/images/insights/hoan-thien-sau-cai-tao-nha-pho-da-nang.jpg",
        alt: "Bếp và phòng ăn nhà phố hoàn thiện sau cải tạo với tủ gỗ và giếng trời cây xanh",
      },
    ],
    body: [
      "Cải tạo nhà phố tại Đà Nẵng khác xây mới: gia chủ giữ khung nhà cũ, thay đổi mặt bằng, điện nước và hoàn thiện trong khi vẫn lo chuyện ở hoặc kinh doanh. Nhà ống sát hàng xóm, nền có thể yếu, mái và sân thượng đã từng thấm — nếu đục tường mà chưa khảo sát kết cấu và chưa có thứ tự thi công, chi phí và thời gian thường vượt dự kiến.",
      "Bài này nói về cách tiếp cận cải tạo nhà phố: chốt mục tiêu, khảo sát, tháo dỡ an toàn, mở mặt bằng, chống thấm cho khí hậu miền Trung và nghiệm thu bàn giao. Phạm vi chi phí xây dựng trọn gói được tách trong bài chi phí xây nhà trọn gói tại Đà Nẵng.",
      "1. Khi nào nên cải tạo thay vì xây mới — Cải tạo hợp khi khung bê tông còn tốt, lộ giới và quy hoạch cho phép giữ tầng số, hoặc ngân sách không đủ đập xây lại. Nếu tường nghiêng, cột nứt sâu, móng sụt hoặc nhà quá cũ so với nhu cầu an toàn cháy nổ, kiến trúc sư kết cấu có thể khuyên xây mới sẽ rẻ và an toàn hơn về lâu dài.",
      "Gia chủ nên liệt kê rõ: muốn đổi mặt bằng thế nào, thêm phòng hay chỉ hoàn thiện lại, có nâng tầng hay mở sân thượng không, và tầng trệt có kinh doanh không. Câu trả lời quyết định phần nào được đục, phần nào phải gia cố.",
      "2. Khảo sát hiện trạng trước khi ký hợp đồng — Khảo sát gồm đo thực tế, chụp ảnh hiện trường, kiểm tra kết cấu (cột, dầm, sàn), vị trí ống cũ, thoát nước và điểm thấm. Với nhà phố Đà Nẵng, cần xem mái, sân thượng, ban công và phòng tắm — nơi mưa gió và nắng tác động nhiều nhất.",
      "Nên hỏi đơn vị thi công có xử lý giấy phép cải tạo hay không, ai chịu trách nhiệm kỹ thuật và cách báo phát sinh. Hợp đồng tốt ghi rõ hạng mục bao gồm, hạng mục tách riêng và mức hoàn thiện vật liệu.",
      "3. Kế hoạch ở tạm và bảo vệ hàng xóm — Cải tạo nhà phố ít khi “đóng cửa một tháng là xong”. Nhiều gia đình ở lại một phần nhà hoặc thuê trọ gần đó. Cần chia pha: khu nào tháo trước, khu nào ở tạm, lối đi riêng cho đội thợ và chỗ để vật tư.",
      "Che chắn tường sát nhà bên, giảm bụi và rung khi đục. Thông báo hàng xóm lịch thi công phần nặng (đục sàn, ép cọc nếu có). Đà Nẵng mùa mưa kéo dài — lịch đục mái và chống thấm nên tránh ngày mưa lớn nếu có thể.",
      "4. Thứ tự thi công hợp lý — Thường theo trình tự: che chắn → tháo dỡ (trần, tường, ống cũ) → gia cố (nếu có) → thay điện nước âm tường → xử lý chống thấm mái/ban công → trát ốp → lắp cửa, thiết bị → sơn, nội thất. Đổi thứ tự, ví dụ sơn trước khi sửa mái, dễ phải làm lại.",
      "Pha thô và pha hoàn thiện nên nghiệm thu từng đợt. Ẩm trên tường phải khô trước khi sơn. Ống nước ngầm phải thử áp lực trước khi đóng tường.",
      "5. Mở mặt bằng, giếng trời và thông gió — Nhiều nhà phố cũ tối ở giữa. Cải tạo thường mở giếng trời nhỏ hoặc khoét cầu thang để ánh sáng và gió đi xuống. Việc này đục đến dầm sàn — bắt buộc có bản vẽ kết cấu, không tự ý khoét.",
      "Mở phòng khách ra ban công, đổi vị trí bếp hoặc gộp phòng ngủ đều ảnh hưởng ống thoát và tải sàn. Mặt bằng mới phải vẽ trước, thi công theo bản vẽ, tránh “làm tới đâu tính tới đó”.",
      "6. Chống thấm và vật liệu ngoài trời — Cải tạo mà không xử lý thấm là lãng phí. Mái, sân thượng, cổ ống, ban công và phòng tắm cần lớp chống thấm đúng quy trình, có nghiệm thu ngấm nước nếu cần. Nền sân thượng phải có độ dốc về phễu.",
      "Vật liệu mặt tiền nên chọn loại bền, dễ sửa cục bộ. Kính và khung nhôm cần chịu gió. Nhà gần biển Đà Nẵng nên tính muối biển với kim loại và sơn ngoại thất.",
      "7. Hoàn thiện và nội thất — Sau phần thô ổn, mới tới tủ bếp, tủ áo, sàn gỗ hoặc đá và đèn. Nội thất đặt hàng sớm nhưng lắp sau khi sơn xong và sàn đã bảo vệ. Bếp — phòng ăn — phòng khách nên thống nhất vật liệu và màu để không gian liền mạch.",
      "Cải tạo là dịp sửa cả đường điện âm, ổ cắm đủ dùng và chiếu sáng hắt — những thứ khó làm thêm khi đã hoàn thiện. Nếu làm nội thất trọn gói, nên cùng một đơn vị với kiến trúc để tủ và cột không vướng nhau.",
      "8. Chi phí và kiểm soát phát sinh — Chi phí cải tạo phụ thuộc mức đục đập, có gia cố hay không, và hạng mục hoàn thiện. Khoản hay phát sinh: phát hiện thép cột yếu, ống cống tắc phải đổi tuyến, thấm lan rộng phải bóc lớp cũ, nâng cấp vật liệu giữa chừng.",
      "Để kiểm soát, gia chủ nên: báo giá theo hạng mục, giữ % dự phòng hợp lý, mọi thay đổi phải có bảng bổ sung ký trước khi làm. Tham khảo thêm kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng khi so sánh đơn vị cải tạo.",
      "Cải tạo nhà phố tại Đà Nẵng thành công khi khảo sát đủ, thứ tự thi công rõ, chống thấm làm đúng pha và hồ sơ được cập nhật theo hiện trường. Đảo Ngọc Plus thực hiện cải tạo công trình, thiết kế lại mặt bằng và thi công trọn gói với một đầu mối. Nếu bạn có nhà phố cần nâng cấp, hãy chuẩn bị ảnh hiện trạng, sổ đỏ hoặc thông tin lô đất và danh sách việc muốn thay đổi để được tư vấn khảo sát.",
    ],
  },
  {
    slug: "thiet-ke-biet-thu-da-nang",
    category: "Góc chuyên môn",
    title: "Thiết kế biệt thự Đà Nẵng: mặt bằng, sân vườn và khí hậu",
    seoTitle: "Thiết kế biệt thự Đà Nẵng",
    summary:
      "Thiết kế biệt thự Đà Nẵng cần chốt mặt bằng, hướng nhà, mặt tiền, sân vườn và chống thấm trước khi thi công.",
    seoDescription:
      "Thiết kế biệt thự Đà Nẵng theo mặt bằng, ban công, phòng khách mở sân, chống thấm và hồ sơ thi công. Việc gia chủ nên chốt trước khi làm bản vẽ.",
    image: "/images/insights/thiet-ke-biet-thu-da-nang.jpg",
    imageAlt:
      "Mặt tiền biệt thự hiện đại tại Đà Nẵng với ban công kính, cây xanh và đèn hắt",
    inlineImages: [
      {
        after: 7,
        src: "/images/insights/ban-cong-cay-xanh-biet-thu-da-nang.jpg",
        alt: "Ban công biệt thự tại Đà Nẵng có cây xanh, kính và đèn hắt, che nắng cho phòng bên trong",
      },
      {
        after: 9,
        src: "/images/insights/mat-tien-biet-thu-da-nang.jpg",
        alt: "Mặt tiền biệt thự hiện đại tại Đà Nẵng với lam che nắng, ban công và cây trên từng tầng",
      },
      {
        after: 11,
        src: "/images/insights/phong-khach-thiet-ke-biet-thu-da-nang.jpg",
        alt: "Phòng khách biệt thự Đà Nẵng mở sang bếp, dùng gỗ, đá và ánh sáng hắt",
      },
      {
        after: 13,
        src: "/images/insights/san-vuon-biet-thu-da-nang.jpg",
        alt: "Sân vườn biệt thự tại Đà Nẵng với sàn gỗ, ghế thư giãn và cửa kính nhìn vào phòng khách",
      },
      {
        after: 15,
        src: "/images/insights/phong-ngu-biet-thu-da-nang.jpg",
        alt: "Phòng ngủ master biệt thự Đà Nẵng tông kem, đầu giường bọc vải và đèn bàn",
      },
    ],
    body: [
      "Thiết kế biệt thự Đà Nẵng phải bắt đầu từ lô đất và cách gia đình sẽ ở lâu dài. Biệt thự thường rộng hơn nhà phố, có sân, ban công hoặc hồ bơi, và nhiều phòng hơn. Nếu chỉ chọn hình khối đẹp mà chưa tính hướng nắng, chỗ để xe, kết nối sân vườn và hồ sơ xin phép, công trình dễ nóng, thấm hoặc phải sửa khi đã thi công.",
      "Bài này nói về kiến trúc biệt thự tại Đà Nẵng: chốt nhu cầu, mặt bằng, mặt tiền, sân vườn và hồ sơ thi công. Khác nhà phố hẹp theo chiều sâu, biệt thự cần cân bằng riêng tư, ánh sáng và khoảng xanh từ bản vẽ đầu.",
      "1. Chốt nhu cầu trước khi vẽ mặt bằng — Gia chủ nên ghi rõ số người ở, số phòng ngủ bắt buộc, nhu cầu phòng làm việc, và việc có hồ bơi hay sân BBQ hay không. Biệt thự để ở lâu dài khác biệt thự nghỉ dưỡng hoặc cho thuê. Mục đích khác nhau thì cách chia phòng cũng khác.",
      "Nên mang theo kích thước lô đất, hướng nhà, ảnh hiện trạng và quy định khu vực nếu có. Ngân sách tách phần thô, hoàn thiện, điện nước, sân vườn và nội thất. Hồ bơi, thang máy hay mái che sân lớn đều làm thay đổi dự toán.",
      "2. Mặt bằng và hướng nhà — Biệt thự tại Đà Nẵng thường dành tầng trệt cho phòng khách, bếp và khu tiếp khách. Phòng ngủ có thể nằm tầng trên hoặc tách một wing riêng. Khu bếp và sân trong nên thông gió tốt mà không để mùi lan khắp nhà.",
      "Hướng nhà ảnh hưởng nắng và gió. Phòng khách có thể hướng sân vườn, phòng ngủ chính nên yên hơn. Lối ô tô không nên cắt ngang sân. Lô đất dốc cần tính cao độ và thoát nước ngay trên mặt bằng.",
      "3. Mặt tiền, ban công và che nắng — Mặt tiền vừa thể hiện phong cách, vừa bảo vệ bên trong. Đà Nẵng có nắng gắt và mưa lớn. Cửa kính lớn cần lam, mái hiên hoặc ban công có mái che. Lam chỉ hiệu quả khi đặt đúng hướng nắng.",
      "Ban công cần thoát nước, lan can an toàn và chỗ đặt điều hòa. Cây trên ban công giảm nhiệt, nhưng chậu phải thoát nước để không thấm sàn. Vật liệu ngoài trời nên bền với mưa và muối biển nếu nhà gần ven biển.",
      "Villa Sơn Thủy Đông tại Đà Nẵng là ví dụ mặt tiền nhiều tầng có lam, ban công và cây trên từng tầng. Xem công trình thật giúp hình dung cách chia khối rõ hơn bản vẽ.",
      "4. Phòng khách, bếp và kết nối sân — Phòng khách biệt thự thường rộng hơn nhà phố và có thể mở sang bếp, bàn ăn hoặc sân trong qua cửa kính. Cách này đưa cây xanh vào tầm nhìn và giúp sinh hoạt ban ngày gọn trong một khu.",
      "Bếp gần trục thông gió, đủ tủ và mặt bếp. Phòng ăn có thể nằm giữa bếp và phòng khách. Nên giữ lối đi rõ từ cửa chính đến cầu thang, tránh sofa hay bàn ăn chắn hết trục di chuyển.",
      "Villa Mỹ Khê 7 có phòng khách mở sang bếp, dùng gỗ, đá và đèn hắt để các khu liền mạch nhưng vẫn phân tầng. Đó là hướng thường gặp với biệt thự hiện đại tại Đà Nẵng.",
      "5. Sân vườn, sân thượng và hồ bơi — Sân vườn là điểm khác biệt so với nhà phố. Có thể là chỗ chơi, BBQ, bể bơi hoặc tiểu cảnh. Nên tách khu khô và ướt, có lối đi lát đá hoặc gỗ.",
      "Hồ bơi nếu có phải tính bể, máy lọc và chống thấm từ lúc lên mặt bằng. Sân thượng cần mái che một phần, lan can đủ cao và độ dốc thoát nước trên bản vẽ.",
      "Biệt thự Marina có sân vườn lát gỗ, ghế thư giãn và cây xanh nối phòng khách qua cửa kính. Khoảng ngoài trời như vậy tạo chỗ nghỉ mà không cần ra xa nhà.",
      "6. Phòng ngủ và khu riêng tư — Phòng ngủ chính thường có phòng tắm kèm. Khu khách nên cách xa khu ngủ. Phòng con hoặc phòng khách có thể gom một wing để dễ quản lý tiếng ồn.",
      "Phòng tắm master cần thông gió và chống thấm kỹ. Nền chống trơn và vách kính tách khu tắm đứng nên có sớm trên bản vẽ. Tủ âm tường giữ diện tích phòng ngủ gọn.",
      "7. Chống thấm, thông gió và vật liệu — Mái, ban công, sân thượng, phòng tắm và chân tường ngoài đều dễ thấm tại Đà Nẵng. Chống thấm phải ghi trong hồ sơ và nghiệm thu từng giai đoạn.",
      "Vật liệu ngoại thất nên bền, dễ bảo trì. Kính và khung phải chịu gió. Thông gió qua cửa sổ đối diện giúp nhà mát hơn, giảm chạy điều hòa cả ngày.",
      "8. Hồ sơ thi công — Hồ sơ biệt thự gồm mặt bằng, mặt đứng, mặt cắt, kết cấu, điện nước và ghi chú vật liệu. Hồ sơ xin phép phải khớp số tầng, chiều cao và lùi lô đất.",
      "Trước khởi công, rà lại cầu thang, hồ bơi, cốt nền và điểm chống thấm. Khi chọn đơn vị thiết kế biệt thự tại Đà Nẵng, xem villa đã bàn giao và hỏi ai giám sát kỹ thuật khi xây.",
      "Villa Yên Khê 2, Biệt thự Marina và Villa Sơn Thủy Đông trên website minh họa mặt tiền, phòng khách, phòng ngủ và sân vườn. So với nhà phố, hãy đọc thêm bài thiết kế nhà phố Đà Nẵng để thấy khác biệt cách chia lô.",
      "Thiết kế biệt thự Đà Nẵng hiệu quả khi mặt bằng đi trước hình thức: chốt nhu cầu, bố trí phòng khách và sân, che nắng ở mặt tiền, chống thấm ở mái và ban công. Đảo Ngọc Plus thiết kế và xây dựng villa tại Đà Nẵng theo trình tự đó. Nếu bạn chuẩn bị làm biệt thự, hãy mang kích thước lô, hướng nhà, số phòng ngủ và ngân sách dự kiến để tư vấn đi vào từng hạng mục.",
    ],
  },
  {
    slug: "thiet-ke-nha-pho-da-nang",
    category: "Góc chuyên môn",
    title: "Thiết kế nhà phố Đà Nẵng: mặt bằng, lấy sáng và khí hậu",
    seoTitle: "Thiết kế nhà phố Đà Nẵng",
    summary:
      "Thiết kế nhà phố Đà Nẵng cần chốt công năng, chia tầng, giếng trời và giải pháp chống nắng mưa trước khi thi công.",
    seoDescription:
      "Thiết kế nhà phố Đà Nẵng theo mặt bằng, chia tầng, lấy sáng, mặt tiền và chống thấm. Xem những việc gia chủ cần chốt trước khi làm hồ sơ thi công.",
    image: "/images/insights/thiet-ke-nha-pho-da-nang.jpg",
    imageAlt:
      "Mặt tiền nhà phố hiện đại tại Đà Nẵng với đá sáng, lam gỗ và ban công cây xanh",
    inlineImages: [
      {
        after: 7,
        src: "/images/insights/ban-cong-lam-chan-nang-nha-pho-da-nang.jpg",
        alt: "Ban công nhà phố có lam gỗ chắn nắng, lan can kính và chậu cây",
      },
      {
        after: 9,
        src: "/images/insights/gieng-troi-nha-pho-da-nang.jpg",
        alt: "Giếng trời và cầu thang giữa nhà phố, ánh sáng đi xuống các tầng",
      },
      {
        after: 11,
        src: "/images/insights/tang-tret-nha-pho-ket-hop-kinh-doanh.jpg",
        alt: "Tầng trệt nhà phố mở bằng cửa kính, phía trong có cầu thang lên các tầng ở",
      },
      {
        after: 13,
        src: "/images/insights/phong-khach-thiet-ke-nha-pho-da-nang.jpg",
        alt: "Phòng khách nhà phố sáng, cửa kính mở ra ban công và nội thất gỗ sáng",
      },
      {
        after: 15,
        src: "/images/insights/san-thuong-nha-pho-da-nang.jpg",
        alt: "Sân thượng nhà phố lát gạch sáng, có giàn che và bồn cây",
      },
    ],
    body: [
      "Thiết kế nhà phố Đà Nẵng phải bắt đầu từ lô đất thật. Mặt tiền thường hẹp, chiều sâu lớn, nhà xây sát hai bên, ánh sáng chủ yếu vào từ phía trước, phía sau hoặc khoảng mở giữa nhà. Nếu chỉ chọn mặt tiền đẹp mà chưa tính lối đi, chỗ để xe, giếng trời và hướng nắng, ngôi nhà sẽ bí, nóng và khó sửa sau khi đã đổ mái.",
      "Bài này nói về phần kiến trúc: cách chốt nhu cầu, chia tầng, lấy sáng, xử lý mặt tiền và chuẩn bị hồ sơ. Phần bố trí đồ đạc trong từng phòng nằm ở bài thiết kế nội thất nhà phố Đà Nẵng. Một phương án tốt không cần nhiều chi tiết trang trí. Nhà cần đi lại thuận, từng tầng có việc rõ, và các hạng mục chịu nắng mưa miền Trung được tính từ lúc lên bản vẽ.",
      "1. Chốt nhu cầu trước khi vẽ mặt bằng — Gia chủ nên ghi rõ số người ở, số phòng ngủ bắt buộc, nhu cầu để xe, và việc nhà chỉ để ở hay có kết hợp kinh doanh. Nhà ba người khác nhà có ông bà hoặc người làm việc tại nhà. Nếu chưa chốt các ý này, bản vẽ dễ phải sửa nhiều lần.",
      "Nên mang theo kích thước lô đất, hướng nhà, số tầng dự kiến và ảnh hiện trạng. Kiến trúc sư cần biết chỗ nào bị che, chỗ nào nhìn ra đường, và lối vào đang nằm ở đâu. Ngân sách cũng nên được nói theo nhóm việc: phần thô, hoàn thiện, điện nước và nội thất. Giếng trời, thang máy hay mặt tiền nhiều kính đều làm thay đổi dự toán.",
      "2. Chia tầng theo cách ở — Nhà phố thường dành tầng trệt cho khách, bếp và chỗ để xe. Các tầng trên là phòng ngủ. Sân thượng dùng để phơi hoặc ngồi ngoài trời. Cách chia này chỉ hợp lý khi từng tầng vẫn đủ sáng và lối thang không cắt ngang phòng chính.",
      "Với nhà ngang khoảng 4 đến 6 mét, không nên nhồi quá nhiều phòng trên một tầng. Phòng ngủ cần chỗ mở tủ. Phòng tắm nên gần trục cấp thoát nước. Nếu có người lớn tuổi, nên tính một phòng ngủ ở tầng thấp, hoặc chuẩn bị sẵn vị trí thang máy dù chưa lắp ngay. Việc này khó làm thêm sau khi đã xây xong kết cấu.",
      "3. Mặt tiền phải chịu nắng, mưa và gió — Mặt tiền vừa là diện mạo, vừa là lớp che cho bên trong. Đà Nẵng có nắng gắt và mưa lớn. Cửa kính giúp nhà sáng, nhưng hướng nắng gắt cần lam, ô văng hoặc ban công để giảm nóng. Lam chỉ hiệu quả khi đặt đúng hướng nắng.",
      "Ban công nên có độ dốc thoát nước và chỗ đặt cục nóng điều hòa. Cây xanh làm mềm mặt đứng, nhưng chậu phải có đường thoát để không thấm sàn. Vật liệu mặt tiền nên dễ lau. Nhà nằm trong một dãy nên nhịp cửa sổ và cao độ tầng cần vừa với các nhà bên cạnh, đồng thời không làm phòng bên trong tối đi.",
      "4. Giếng trời và cầu thang quyết định nhà có thoáng hay không — Nhà ống sâu thường thiếu sáng ở giữa. Giếng trời đặt gần cầu thang giúp ánh sáng và gió đi xuống các tầng. Giếng trời không cần thật lớn, nhưng phải đủ để tầng giữa không tối vào ban ngày. Nếu che kín bằng mái đặc, lợi ích lấy sáng sẽ mất.",
      "Cầu thang là trục đi lại của cả nhà. Bậc thang cần đều, chiếu nghỉ đủ rộng, lan can an toàn cho trẻ nhỏ. Khoảng dưới thang có thể làm tủ, nhưng không nên thành góc ẩm. Cửa sổ bên hông thường bị hạn chế khi nhà sát tường, nên phòng giữa nhà cần mở về phía giếng trời. Bếp và phòng tắm cần thông gió riêng để hơi ẩm không đọng lại.",
      "5. Tầng trệt cần tách lối ở nếu có kinh doanh — Nhiều nhà phố vừa ở vừa bán hàng. Tầng trệt khi đó cần lối vào rõ cho khách và một lối riêng lên tầng ở. Nếu dùng chung một cửa, sinh hoạt sẽ bất tiện. Chỗ để xe máy cần tính lối dắt xe, tránh để xe chắn cửa. Nền tầng trệt nên cao hơn vỉa hè để hạn chế nước mưa tràn vào.",
      "Dự án ShopHouse FPT Đà Nẵng là một nhà phố ba tầng, tầng trệt mở bằng cửa kính và các tầng trên dùng để ở. Xem một công trình thật giúp gia chủ hình dung mặt tiền và cách chia khối rõ hơn bản vẽ.",
      "6. Các tầng ở cần yên, sáng và đủ chỗ dùng — Phòng khách thường gắn với ban công phía trước. Cửa kính mở hết khổ giúp phòng thoáng, rèm hai lớp giúp dịu nắng. Phòng ngủ nên nằm ở vị trí yên hơn nếu nhà sát đường xe nhiều, nhưng vẫn phải có cửa lấy sáng.",
      "Bếp nên gần trục thông gió và có chỗ thải khói. Phòng tắm mỗi tầng nên xếp gần nhau theo chiều đứng để ống nước đi thẳng. Nội thất chỉ nên chốt sau khi mặt bằng kiến trúc đã ổn, vì tủ, giường và bàn ăn phụ thuộc vào cửa, cột và lối thang.",
      "7. Sân thượng và chống thấm phải có trong thiết kế — Sân thượng nhà phố Đà Nẵng chịu mưa nhiều. Sàn cần độ dốc, phễu thu nước và lớp chống thấm làm đúng quy trình. Nếu dùng để ngồi, cần lan can đủ cao và một phần mái che. Mái bằng dễ làm sân thượng nhưng đòi hỏi chống thấm kỹ.",
      "Chống thấm không chỉ ở sân thượng. Sàn vệ sinh, ban công, cổ ống và chân tường ngoài đều dễ thấm. Các vị trí này phải có trong bản vẽ và dự toán. Sửa thấm sau khi nhà đã hoàn thiện thường tốn hơn làm đúng từ đầu.",
      "8. Hồ sơ cần đủ để thi công và xin phép — Hồ sơ nhà phố thường gồm mặt bằng các tầng, mặt đứng, mặt cắt, điện nước và ghi chú vật liệu chính. Phối cảnh giúp hình dung, nhưng thi công cần bản vẽ kích thước. Hồ sơ xin phép phải khớp số tầng, chiều cao và khoảng lùi của khu đất.",
      "Trước khi khởi công, nên xem lại vị trí cầu thang, cao độ nền, hướng cửa, giếng trời và các điểm chống thấm. Sửa trên bản vẽ rẻ hơn đục phá khi nhà đã lên tầng. Khi chọn đơn vị thiết kế, hãy hỏi họ đã làm nhà phố tại Đà Nẵng chưa và xin xem hồ sơ tương tự.",
      "Thiết kế nhà phố Đà Nẵng hiệu quả khi mặt bằng đi trước hình thức. Nhà cần chia tầng theo người ở, lấy sáng vào giữa nhà, che nắng ở mặt tiền và chống thấm từ mái xuống ban công. Đảo Ngọc Plus thiết kế và xây dựng tại Đà Nẵng theo trình tự đó. Nếu bạn đang chuẩn bị làm nhà phố, hãy chuẩn bị kích thước lô đất, số tầng, số người ở và nhu cầu kinh doanh nếu có.",
    ],
  },
  {
    slug: "thiet-ke-noi-that-nha-pho-da-nang",
    category: "Góc chuyên môn",
    title: "Thiết kế nội thất nhà phố Đà Nẵng theo từng không gian",
    seoTitle: "Thiết kế nội thất nhà phố Đà Nẵng",
    summary:
      "Thiết kế nội thất nhà phố Đà Nẵng theo phòng khách, bếp, phòng ngủ và phòng tắm, ưu tiên công năng nhà ống và ánh sáng vào giữa nhà.",
    seoDescription:
      "Thiết kế nội thất nhà phố Đà Nẵng theo từng không gian: phòng khách, bếp, phòng ngủ, phòng tắm và chỗ lấy sáng cho nhà ống.",
    image: "/images/insights/thiet-ke-noi-that-nha-pho-da-nang.jpg",
    imageAlt:
      "Phòng khách nhà phố hiện đại tại Đà Nẵng với gỗ sáng, sofa kem và ánh sáng tự nhiên",
    inlineImages: [
      {
        after: 3,
        src: "/images/insights/noi-that-phong-khach-nha-pho.jpg",
        alt: "Phòng khách liền bếp của nhà phố, bàn ăn gỗ và ánh sáng từ khoảng mở",
      },
      {
        after: 5,
        src: "/images/insights/noi-that-bep-nha-pho-da-nang.jpg",
        alt: "Bếp nhà phố tại Đà Nẵng với tủ gỗ sáng, mặt đá và cửa sổ lấy sáng",
      },
      {
        after: 7,
        src: "/images/insights/noi-that-phong-ngu-nha-pho.jpg",
        alt: "Phòng ngủ nhà phố có tủ âm tường, giường tông be và ánh sáng dịu",
      },
    ],
    body: [
      "Thiết kế nội thất nhà phố Đà Nẵng nên bắt đầu từ hình dạng nhà ống: mặt tiền hẹp, chiều sâu lớn, nhiều tầng, ánh sáng thường chỉ vào được từ phía trước, phía sau hoặc giếng trời. Nếu chỉ chọn đồ đẹp mà bỏ qua lối đi, chỗ để đồ và hướng nắng, nhà sẽ bí và nhanh xuống cấp trong khí hậu ẩm.",
      "Bài viết này chia giải pháp theo từng không gian, để gia chủ biết nên ưu tiên gì khi làm nội thất nhà phố, kể cả nhà ống và cách bố trí công năng.",
      "Nguyên tắc chung là giữ lối đi thẳng, đưa tủ vào tường, dùng màu sáng để nhà hẹp trông rộng hơn, và chọn vật liệu dễ lau. Mỗi phòng nên có một việc chính.",
      "1. Phòng khách và phòng ăn — Nên đặt liền nhau để tiết kiệm diện tích, rồi phân vùng bằng thảm, đèn hoặc kệ thấp. Sofa nên gọn, bàn trà không chắn lối lên cầu thang. Bàn ăn dài vừa đủ số người thường dùng, ghế có thể xếp gọn khi không có khách.",
      "Ánh sáng phòng khách nên kết hợp đèn trần, đèn hắt và một đèn điểm nhấn. Nhà quay về hướng nắng gắt nên dùng rèm hai lớp để dịu sáng mà vẫn thoáng.",
      "2. Bếp và khu phụ — Bếp chữ I hoặc chữ L hợp với nhà ngang hẹp. Tủ trên sát trần để tăng chỗ chứa. Mặt bàn đá hoặc vật liệu ít thấm nước dễ vệ sinh hơn. Bồn rửa đặt gần cửa sổ hoặc gần trục thông gió để giảm mùi và hơi ẩm.",
      "Khu giặt và kho nhỏ nên nằm cuối trục bếp, không cắt ngang lối đi. Ổ cắm, máy hút mùi và chỗ để tủ lạnh cần tính từ lúc thiết kế, tránh đục sửa sau khi đã hoàn thiện.",
      "3. Phòng ngủ — Nếu phòng đủ rộng, nên để lối đi hai bên giường. Nếu phòng hẹp, giữ một lối đi và dùng tủ âm tường. Đầu giường không nên chắn cửa sổ. Màu chăn ga trung tính giúp phòng nhỏ sáng hơn.",
      "Phòng trẻ em nên có bàn học gần nguồn sáng tự nhiên và kệ thấp vừa tầm. Phòng ngủ chính có thể thêm bàn trang điểm nhỏ, nhưng không nên làm hẹp lối mở tủ.",
      "4. Phòng tắm — Nhà phố thường có phòng tắm nhỏ, nên dùng vách kính, lavabo gọn và tủ treo. Nền chống trơn, thoát nước tốt và có thông gió là điều cần ở Đà Nẵng. Gương lớn giúp phòng sáng và trông rộng hơn.",
      "Chống thấm phải làm trước khi ốp lát. Nội thất phòng tắm chỉ bền khi lớp chống thấm và độ dốc sàn đã đúng.",
      "5. Cầu thang, hành lang và chỗ lấy sáng — Cầu thang là trục đi lại chính của nhà phố. Lan can thoáng, đèn bậc thang và khoảng trống dưới thang có thể thành tủ hoặc góc đọc sách. Giếng trời hoặc ô kính trên cao đưa sáng xuống các tầng giữa nhà.",
      "Hành lang không nên đặt tủ đứng chắn lối. Đèn cảm biến hoặc đèn hắt chân tường giúp đi lại buổi tối an toàn hơn.",
      "6. Ban công — Ban công nhà phố Đà Nẵng chịu nắng và mưa nhiều. Nên chọn sàn chống thấm, cây chịu nắng và chỗ ngồi gọn. Cửa kính mở hết khổ giúp phòng phía trong thoáng hơn.",
      "7. Việc cần chốt trước khi làm nội thất — Đo đúng hiện trạng. Chốt số người ở và thói quen sinh hoạt. Xác định chỗ để xe, giày dép và đồ dùng theo mùa. Thống nhất vật liệu theo ngân sách. Xem phối cảnh từng phòng trước khi sản xuất.",
      "Đảo Ngọc Plus thiết kế nội thất theo công năng từng phòng, đồng bộ với kiến trúc và điều kiện thi công tại Đà Nẵng. Nếu bạn đang chuẩn bị hoàn thiện nhà phố, hãy chuẩn bị mặt bằng, số tầng và nhu cầu của từng người ở.",
      "Thiết kế nội thất nhà phố Đà Nẵng hiệu quả khi từng không gian làm đúng việc của nó: khách và ăn liền nhau, bếp đủ chỗ chứa, phòng ngủ yên, phòng tắm khô thoáng, và ánh sáng vào được giữa nhà. Làm theo từng phòng cũng dễ kiểm soát chi phí hơn.",
    ],
  },
  {
    slug: "cong-ty-xay-dung-uy-tin-tai-da-nang",
    category: "Góc chuyên môn",
    title: "Công ty xây dựng uy tín tại Đà Nẵng: cách kiểm tra trước khi chọn",
    seoTitle: "Công ty xây dựng uy tín tại Đà Nẵng",
    summary:
      "Cách nhận biết công ty xây dựng uy tín tại Đà Nẵng qua pháp lý, công trình thực tế, dự toán tách hạng mục, giám sát và bảo hành.",
    seoDescription:
      "Cách kiểm tra công ty xây dựng uy tín tại Đà Nẵng: pháp lý, công trình đã làm, dự toán rõ hạng mục, người giám sát và điều khoản bảo hành.",
    image: "/images/insights/cong-ty-xay-dung-uy-tin-da-nang-hero.jpg",
    imageAlt:
      "Nhà phố đang hoàn thiện tại Đà Nẵng, minh họa việc chọn công ty xây dựng",
    inlineImages: [
      {
        after: 3,
        src: "/images/insights/tu-van-xay-dung-da-nang.jpg",
        alt: "Buổi tư vấn thiết kế và dự toán xây nhà tại Đà Nẵng",
      },
      {
        after: 8,
        src: "/images/insights/thi-cong-cong-trinh-da-nang.jpg",
        alt: "Giám sát thi công công trình tại Đà Nẵng để kiểm soát chất lượng",
      },
    ],
    body: [
      "Chọn công ty xây dựng uy tín tại Đà Nẵng là chọn đơn vị chịu trách nhiệm về chất lượng, tiến độ, ngân sách và hồ sơ của ngôi nhà. Việc này không dừng ở chỗ đơn vị có đội thợ.",
      "Thị trường xây dựng Đà Nẵng có nhà thầu phần thô, đơn vị hoàn thiện và đơn vị làm thiết kế cùng thi công. Bài này nêu các tiêu chí có thể kiểm tra được, cùng những dấu hiệu nên thận trọng.",
      "Khi so sánh, hãy xem đơn vị nhận xây nhà trọn gói, làm thiết kế và thi công một đầu mối, hay chỉ nhận từng phần việc. Phạm vi khác nhau thì cách đánh giá cũng khác nhau.",
      "1. Vì sao cần kiểm tra kỹ tại Đà Nẵng — Nắng, mưa và gió biển đòi hỏi vật liệu và chi tiết kỹ thuật phù hợp. Đơn vị ít kinh nghiệm địa phương dễ để lại thấm dột, ăn mòn hoặc phát sinh chi phí giữa chừng. Đơn vị làm việc lâu tại khu vực thường nắm điều kiện công trường và cách nghiệm thu của gia chủ.",
      "2. Kiểm tra pháp lý và hồ sơ năng lực — Nên xem giấy phép kinh doanh, mã số thuế, người phụ trách chính và danh mục công trình đã bàn giao. Đơn vị làm ăn rõ ràng sẽ cung cấp thông tin này khi được hỏi về phạm vi họ thực sự nhận làm.",
      "3. Xem công trình thật — Nên đến công trình đang thi công hoặc nhà đã bàn giao. Quan sát độ phẳng tường, mạch gạch, chống thấm nhà vệ sinh và ban công, khung cửa, và cách đội thi công làm việc. Ảnh trên mạng không thay được lần xem hiện trường.",
      "4. Dự toán cần tách hạng mục — Báo giá nên ghi phần thô, hoàn thiện, điện nước, vật liệu chính và điều kiện phát sinh. Nên so sánh ít nhất hai hoặc ba phương án cùng tiêu chuẩn vật liệu. Đơn giá thấp bất thường mà không ghi vật liệu thì khó dùng để so sánh.",
      "5. Hỏi rõ người giám sát — Cần biết ai điều phối tiến độ hằng tuần, ai nghiệm thu từng giai đoạn, và báo cáo ảnh có được gửi định kỳ hay không. Khi thiết kế và thi công cùng một đầu mối, việc đối chiếu bản vẽ với hiện trường thường dễ hơn.",
      "6. Hợp đồng cần ghi phạm vi, tiến độ, thanh toán và bảo hành — Hợp đồng nên có khối lượng công việc, lịch thanh toán theo mốc nghiệm thu, thời hạn bảo hành và cách xử lý phát sinh. Hợp đồng quá ngắn thường để lại nhiều điểm hai bên hiểu khác nhau.",
      "7. Danh sách kiểm tra trước khi chọn — Đơn vị có pháp lý và công trình để đối chiếu không. Bạn đã xem hiện trường chưa. Dự toán đã tách hạng mục chưa. Có lịch thi công và người phụ trách cụ thể chưa. Bảo hành đã ghi trong hợp đồng chưa. Người tư vấn có giải thích kỹ thuật hay chỉ chốt giá.",
      "8. Dấu hiệu nên dừng lại để hỏi thêm — Bị thúc đặt cọc lớn khi chưa xem hồ sơ. Báo giá thấp hơn mặt bằng chung nhưng không ghi vật liệu. Không cho xem công trình. Đổi người phụ trách liên tục. Hứa làm nhanh và rẻ nhưng không có hồ sơ kèm theo.",
      "9. Cách Đảo Ngọc Plus làm việc — Đảo Ngọc Plus là đơn vị thiết kế và xây dựng tại Đà Nẵng, làm việc theo dự toán tách hạng mục và một đầu mối chịu trách nhiệm. Bạn có thể xem các dự án đã đăng trên website trước khi trao đổi nhu cầu cụ thể.",
      "Nếu đang tìm đơn vị cho nhà phố, biệt thự hoặc căn hộ, hãy mang theo thông tin lô đất, nhu cầu sử dụng và ngân sách dự kiến. Buổi trao đổi sẽ rõ hơn khi các hạng mục ưu tiên đã được khoanh lại.",
      "Công ty xây dựng uy tín tại Đà Nẵng là đơn vị đưa được pháp lý, công trình thực tế, dự toán rõ và quy trình giám sát cùng bảo hành bằng văn bản. Nên ưu tiên nơi giải thích được kỹ thuật và sẵn sàng đưa gia chủ xem hiện trường trước khi ký.",
    ],
  },
  {
    slug: "kinh-nghiem-lua-chon-cong-ty-xay-dung",
    category: "Góc chuyên môn",
    title: "Kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng",
    seoTitle: "Kinh nghiệm chọn nhà thầu xây dựng Đà Nẵng",
    summary:
      "Kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng: chuẩn bị hồ sơ, hỏi người phụ trách, so sánh báo giá và chỉ ký khi phạm vi đã rõ.",
    seoDescription:
      "Kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng: chuẩn bị mặt bằng, hỏi người phụ trách, so sánh báo giá cùng tiêu chuẩn và chỉ ký khi phạm vi đã rõ.",
    image: "/images/insights/kinh-nghiem-chon-nha-thau-xay-dung-da-nang.jpg",
    imageAlt:
      "Buổi trao đổi chọn nhà thầu xây dựng tại Đà Nẵng trước khi ký hợp đồng",
    body: [
      "Kinh nghiệm chọn nhà thầu xây dựng tại Đà Nẵng bắt đầu từ việc gia chủ chuẩn bị đủ thông tin về đất, nhu cầu ở và ngân sách. Khi đã rõ mình cần nhà phố, biệt thự hay cải tạo, việc so sánh các đơn vị sẽ cụ thể hơn.",
      "Bài này nói về cách làm việc với nhà thầu trong các buổi gặp đầu tiên. Các tiêu chí đánh giá độ tin cậy của một công ty xây dựng được trình bày trong bài về công ty xây dựng uy tín tại Đà Nẵng.",
      "1. Chuẩn bị trước buổi tư vấn — Mang theo diện tích đất, số tầng dự kiến, số người ở và những phòng bắt buộc phải có. Nếu đã có bản vẽ, hãy mang theo để nhà thầu báo giá trên cùng một phạm vi.",
      "Nên ghi sẵn ngân sách tối đa và những hạng mục có thể điều chỉnh. Như vậy mới so sánh được báo giá mà không bị lệch tiêu chuẩn vật liệu.",
      "2. Hỏi rõ ai sẽ làm việc với bạn — Người tư vấn ban đầu chưa chắc là người phụ trách công trình. Hãy hỏi tên người điều phối, tần suất báo cáo và cách xử lý phát sinh. Tại Đà Nẵng, mưa có thể làm chậm hạng mục chống thấm hoặc hoàn thiện ngoài trời, nên tiến độ cần tính đến thời tiết.",
      "3. Yêu cầu báo giá trên cùng một mặt bằng — Hai báo giá chỉ so sánh được khi cùng diện tích, cùng loại vật liệu và cùng mức hoàn thiện. Nếu một bên ghi trọn gói nhưng không liệt kê thiết bị vệ sinh, cửa hoặc sơn, tổng tiền cuối cùng sẽ khác con số ban đầu.",
      "4. Xem cách đơn vị giải thích phát sinh — Nhà thầu có kinh nghiệm sẽ nói trước những việc dễ đội vốn: xử lý nền yếu, đổi mặt bằng, nâng cấp vật liệu hoặc phát sinh điện nước. Hãy hỏi phát sinh được báo giá và xác nhận thế nào trước khi làm.",
      "5. Đọc tiến độ theo từng mốc — Tiến độ nên gắn với móng, phần thô, mái, hoàn thiện và bàn giao. Mỗi mốc cần có người nghiệm thu. Lịch quá ngắn so với quy mô nhà thường đi kèm rủi ro rút ngắn thời gian bảo dưỡng bê tông hoặc chống thấm.",
      "6. Giữ hồ sơ sau mỗi buổi làm việc — Lưu bản vẽ, bảng vật liệu, biên bản khảo sát và tin nhắn đã chốt thay đổi. Hồ sơ này giúp hai bên tránh hiểu khác nhau khi thi công.",
      "7. Chỉ ký khi phạm vi đã rõ — Hợp đồng cần khớp với báo giá đã thống nhất: hạng mục bao gồm, hạng mục chủ nhà tự làm, lịch thanh toán và bảo hành. Nếu còn điểm chưa rõ, nên hỏi lại trước khi đặt cọc.",
      "Đảo Ngọc Plus làm việc với gia chủ từ khảo sát đến bàn giao, theo một đầu mối chịu trách nhiệm. Nếu bạn đang chọn nhà thầu tại Đà Nẵng, hãy chuẩn bị thông tin lô đất và nhu cầu sử dụng trước buổi trao đổi.",
    ],
  },
  {
    slug: "chi-phi-xay-nha-tron-goi",
    category: "Góc chuyên môn",
    title: "Chi phí xây nhà trọn gói tại Đà Nẵng gồm những gì?",
    seoTitle: "Chi phí xây nhà trọn gói tại Đà Nẵng",
    summary:
      "Chi phí xây nhà trọn gói tại Đà Nẵng gồm thiết kế, phần thô, hoàn thiện, điện nước và nội thất. Xem các khoản dễ bị bỏ sót khi lập ngân sách.",
    seoDescription:
      "Chi phí xây nhà trọn gói tại Đà Nẵng gồm khảo sát, thiết kế, phần thô, hoàn thiện, điện nước và nội thất. Xem các khoản dễ quên khi lập ngân sách.",
    image: "/images/insights/chi-phi-xay-nha-tron-goi-da-nang.jpg",
    imageAlt:
      "Hồ sơ và bản vẽ dùng để tính chi phí xây nhà trọn gói tại Đà Nẵng",
    body: [
      "Chi phí xây nhà trọn gói tại Đà Nẵng không có một đơn giá đúng cho mọi công trình. Cùng một diện tích, nhà phố nhiều tầng, biệt thự có sân vườn và nhà cải tạo sẽ khác nhau về kết cấu, hoàn thiện và thời gian thi công.",
      "Khi lập ngân sách, nên tách các nhóm việc thay vì chỉ nhìn một con số trọn gói. Cách này cho biết tiền đang nằm ở phần nào và hạng mục nào có thể điều chỉnh.",
      "1. Khảo sát, thiết kế và hồ sơ kỹ thuật — Chi phí bắt đầu từ khảo sát hiện trạng, thiết kế kiến trúc, kết cấu, và nội thất nếu làm đồng bộ. Hồ sơ càng rõ thì dự toán càng sát, vì khối lượng được tính từ bản vẽ.",
      "2. Phần thô và kết cấu — Móng, cột, dầm, sàn, tường và mái chiếm phần lớn ngân sách giai đoạn đầu. Nền đất yếu, nhà sát công trình bên cạnh hoặc có tầng hầm sẽ làm phần này tăng. Khí hậu Đà Nẵng cũng đòi hỏi chống thấm kỹ ở mái, sàn vệ sinh và tường ngoài.",
      "3. Hoàn thiện — Trát, ốp lát, sơn, trần, cửa và thiết bị vệ sinh tạo khoảng chênh lớn giữa các báo giá. Cùng gọi là hoàn thiện, vật liệu phổ thông và vật liệu cao cấp không so được với nhau nếu bảng chủng loại chưa ghi rõ.",
      "4. Điện, nước và thiết bị kỹ thuật — Dây dẫn, tủ điện, cấp thoát nước, điều hòa, máy nước nóng và chiếu sáng cần được tính từ lúc thiết kế. Nếu để phát sinh sau khi đã hoàn thiện, chi phí sửa thường cao hơn làm ngay từ đầu.",
      "5. Nội thất — Tủ bếp, tủ áo, giường và đồ rời có thể nằm trong hoặc ngoài gói xây nhà. Nên hỏi rõ phạm vi này, vì nhiều báo giá chỉ dừng ở phần xây dựng.",
      "6. Những khoản dễ bị bỏ quên — Phí xin phép nếu đơn vị không nhận phần này, vận chuyển vật tư, che chắn nhà liền kề, vệ sinh sau thi công và chi phí ở tạm trong thời gian xây. Các khoản nhỏ cộng lại vẫn ảnh hưởng ngân sách.",
      "Để kiểm soát chi phí mà vẫn giữ chất lượng, nên chốt công năng trước khi chọn hình thức, chọn vật liệu phù hợp nắng mưa miền Trung, và xác nhận thay đổi trước khi thi công. Một đầu mối quản lý giúp các bên hiểu cùng một phạm vi.",
      "Mỗi công trình có một bài toán riêng. Khi cần định hướng chi phí xây nhà trọn gói tại Đà Nẵng, hãy chuẩn bị diện tích đất, số tầng, mức hoàn thiện mong muốn và những hạng mục ưu tiên.",
    ],
  },
  {
    slug: "xay-dung-tron-goi-da-nang",
    category: "Góc chuyên môn",
    title: "Xây dựng trọn gói Đà Nẵng từ thiết kế đến bàn giao",
    seoTitle: "Xây dựng trọn gói Đà Nẵng",
    summary:
      "Xây dựng trọn gói tại Đà Nẵng là mô hình một đầu mối lo thiết kế, dự toán, thi công và bàn giao. Xem phạm vi cần hỏi trước khi chọn gói.",
    seoDescription:
      "Xây dựng trọn gói tại Đà Nẵng theo một đầu mối, từ thiết kế, dự toán, thi công đến bàn giao. Xem phạm vi công việc cần hỏi trước khi chọn gói.",
    image: "/images/insights/xay-dung-tron-goi-da-nang.jpg",
    imageAlt:
      "Công trình nhà ở được thi công theo mô hình xây dựng trọn gói tại Đà Nẵng",
    body: [
      "Xây dựng trọn gói tại Đà Nẵng phù hợp với gia chủ muốn một đơn vị chịu trách nhiệm từ ý tưởng đến lúc bàn giao. Thay vì tự điều phối kiến trúc sư, đội thi công và bên nội thất, chủ nhà làm việc với một đầu mối.",
      "Mô hình này chỉ rõ ràng khi phạm vi được ghi cụ thể. Trọn gói có thể gồm thiết kế và xây dựng, hoặc chỉ gồm thi công theo bản vẽ có sẵn. Nội thất, sân vườn và thiết bị rời đôi khi nằm ngoài gói.",
      "1. Khi nào nên chọn xây dựng trọn gói — Cách làm này hợp với người không có thời gian theo dõi nhiều nhà thầu, hoặc muốn thiết kế và thi công khớp nhau. Nếu đã có hồ sơ thiết kế riêng, gia chủ vẫn có thể thuê thi công, nhưng cần một bên đối chiếu bản vẽ với hiện trường.",
      "2. Phạm vi cần hỏi trước khi nhận báo giá — Hãy hỏi gói có gồm khảo sát, thiết kế, xin phép, phần thô, hoàn thiện, điện nước và vệ sinh bàn giao hay không. Mỗi hạng mục bị loại ra sẽ thành chi phí riêng sau này.",
      "Với nhà tại Đà Nẵng, nên hỏi thêm cách xử lý chống thấm, vật liệu ngoài trời chịu nắng mưa, và thời gian bảo dưỡng các hạng mục dễ bị ảnh hưởng bởi thời tiết.",
      "3. Một đầu mối giúp kiểm soát thay đổi — Khi thiết kế và thi công cùng một quy trình, thay đổi vật liệu hoặc mặt bằng được cập nhật trên cùng bộ hồ sơ. Gia chủ vẫn cần xác nhận trước khi làm, để tiến độ và chi phí không đổi ngoài dự kiến.",
      "4. Tiến độ nên gắn với nghiệm thu — Xây dựng trọn gói không có nghĩa là chỉ xem nhà khi đã xong. Các mốc móng, phần thô, hoàn thiện và bàn giao cần được kiểm tra. Ảnh hiện trường và biên bản nghiệm thu giúp chủ nhà theo dõi dù không có mặt mỗi ngày.",
      "5. Bàn giao và bảo hành — Khi nhận nhà, nên kiểm tra điện nước, cửa, chống thấm và các hạng mục hoàn thiện theo danh sách đã thống nhất. Chính sách bảo hành cần ghi rõ thời hạn và đầu mối liên hệ sau khi bàn giao.",
      "Đảo Ngọc Plus triển khai thiết kế và thi công theo một đầu mối: lắng nghe nhu cầu, định hình giải pháp, hoàn thiện hồ sơ kỹ thuật, rồi thi công có báo cáo tiến độ. Nếu bạn đang tìm giải pháp xây dựng trọn gói tại Đà Nẵng, hãy chuẩn bị thông tin mảnh đất, số tầng dự kiến và mức hoàn thiện mong muốn.",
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

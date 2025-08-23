
export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  aiHint: string;
};

export const timelineData: TimelineEvent[] = [
  {
    year: '938',
    title: 'Trận Bạch Đằng',
    description: 'Ngô Quyền đánh bại quân Nam Hán, chấm dứt 1000 năm Bắc thuộc.',
    longDescription: 'Trận Bạch Đằng năm 938 là một trận đánh có ý nghĩa lịch sử vô cùng quan trọng. Dưới sự lãnh đạo của Ngô Quyền, quân dân ta đã dùng cọc gỗ bịt sắt nhọn cắm xuống lòng sông Bạch Đằng, lợi dụng thủy triều để đánh tan hạm đội quân Nam Hán. Chiến thắng này đã khẳng định nền độc lập tự chủ của dân tộc, mở ra một kỷ nguyên mới trong lịch sử Việt Nam.',
    icon: 'Sailboat',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'ancient battle'
  },
  {
    year: '1010',
    title: 'Dời đô về Thăng Long',
    description: 'Vua Lý Thái Tổ ban "Chiếu dời đô", chuyển kinh đô từ Hoa Lư về thành Đại La.',
    longDescription: 'Năm 1010, nhận thấy thành Đại La (nay là Hà Nội) có vị thế "rồng cuộn hổ ngồi", là trung tâm của trời đất, Vua Lý Thái Tổ đã quyết định dời đô từ Hoa Lư về đây và đổi tên thành Thăng Long. Quyết định này đã mở ra một giai đoạn phát triển rực rỡ của đất nước dưới triều đại nhà Lý và các triều đại sau này.',
    icon: 'Landmark',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'ancient citadel'
  },
  {
    year: '1428',
    title: 'Khởi nghĩa Lam Sơn thắng lợi',
    description: 'Lê Lợi lên ngôi hoàng đế, lập ra nhà Hậu Lê.',
    longDescription: 'Sau 10 năm kháng chiến gian khổ chống quân Minh xâm lược, cuộc khởi nghĩa Lam Sơn do Lê Lợi lãnh đạo đã giành thắng lợi hoàn toàn. Năm 1428, Lê Lợi lên ngôi Hoàng đế, lấy niên hiệu là Thuận Thiên, chính thức sáng lập triều đại Hậu Lê, triều đại phong kiến kéo dài nhất trong lịch sử Việt Nam.',
    icon: 'Swords',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'vietnamese king'
  },
  {
    year: '1789',
    title: 'Chiến thắng Ngọc Hồi - Đống Đa',
    description: 'Hoàng đế Quang Trung đại phá 29 vạn quân Thanh.',
    longDescription: 'Cuộc hành quân thần tốc và chiến thắng lẫy lừng của Hoàng đế Quang Trung - Nguyễn Huệ tại Ngọc Hồi - Đống Đa vào mùa xuân năm Kỷ Dậu 1789 là một trong những trang sử chống ngoại xâm hào hùng nhất của dân tộc. Chỉ trong vòng 5 ngày, quân Tây Sơn đã quét sạch 29 vạn quân Mãn Thanh, giải phóng kinh thành Thăng Long.',
    icon: 'ScrollText',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'imperial battle'
  },
  {
    year: '1945',
    title: 'Tuyên ngôn Độc lập',
    description: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.',
    longDescription: 'Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đã đọc bản Tuyên ngôn Độc lập, khai sinh ra nước Việt Nam Dân chủ Cộng hòa, nay là Cộng hòa Xã hội Chủ nghĩa Việt Nam. Sự kiện này là mốc son chói lọi, chấm dứt ách đô hộ của thực dân, phong kiến, mở ra kỷ nguyên độc lập, tự do cho dân tộc.',
    icon: 'Flag',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic declaration'
  },
  {
    year: '1954',
    title: 'Chiến thắng Điện Biên Phủ',
    description: 'Quân đội Việt Nam đánh bại quân Pháp, kết thúc chiến tranh Đông Dương.',
    longDescription: 'Chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" là đỉnh cao của cuộc kháng chiến chống thực dân Pháp. Sau 56 ngày đêm chiến đấu dũng cảm, quân và dân ta đã tiêu diệt hoàn toàn tập đoàn cứ điểm Điện Biên Phủ, buộc Pháp phải ký Hiệp định Genève, công nhận độc lập, chủ quyền của Việt Nam.',
    icon: 'Mountain',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic battle'
  },
  {
    year: '1972',
    title: '81 ngày đêm Thành cổ Quảng Trị',
    description: 'Cuộc chiến đấu kiên cường bảo vệ Thành cổ Quảng Trị.',
    longDescription: 'Mùa hè năm 1972, Thành cổ Quảng Trị trở thành tâm điểm của cuộc chiến tranh. Trong suốt 81 ngày đêm, các chiến sĩ của ta đã chiến đấu vô cùng anh dũng để bảo vệ từng tấc đất Thành cổ, góp phần quan trọng vào thắng lợi trên bàn đàm phán Paris sau này. Nơi đây đã trở thành biểu tượng của chủ nghĩa anh hùng cách mạng.',
    icon: 'Shield',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'citadel ruins'
  },
  {
    year: '1975',
    title: 'Giải phóng miền Nam, thống nhất đất nước',
    description: 'Chiến dịch Hồ Chí Minh toàn thắng, kết thúc 21 năm kháng chiến chống Mỹ.',
    longDescription: 'Với cuộc Tổng tiến công và nổi dậy mùa Xuân 1975, mà đỉnh cao là Chiến dịch Hồ Chí Minh lịch sử, quân và dân ta đã giải phóng hoàn toàn miền Nam, thống nhất đất nước. Ngày 30 tháng 4 năm 1975 đã đi vào lịch sử dân tộc như một mốc son chói lọi, đưa đất nước ta bước vào một kỷ nguyên mới, kỷ nguyên của độc lập, thống nhất.',
    icon: 'Users',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'vietnam unification'
  }
];

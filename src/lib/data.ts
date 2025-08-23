
export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  aiHint: string;
  sound: string;
};

export const timelineData: TimelineEvent[] = [
  {
    year: '1945',
    title: 'Tuyên ngôn Độc lập',
    description: 'Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình.',
    longDescription: 'Ngày 2 tháng 9 năm 1945, tại Quảng trường Ba Đình lịch sử, Chủ tịch Hồ Chí Minh đã đọc bản Tuyên ngôn Độc lập, khai sinh ra nước Việt Nam Dân chủ Cộng hòa, nay là Cộng hòa Xã hội Chủ nghĩa Việt Nam. Sự kiện này là mốc son chói lọi, chấm dứt ách đô hộ của thực dân, phong kiến, mở ra kỷ nguyên độc lập, tự do cho dân tộc.',
    icon: 'Flag',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic declaration',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/declaration-sound.mp3'
  },
  {
    year: '1954',
    title: 'Chiến thắng Điện Biên Phủ',
    description: 'Quân đội Việt Nam đánh bại quân Pháp, kết thúc chiến tranh Đông Dương.',
    longDescription: 'Chiến thắng Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu" là đỉnh cao của cuộc kháng chiến chống thực dân Pháp. Sau 56 ngày đêm chiến đấu dũng cảm, quân và dân ta đã tiêu diệt hoàn toàn tập đoàn cứ điểm Điện Biên Phủ, buộc Pháp phải ký Hiệp định Genève, công nhận độc lập, chủ quyền của Việt Nam.',
    icon: 'Mountain',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic battle',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/battle-sound.mp3'
  },
  {
    year: '1968',
    title: 'Tổng tiến công Mậu Thân',
    description: 'Cuộc tổng tiến công và nổi dậy trên toàn miền Nam.',
    longDescription: 'Cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 là một đòn tấn công chiến lược bất ngờ và quy mô lớn của Quân đội Nhân dân Việt Nam và Mặt trận Dân tộc Giải phóng miền Nam Việt Nam, đánh vào hàng loạt các đô thị và căn cứ quân sự quan trọng, làm lung lay ý chí xâm lược của Mỹ.',
    icon: 'Swords',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'urban warfare',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/battle-sound.mp3'
  },
  {
    year: '1972',
    title: '81 ngày đêm Thành cổ Quảng Trị',
    description: 'Bản hùng ca bi tráng giữ vững Thành cổ trong "Mùa hè đỏ lửa".',
    longDescription: 'Trận chiến 81 ngày đêm bảo vệ Thành cổ Quảng Trị (từ 28/6 đến 16/9/1972) là một trong những trận đánh ác liệt nhất trong lịch sử chiến tranh Việt Nam. Dưới mưa bom bão đạn, các chiến sĩ giải phóng đã kiên cường bám trụ, chiến đấu đến hơi thở cuối cùng, biến mỗi tấc đất thành một pháo đài. Sự hy sinh của họ đã góp phần quyết định vào thắng lợi trên bàn đàm phán Paris, buộc Mỹ phải rút quân.',
    icon: 'Shield',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'citadel ruins fire',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/intense-battle-sound.mp3'
  },
  {
    year: '1973',
    title: 'Hiệp định Paris',
    description: 'Hiệp định chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam được ký kết.',
    longDescription: 'Hiệp định Paris được ký kết ngày 27 tháng 1 năm 1973, là một thắng lợi ngoại giao to lớn. Hiệp định buộc Hoa Kỳ phải cam kết tôn trọng độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, và phải rút toàn bộ quân đội ra khỏi miền Nam Việt Nam.',
    icon: 'ScrollText',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic treaty signing',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/signing-treaty.mp3'
  },
  {
    year: '1975',
    title: 'Giải phóng miền Nam, thống nhất đất nước',
    description: 'Chiến dịch Hồ Chí Minh toàn thắng, kết thúc 21 năm kháng chiến chống Mỹ.',
    longDescription: 'Với cuộc Tổng tiến công và nổi dậy mùa Xuân 1975, mà đỉnh cao là Chiến dịch Hồ Chí Minh lịch sử, quân và dân ta đã giải phóng hoàn toàn miền Nam, thống nhất đất nước. Ngày 30 tháng 4 năm 1975 đã đi vào lịch sử dân tộc như một mốc son chói lọi, đưa đất nước ta bước vào một kỷ nguyên mới, kỷ nguyên của độc lập, thống nhất.',
    icon: 'Users',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'vietnam unification celebration',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/celebration-sound.mp3'
  }
];

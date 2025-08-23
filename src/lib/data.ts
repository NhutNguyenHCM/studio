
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
    title: 'Tuyên ngôn Độc lập - Khai sinh đất nước',
    description: 'Hồ Chủ tịch đọc Tuyên ngôn, khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    longDescription: 'Giữa biển người tại Quảng trường Ba Đình lịch sử, giọng nói của Chủ tịch Hồ Chí Minh vang lên đanh thép, tuyên bố với thế giới về sự ra đời của một nước Việt Nam độc lập, tự do. Mỗi câu, mỗi chữ đều chứa đựng khát vọng hòa bình và ý chí sắt đá của cả một dân tộc đã đứng lên từ xiềng xích nô lệ.',
    icon: 'Flag',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic declaration',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/declaration-sound.mp3'
  },
  {
    year: '1954',
    title: 'Chiến thắng Điện Biên Phủ - Chấn động địa cầu',
    description: 'Bản hùng ca chiến thắng, đập tan tập đoàn cứ điểm bất khả xâm phạm của Pháp.',
    longDescription: '56 ngày đêm khoét núi, ngủ hầm, mưa dầm, cơm vắt đã làm nên một Điện Biên Phủ "lừng lẫy năm châu, chấn động địa cầu". Đây không chỉ là chiến thắng của súng đạn, mà là chiến thắng của lòng quả cảm và trí tuệ Việt Nam, buộc thực dân Pháp phải cúi đầu, mở đường cho nền hòa bình ở Đông Dương.',
    icon: 'Mountain',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic battle',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/battle-sound.mp3'
  },
  {
    year: '1968',
    title: 'Tổng tiến công Mậu Thân - Đòn sấm sét',
    description: 'Cuộc nổi dậy đồng loạt trên khắp miền Nam, làm rung chuyển Lầu Năm Góc.',
    longDescription: 'Trong đêm giao thừa, hàng loạt các thành phố và căn cứ địch chìm trong biển lửa của cuộc tấn công bất ngờ. Dù phải chịu nhiều tổn thất, cuộc Tổng tiến công Mậu Thân đã giáng một đòn chí mạng vào ý chí xâm lược của Mỹ, chứng minh rằng không nơi nào là an toàn và tinh thần quật khởi của người Việt Nam là không thể dập tắt.',
    icon: 'Swords',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'urban warfare',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/battle-sound.mp3'
  },
  {
    year: '1972',
    title: 'Thành cổ Quảng Trị - Khúc tráng ca bất tử',
    description: '81 ngày đêm, mỗi tấc đất là một cuộc đời, mỗi viên gạch nhuốm máu anh hùng.',
    longDescription: 'Nơi đây, mùa hè không có hoa phượng, chỉ có lửa và máu. 81 ngày đêm, Thành cổ trở thành một lò thiêu khổng lồ, hứng chịu hàng vạn tấn bom đạn. Các chiến sĩ đã chiến đấu với một lời thề "Còn người, còn trận địa", lấy thân mình làm lá chắn thép. Máu của các anh đã hòa vào lòng đất mẹ, để dòng Thạch Hãn mãi xanh và đất nước được vẹn toàn.',
    icon: 'Shield',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'citadel ruins fire',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/intense-battle-sound.mp3'
  },
  {
    year: '1973',
    title: 'Hiệp định Paris - Chiến thắng trên bàn đàm phán',
    description: 'Buộc Mỹ phải rút quân, một thắng lợi của ngoại giao và ý chí Việt Nam.',
    longDescription: 'Sau những trận chiến nảy lửa và sự hy sinh vô bờ bến, Hiệp định Paris là một sự khẳng định đanh thép. Từng điều khoản được ký kết bằng máu và nước mắt của bao thế hệ. Đây là thắng lợi của sự kiên định, của chính nghĩa, buộc đế quốc hùng mạnh nhất phải cam kết tôn trọng độc lập và rút quân về nước.',
    icon: 'ScrollText',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'historic treaty signing',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/signing-treaty.mp3'
  },
  {
    year: '1975',
    title: 'Đại thắng Mùa xuân - Non sông thu về một mối',
    description: 'Chiến dịch Hồ Chí Minh thần tốc, giải phóng miền Nam, thống nhất đất nước.',
    longDescription: 'Cả dân tộc vỡ òa trong niềm vui thống nhất. Hình ảnh chiếc xe tăng húc đổ cổng Dinh Độc Lập đã trở thành biểu tượng bất tử cho sức mạnh không gì cản nổi của khối đại đoàn kết. Từ đây, đất nước sạch bóng quân thù, non sông liền một dải, mở ra một trang sử mới huy hoàng.',
    icon: 'Users',
    image: 'https://placehold.co/600x400.png',
    aiHint: 'vietnam unification celebration',
    sound: 'https://storage.googleapis.com/project-os-prod/sounds/celebration-sound.mp3'
  }
];

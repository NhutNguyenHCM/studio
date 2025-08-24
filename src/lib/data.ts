

export type DetailContent = {
  type: 'paragraph' | 'image';
  content: string;
  caption?: string; // Add optional caption for images
  aiHint?: string;
};

export type TimelineEvent = {
  year: string;
  title: string;
  description: string;
  detailContent: DetailContent[];
  icon: string;
  image: string;
  aiHint: string;
  sound: string;
  videoUrl?: string;
};

export const timelineData: TimelineEvent[] = [
  {
    year: '28/06/1972',
    title: 'Ngày Mở Màn - Lửa Thử Vàng',
    description: 'Quân Giải phóng vượt sông Thạch Hãn, bắt đầu chiến dịch 81 ngày đêm lịch sử.',
    detailContent: [
        { type: 'paragraph', content: 'Sau những mũi tiến công vào Huế trong chiến dịch Bão Táp bất thành, Quân Giải phóng phải rút về phòng thủ các vùng đã chiếm được ở Quảng Trị. Trong khi đó, Huế rơi vào khủng hoảng khi vừa tiếp nhận làn sóng dân chạy nạn từ Quảng Trị, vừa chịu tình trạng hỗn loạn do binh lính triệt thoái vô kỷ luật. Để trấn an dân chúng, tướng Ngô Quang Trưởng thiết lập Bộ Tư lệnh tiền phương Quân đoàn 1 và ban hành lệnh siết chặt kỷ luật quân nhân.' },
        { type: 'image', content: '/images/hinh1-detail.png', aiHint: 'soldiers preparing boats', caption: 'Lực lượng đặc công và bộ binh của Trung đoàn 48 chuẩn bị vượt sông.' },
        { type: 'paragraph', content: 'Mất Quảng Trị khiến Tổng thống Nguyễn Văn Thiệu thay tư lệnh Quân đoàn 1, giao cho tướng Ngô Quang Trưởng lập kế hoạch chiếm lại tỉnh. Cùng lúc, Hoa Kỳ tăng cường không quân – hải quân, tái oanh tạc miền Bắc và yểm trợ trực tiếp cho quân đội Sài Gòn. Kế hoạch phản công Lam Sơn 72a được vạch ra với 3 giai đoạn: điều chỉnh lực lượng, mở đòn tấn công thăm dò, rồi phản công lớn nhằm đẩy Quân Giải phóng ra bắc sông Thạch Hãn.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'battle map strategy', caption: 'Bản đồ chiến dịch Lam Sơn 72a của Quân lực VNCH.' },
        { type: 'paragraph', content: 'Phía Quân Giải phóng cũng có thay đổi chỉ huy: Thiếu tướng Trần Quý Hai làm tư lệnh chiến dịch, Trung tướng Song Hào làm chính ủy. Mục tiêu chiến dịch từ tấn công chuyển sang phòng thủ, giữ vững vùng đã giải phóng. Trong khi Mỹ và VNCH đẩy mạnh truyền thông cáo buộc pháo binh Giải phóng gây ra “Đại lộ Kinh Hoàng”, thì Hà Nội phủ nhận và cho rằng đó là sự vu khống.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'young soldier portrait', caption: 'Một chiến sĩ giải phóng quân trẻ tuổi tại mặt trận Quảng Trị.' },
        { type: 'paragraph', content: 'Đến cuối tháng 6/1972, sau nhiều tranh cãi giữa Sài Gòn và Washington, kế hoạch Lam Sơn 72a được chấp thuận. Quân lực VNCH huy động hơn 35.000 quân cùng xe tăng, pháo binh, không quân và hải quân Mỹ yểm trợ. Trong khi đó, lực lượng phòng thủ Quân Giải phóng tại Quảng Trị chỉ hơn 14.000 quân, trang bị hạn chế, tiếp tế khó khăn. Ngày 28/6/1972, tướng Ngô Quang Trưởng phát lệnh mở màn chiến dịch Lam Sơn 72 – trận quyết chiến đẫm máu giành lại Quảng Trị.'},
    ],
    icon: 'Swords',
    image: '/images/hinh1.png',
    aiHint: 'soldiers crossing river',
    sound: '/sounds/battle-sound.mp3',
    videoUrl: '/Video/Part1.mp4'
  },
  {
    year: 'Tháng 7/1972',
    title: 'Chảo Lửa Thành Cổ - Mỗi Tấc Đất, Một Cuộc Đời',
    description: 'Trận chiến diễn ra ác liệt nhất, quân và dân ta kiên cường bám trụ từng mét đất.',
    detailContent: [
      { type: 'paragraph', content: 'Thành cổ trở thành một chảo lửa đúng nghĩa. Bom đạn cày xới ngày đêm, biến gạch đá thành tro bụi. Trung bình mỗi chiến sĩ phải hứng chịu hàng trăm quả bom, quả đạn. Nhưng giữa lằn ranh sinh tử, họ vẫn bám trụ, chiến đấu với một niềm tin son sắt, rằng mỗi tấc đất này là máu thịt của Tổ quốc.' },
      { type: 'image', content: '/images/hinh2-detail.png', aiHint: 'bombed out building', caption: 'Thành cổ Quảng Trị hoang tàn sau những trận bom B-52.' },
      { type: 'paragraph', content: 'Cả thế giới nín thở theo dõi diễn biến tại Quảng Trị. Báo chí quốc tế liên tục đưa tin về sự khốc liệt của cuộc chiến, gọi đây là một "địa ngục trần gian".' },
      { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'newspaper article war', caption: 'Một bài báo quốc tế viết về sự khốc liệt tại Quảng Trị.' },
      { type: 'paragraph', content: 'Sức mạnh của pháo binh, không quân được huy động tối đa. Bầu trời Quảng Trị không một phút ngớt tiếng gầm rú của máy bay và bom đạn. Nhưng ý chí của con người lại mạnh hơn cả thép gang.'},
      { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'artillery firing', caption: 'Pháo binh Mỹ yểm trợ cho quân VNCH từ ngoài khơi.' },
      { type: 'paragraph', content: 'Dưới những bức tường đổ nát, sự sống vẫn kiên cường. Những bữa cơm vội, những giây phút nghỉ ngơi hiếm hoi bên đồng đội là nguồn động viên quý giá để họ tiếp tục đứng vững.'},
    ],
    icon: 'Shield',
    image: '/images/hinh2.png',
    aiHint: 'citadel ruins fire',
    sound: '/sounds/intense-battle-sound.mp3',
    videoUrl: '/Video/ChaoLua.mp4'
  },
  {
    year: 'Tháng 8/1972',
    title: 'Những Bông Hoa Thép Trên Dòng Thạch Hãn',
    description: 'Các cuộc vượt sông bi tráng để tiếp viện, mỗi chuyến đi là một lời thề quyết tử.',
    detailContent: [
        { type: 'paragraph', content: 'Đêm xuống, dòng Thạch Hãn không lặng yên mà trở thành con đường sống, cũng là con đường tử. Những người lính trẻ, mình trần, ôm vũ khí, lương thực vượt sông trong làn đạn pháo của địch. Rất nhiều người đã vĩnh viễn nằm lại, hóa thành những con sóng bất tử để bảo vệ cho Thành cổ, cho Tổ quốc.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'soldiers carrying supplies', caption: 'Vận chuyển lương thực, vũ khí qua sông Thạch Hãn dưới làn pháo sáng của địch.' },
        { type: 'paragraph', content: 'Hậu phương dốc toàn lực chi viện cho tiền tuyến. Những chuyến hàng vượt qua mưa bom bão đạn, mỗi cân gạo, mỗi viên đạn đều thấm đẫm mồ hôi và cả máu của những người dân yêu nước.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'medical aid war', caption: 'Một trạm quân y dã chiến hoạt động dưới điều kiện thiếu thốn.' },
        { type: 'paragraph', content: 'Trong điều kiện thiếu thốn, các y bác sĩ đã thực hiện những ca phẫu thuật không tưởng, cứu sống nhiều chiến sĩ ngay tại chiến hào. Lòng quả cảm của họ cũng là một phần của bản hùng ca bất tử.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'soldier letter home', caption: 'Lá thư viết vội trên mảnh giấy đơn sơ, gửi gắm tình cảm về hậu phương.' },
        { type: 'paragraph', content: 'Những lá thư viết vội gửi về gia đình, có thể là lần cuối cùng. Trong đó chứa đựng tình yêu thương, nỗi nhớ và lời hứa chiến đấu đến hơi thở cuối cùng. Những lá thư ấy giờ đây là kỷ vật vô giá của lịch sử.'},
    ],
    icon: 'Mountain',
    image: '/images/hinh3.png',
    aiHint: 'river night battle',
    sound: '/sounds/river-ambience.mp3',
    videoUrl: '/Video/VuotSong.mp4'
  },
  {
    year: '16/09/1972',
    title: 'Khúc Vĩ Thanh Bất Tử - Giữ Vững Thế Trận',
    description: 'Kết thúc 81 ngày đêm, quân ta chủ động rút lui để bảo toàn lực lượng, hoàn thành xuất sắc nhiệm vụ cầm chân địch.',
    detailContent: [
        { type: 'paragraph', content: 'Sau 81 ngày đêm, Thành cổ gần như bị san phẳng. Nhiệm vụ cầm chân, tiêu hao sinh lực địch đã hoàn thành. Lệnh rút lui được ban ra, không phải là một sự thất bại, mà là một quyết định chiến lược để chuẩn bị cho những thắng lợi to lớn hơn tại Hội nghị Paris.' },
        { type: 'image', content: '/images/hinh4-detail.png', aiHint: 'soldiers raising flag', caption: 'Lá cờ chiến thắng tung bay trên nóc dinh Tỉnh trưởng Quảng Trị.' },
        { type: 'paragraph', content: 'Cuộc chiến đã để lại những mất mát to lớn. Hàng ngàn chiến sĩ đã mãi mãi nằm lại nơi đây. Tên các anh đã hóa thành tên đất nước, máu các anh đã hòa vào lòng đất mẹ để Tổ quốc được nở hoa độc lập.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'war cemetery graves', caption: 'Nghĩa trang liệt sĩ Trường Sơn, nơi yên nghỉ của hàng ngàn chiến sĩ.' },
        { type: 'paragraph', content: 'Ngày nay, Thành Cổ Quảng Trị là một đài tưởng niệm khổng lồ, một ngôi mộ chung không nấm mồ. Dòng sông Thạch Hãn vẫn chảy, như đang kể mãi câu chuyện về 81 ngày đêm huyền thoại.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'memorial monument', caption: 'Đài tưởng niệm Thành Cổ Quảng Trị ngày nay.' },
        { type: 'paragraph', content: 'Thành cổ Quảng Trị trở thành biểu tượng vĩnh cửu của chủ nghĩa anh hùng cách mạng, một nốt nhạc bi tráng trong bản hùng ca thống nhất non sông. Một minh chứng cho khát vọng hòa bình và sự hy sinh bất tử của cả một dân tộc.'},
    ],
    icon: 'Flag',
    image: '/images/hinh4.png',
    aiHint: 'vietnam flag ruins',
    sound: '/sounds/solemn-music.mp3',
    videoUrl: '/Video/KhucViThanh.mp4'
  }
];

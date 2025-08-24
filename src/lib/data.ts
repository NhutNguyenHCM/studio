

export type DetailContent = {
  type: 'paragraph' | 'image';
  content: string;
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
        { type: 'paragraph', content: 'Bình minh chưa tỏ, mặt sông Thạch Hãn đã dậy sóng. Những chiếc thuyền nan chở đầy quyết tâm và tuổi trẻ, lặng lẽ rẽ sóng tiến vào Thành cổ. Đây là khúc dạo đầu của một bản hùng ca mà mỗi nốt nhạc được viết bằng máu và lửa, khởi đầu cho 81 ngày đêm thử thách ý chí sắt đá của con người.' },
        { type: 'image', content: '/images/hinh1-detail.png', aiHint: 'soldiers preparing boats' },
        { type: 'paragraph', content: 'Lực lượng của ta với tinh thần "Quyết tử cho Tổ quốc quyết sinh" đã bí mật, bất ngờ tấn công, tạo nên một khởi đầu đầy hào khí. Trong ảnh là các chiến sĩ thuộc trung đoàn 48, Sư đoàn 320B đang vượt sông.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'battle map strategy' },
        { type: 'paragraph', content: 'Từng mét đất Thành Cổ trong 81 ngày đêm đều là một cuộc chiến cân não, đọ sức bền và ý chí. Kế hoạch tác chiến được vạch ra tỉ mỉ, nhưng thực tế chiến trường còn khốc liệt hơn vạn lần.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'young soldier portrait' },
        { type: 'paragraph', content: 'Những người lính với tuổi đời còn rất trẻ đã gác lại bút nghiên, xung phong vào nơi ác liệt nhất. Nụ cười của họ, ánh mắt của họ, là minh chứng cho một thế hệ không tiếc thân mình vì độc lập tự do.'},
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
      { type: 'image', content: '/images/hinh2-detail.png', aiHint: 'bombed out building' },
      { type: 'paragraph', content: 'Cả thế giới nín thở theo dõi diễn biến tại Quảng Trị. Báo chí quốc tế liên tục đưa tin về sự khốc liệt của cuộc chiến, gọi đây là một "địa ngục trần gian".' },
      { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'newspaper article war' },
      { type: 'paragraph', content: 'Sức mạnh của pháo binh, không quân được huy động tối đa. Bầu trời Quảng Trị không một phút ngớt tiếng gầm rú của máy bay và bom đạn. Nhưng ý chí của con người lại mạnh hơn cả thép gang.'},
      { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'artillery firing' },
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
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'soldiers carrying supplies' },
        { type: 'paragraph', content: 'Hậu phương dốc toàn lực chi viện cho tiền tuyến. Những chuyến hàng vượt qua mưa bom bão đạn, mỗi cân gạo, mỗi viên đạn đều thấm đẫm mồ hôi và cả máu của những người dân yêu nước.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'medical aid war' },
        { type: 'paragraph', content: 'Trong điều kiện thiếu thốn, các y bác sĩ đã thực hiện những ca phẫu thuật không tưởng, cứu sống nhiều chiến sĩ ngay tại chiến hào. Lòng quả cảm của họ cũng là một phần của bản hùng ca bất tử.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'soldier letter home' },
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
        { type: 'image', content: '/images/hinh4-detail.png', aiHint: 'soldiers raising flag' },
        { type: 'paragraph', content: 'Cuộc chiến đã để lại những mất mát to lớn. Hàng ngàn chiến sĩ đã mãi mãi nằm lại nơi đây. Tên các anh đã hóa thành tên đất nước, máu các anh đã hòa vào lòng đất mẹ để Tổ quốc được nở hoa độc lập.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'war cemetery graves' },
        { type: 'paragraph', content: 'Ngày nay, Thành Cổ Quảng Trị là một đài tưởng niệm khổng lồ, một ngôi mộ chung không nấm mồ. Dòng sông Thạch Hãn vẫn chảy, như đang kể mãi câu chuyện về 81 ngày đêm huyền thoại.'},
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'memorial monument' },
        { type: 'paragraph', content: 'Thành cổ Quảng Trị trở thành biểu tượng vĩnh cửu của chủ nghĩa anh hùng cách mạng, một nốt nhạc bi tráng trong bản hùng ca thống nhất non sông. Một minh chứng cho khát vọng hòa bình và sự hy sinh bất tử của cả một dân tộc.'},
    ],
    icon: 'Flag',
    image: '/images/hinh4.png',
    aiHint: 'vietnam flag ruins',
    sound: '/sounds/solemn-music.mp3',
    videoUrl: '/Video/KhucViThanh.mp4'
  }
];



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
        { type: 'paragraph', content: 'Lực lượng của ta với tinh thần "Quyết tử cho Tổ quốc quyết sinh" đã bí mật, bất ngờ tấn công, tạo nên một khởi đầu đầy hào khí.' }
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
        { type: 'paragraph', content: 'Đêm xuống, dòng Thạch Hãn không lặng yên mà trở thành con đường sống, cũng là con đường tử. Những người lính trẻ, mình trần, ôm vũ khí, lương thực vượt sông trong làn đạn pháo của địch. Rất nhiều người đã vĩnh viễn nằm lại, hóa thành những con sóng bất tử để bảo vệ cho Thành cổ, cho Tổ quốc.' }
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
        { type: 'paragraph', content: 'Sau 81 ngày đêm, Thành cổ gần như bị san phẳng. Nhiệm vụ cầm chân, tiêu hao sinh lực địch đã hoàn thành. Lệnh rút lui được ban ra, không phải là một sự thất bại, mà là một quyết định chiến lược để chuẩn bị cho những thắng lợi to lớn hơn. Thành cổ Quảng Trị trở thành biểu tượng vĩnh cửu của chủ nghĩa anh hùng cách mạng, một nốt nhạc bi tráng trong bản hùng ca thống nhất non sông.' },
        { type: 'image', content: '/images/hinh4-detail.png', aiHint: 'soldiers raising flag' },
    ],
    icon: 'Flag',
    image: '/images/hinh4.png',
    aiHint: 'vietnam flag ruins',
    sound: '/sounds/solemn-music.mp3',
    videoUrl: '/Video/KhucViThanh.mp4'
  }
];

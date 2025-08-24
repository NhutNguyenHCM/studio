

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
};

export const timelineData: TimelineEvent[] = [
  {
    year: 'Con số & Cảm xúc',
    title: 'Những Con Số Lạnh Lùng, Những Trái Tim Rực Lửa',
    description: 'Trong 81 ngày đêm, nơi đây đã phải hứng chịu 328.000 tấn bom đạn, tương đương sức công phá của 7 quả bom nguyên tử Mỹ đã ném xuống Hiroshima.',
    detailContent: [
        { type: 'paragraph', content: 'Thành Cổ Quảng Trị, mảnh đất chỉ rộng chưa đầy 3 cây số vuông, đã phải gánh chịu một khối lượng bom đạn không thể tưởng tượng. Trung bình mỗi ngày, không quân Mỹ thực hiện 150-170 lần xuất kích, ném xuống hàng ngàn tấn bom. Mật độ hỏa lực dày đặc đến mức, có những lúc, các chiến sĩ phải dùng chính thân mình để che chắn cho đồng đội, dùng sự sống để mở đường máu.' },
        { type: 'image', content: '/images/hinh1.png', aiHint: 'bombed out building', caption: 'Đất đá bị cày xới, biến dạng dưới sức công phá của bom B-52.' },
        { type: 'paragraph', content: 'Mỗi mét vuông đất tại Thành Cổ thấm đẫm 1 tấn bom. Mỗi chiến sĩ trong 81 ngày đêm ấy đã phải hứng chịu trung bình 100 quả bom, 200 quả đạn pháo. Những con số không biết nói dối, chúng kể một câu chuyện về địa ngục trần gian, nhưng cũng chính trong địa ngục ấy, ý chí con người đã tỏa sáng hơn bao giờ hết.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'soldier looking up sky', caption: 'Bầu trời Quảng Trị không một phút ngớt tiếng gầm rú của máy bay.' },
    ],
    icon: 'Swords',
    image: '/images/hinh2.png',
    aiHint: 'citadel ruins fire',
    sound: '/sounds/intense-battle-sound.mp3',
  },
  {
    year: 'Tuổi trẻ & Bất tử',
    title: 'Tuổi 20 Hóa Sóng Nước',
    description: 'Hàng ngàn chiến sĩ, phần lớn ở lứa tuổi mười tám, đôi mươi, đã vĩnh viễn nằm lại nơi dòng sông Thạch Hãn. Tuổi xuân của các anh đã hóa thành bất tử.',
    detailContent: [
      { type: 'paragraph', content: 'Độ tuổi trung bình của các chiến sĩ hy sinh tại Thành Cổ là 22, nhiều người chỉ mới 18. Họ mang theo hoài bão, tình yêu và cả những ước mơ dang dở vào trận chiến. Những lá thư viết vội gửi về hậu phương, thấm đẫm tình yêu thương và lời hứa quyết tử cho Tổ quốc, đã trở thành những kỷ vật vô giá.' },
      { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'soldier writing letter', caption: 'Một lá thư từ chiến trường, kết nối giữa sự sống và cái chết.' },
      { type: 'paragraph', content: 'Dòng sông Thạch Hãn trở thành nhân chứng bi tráng. Đêm đêm, những người lính trẻ mình trần, ôm vũ khí, lương thực vượt sông trong làn đạn pháo của địch. Nhiều người đã không bao giờ trở về, máu của các anh đã hòa vào dòng nước, để lại lời nhắn nhủ cho muôn đời sau: "Đò lên Thạch Hãn ơi... chèo nhẹ. Đáy sông còn đó bạn tôi nằm."' },
      { type: 'image', content: '/images/hinh3.png', aiHint: 'river night battle', caption: 'Dòng Thạch Hãn - con đường tiếp viện và cũng là nơi an nghỉ của hàng ngàn liệt sĩ.' },
    ],
    icon: 'Shield',
    image: '/images/hinh3.png',
    aiHint: 'young soldier portrait serious',
    sound: '/sounds/river-ambience.mp3',
  },
  {
    year: 'Sự sống & Cái chết',
    title: 'Một Mét Vuông - Máu và Hoa',
    description: 'Tại Thành Cổ, mỗi mét vuông đất đều được đổi bằng sinh mạng. Nhưng chính từ sự hy sinh ấy, hoa độc lập đã nở rộ trên mảnh đất quê hương.',
    detailContent: [
        { type: 'paragraph', content: '81 ngày đêm, 13.000 bộ đội và dân quân tự vệ Quảng Trị đã đối đầu với hơn 50.000 quân địch được trang bị vũ khí hiện đại. Cuộc chiến giành giật từng mét đất diễn ra vô cùng ác liệt. Có những vị trí, một ngày có tới 10 trận đánh lớn nhỏ. Giành được đất đã khó, giữ được còn khó hơn vạn lần.' },
        { type: 'image', content: '/images/hinh4.png', aiHint: 'hand holding soil', caption: 'Mỗi tấc đất là một tấc máu, một tấc đời.' },
        { type: 'paragraph', content: 'Ước tính, hơn 10.000 chiến sĩ đã hy sinh tại mặt trận Quảng Trị, phần lớn trong số họ nằm lại tại Thành Cổ và đôi bờ Thạch Hãn. Xương máu của các anh đã hòa vào lòng đất mẹ, để hôm nay, trên chính mảnh đất bị tàn phá ấy, sự sống lại hồi sinh, cây cối đâm chồi, và hoa hòa bình lại nở.' },
        { type: 'image', content: '/images/hinh4-detail.png', aiHint: 'flowers growing ruins', caption: 'Sự sống nảy mầm từ trong đổ nát, biểu tượng cho sự bất diệt.' },
    ],
    icon: 'Mountain',
    image: '/images/hinh1-detail.png',
    aiHint: 'soldiers in trench',
    sound: '/sounds/battle-sound.mp3',
  },
  {
    year: 'Hòa bình & Tưởng nhớ',
    title: 'Lời Nhắn Gửi Tương Lai',
    description: 'Thành Cổ không còn là một pháo đài quân sự, mà đã trở thành một Đài Tưởng Niệm, một ngôi mộ chung không nấm mồ, nhắc nhở về giá trị của hòa bình.',
    detailContent: [
        { type: 'paragraph', content: 'Cuộc chiến đã lùi xa, nhưng dư âm của 81 ngày đêm vẫn còn vang vọng. Thành Cổ Quảng Trị giờ đây là một không gian thiêng liêng, nơi người ta đến không phải để tham quan một di tích, mà để cúi mình trước sự hy sinh của cả một thế hệ.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'veteran visiting memorial', caption: 'Những cựu chiến binh trở về thăm lại chiến trường xưa.' },
        { type: 'paragraph', content: 'Cuộc chiến tại Thành Cổ đã góp một phần quyết định vào thắng lợi trên bàn đàm phán Hội nghị Paris, khẳng định ý chí và chủ quyền của dân tộc Việt Nam. Sự hy sinh của các anh không hề vô nghĩa. Đó là viên gạch nền móng cho hòa bình, thống nhất và độc lập hôm nay.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'peace monument', caption: 'Đài tưởng niệm Thành Cổ - biểu tượng của khát vọng hòa bình.' },
        { type: 'paragraph', content: 'Xin hãy đi nhẹ, nói khẽ, và dành một phút mặc niệm khi đến nơi đây. Dưới mỗi bước chân của chúng ta là xương máu của những người con đã ngã xuống. Lịch sử không phải để khép lại, mà để mở ra những bài học cho tương lai.'},
    ],
    icon: 'Flag',
    image: '/images/hinh4-detail.png',
    aiHint: 'vietnam flag ruins',
    sound: '/sounds/solemn-music.mp3',
  }
];

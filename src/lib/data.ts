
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
    title: 'Địa Ngục Trần Gian',
    description: 'Trong 81 ngày đêm, nơi đây đã phải hứng chịu 328.000 tấn bom đạn, tương đương sức công phá của 7 quả bom nguyên tử Mỹ đã ném xuống Hiroshima.',
    detailContent: [
        { type: 'paragraph', content: 'Thành Cổ Quảng Trị, mảnh đất chỉ rộng chưa đầy 3 cây số vuông, đã phải gánh chịu một khối lượng bom đạn không thể tưởng tượng: 328.000 tấn. Con số đó tương đương với sức công phá của 7 quả bom nguyên tử mà Mỹ đã ném xuống Hiroshima. Bầu trời Quảng Trị không một phút ngớt tiếng gầm rú của máy bay, mặt đất không một giây ngừng rung chuyển vì bom pháo. Đây không chỉ là một trận chiến, đây là địa ngục trần gian được tạo ra bởi sắt thép.' },
        { type: 'image', content: '/images/Con số & Cảm xúc.jpg', aiHint: 'bombed out building', caption: 'Đất đá bị cày xới, biến dạng dưới sức công phá của bom B-52.' },
        { type: 'paragraph', content: 'Mỗi mét vuông đất tại Thành Cổ đã oằn mình gánh chịu trung bình 1 tấn bom. Mỗi chiến sĩ trong 81 ngày đêm ấy đã phải đối mặt với 100 quả bom, 200 quả đạn pháo. Nhưng chính trong địa ngục ấy, ý chí con người đã tỏa sáng hơn bao giờ hết, biến những con người bằng xương bằng thịt trở thành những pháo đài thép.' },
        { type: 'image', content: '/images/b52.avif', aiHint: 'soldier looking up sky', caption: 'Bầu trời không yên tĩnh, mặt đất không bình yên.' },
        { type: 'paragraph', content: 'Sự hủy diệt vật chất là tuyệt đối, nhưng sức mạnh tinh thần là bất khả xâm phạm. Lịch sử đã ghi nhận đây là một trong những trận chiến có mật độ hỏa lực cao nhất trong lịch sử chiến tranh thế giới. Nhưng lịch sử cũng phải cúi mình ghi nhận lòng quả cảm vô song của những người lính đã bám trụ đến cùng, để bảo vệ từng tấc đất thiêng liêng của Tổ quốc.' },
        { type: 'image', content: '/images/hungchiu.webp', aiHint: 'peace monument', caption: 'Hình ảnh Thành cổ sau trận chiến vì hứng chịu bom đạn của kẻ thù.' },
    ],
    icon: 'Swords',
    image: '/images/Con số & Cảm xúc.jpg',
    aiHint: 'citadel ruins fire',
    sound: '/sounds/intense-battle-sound.mp3',
  },
  {
    year: 'Tuổi Trẻ Tương Lai & Thực Tại Tàn Khốc',
    title: 'Thế Hệ Bất Diệt',
    description: 'Hàng ngàn chiến sĩ, phần lớn ở lứa tuổi mười tám, đôi mươi, đã vĩnh viễn nằm lại nơi dòng sông Thạch Hãn. Tuổi xuân của các anh đã hóa thành bất tử.',
    detailContent: [
      { type: 'paragraph', content: 'Độ tuổi trung bình của các chiến sĩ hy sinh tại Thành Cổ là 22, nhiều người chỉ mới 18, 19 tuổi. Họ là những chàng trai Hà Nội, những sinh viên vừa rời ghế nhà trường, mang theo cây đàn ghi-ta, những trang sách và cả những mối tình đầu còn dang dở vào nơi lửa đạn. Những lá thư viết vội gửi về hậu phương, thấm đẫm tình yêu thương và lời hứa quyết tử cho Tổ quốc, đã trở thành những kỷ vật vô giá, những lời trăn trối của cả một thế hệ.' },
      { type: 'image', content: '/images/dhnn.jpg', aiHint: 'soldier writing letter', caption: 'Thầy trò trường ngoại ngữ (Đại học Ngoại ngữ, ĐH Quốc gia Hà Nội) chào nhau trước khi xe lăn bánh.' },
      { type: 'paragraph', content: 'Dòng sông Thạch Hãn trở thành nhân chứng bi tráng, một dòng sông hoa lửa, một ngôi mộ chung không nấm mồ. Đêm đêm, những người lính trẻ mình trần, ôm vũ khí, lương thực vượt sông trong làn đạn pháo dày đặc của địch. Nhiều người đã không bao giờ cập được bờ bên kia. Máu của các anh đã hòa vào dòng nước, nhuộm đỏ phù sa, để lại lời nhắn nhủ xé lòng cho hậu thế: "Đò lên Thạch Hãn ơi... chèo nhẹ. Đáy sông còn đó bạn tôi nằm. Có tuổi hai mươi thành sóng nước. Vỗ yên bờ, mãi mãi ngàn năm."' },
      { type: 'image', content: '/images/thachhan.webp', aiHint: 'river night battle', caption: 'Dòng Thạch Hãn - con đường tiếp viện và cũng là nơi an nghỉ của hàng ngàn liệt sĩ.' },
      { type: 'paragraph', content: 'Các anh đã nằm lại, nhưng tuổi hai mươi của các anh không chìm vào quên lãng. Nó đã hóa thành những con sóng bất tử, mãi mãi vỗ về mảnh đất quê hương, nhắc nhở chúng ta về một thế hệ đã sống và chết cho màu cờ Tổ quốc được mãi tung bay.'},
      { type: 'image', content: '/images/lacquan.webp', aiHint: 'river night battle', caption: 'Giữa hoang tàn do bom đạn nơi chiến địa, các chiến sĩ vẫn lạc quan, tươi cười.' },
    ],
    icon: 'Shield',
    image: '/images/dhnn.jpg',
    aiHint: 'young soldier portrait serious',
    sound: '/sounds/river-ambience.mp3',
  },
  {
    year: 'Sống & Chết',
    title: 'Mét Đất, Mét Đạn',
    description: 'Tại Thành Cổ, mỗi mét vuông đất đều được đổi bằng sinh mạng. Nhưng chính từ sự hy sinh ấy, hoa độc lập đã nở rộ trên mảnh đất quê hương.',
    detailContent: [
        { type: 'paragraph', content: '81 ngày đêm, cuộc chiến giành giật từng tấc đất, từng công sự, từng bức tường thành diễn ra vô cùng ác liệt. Ranh giới giữa sự sống và cái chết mỏng manh như một làn khói. Một ngày có tới hàng chục trận đánh lớn nhỏ. Giành được đất đã khó, giữ được còn khó hơn vạn lần. Có những vị trí, ngày hôm nay ta chiếm được, đêm địch phản công, sáng hôm sau ta lại giành lại. Mỗi mét vuông đất Thành Cổ là một mét vuông máu và hoa.' },
        { type: 'image', content: '/images/metdat.jpeg', aiHint: 'hand holding soil', caption: 'Các chiến sĩ phân đội 3 kiên cường bám trụ diệt địch, bảo vệ từng tấc đất trong thị xã Quảng Trị. Ảnh: Phạm Hoạt/TTXVN' },
        { type: 'paragraph', content: 'Ước tính, hơn 10.000 chiến sĩ đã vĩnh viễn nằm lại ở mặt trận Quảng Trị, phần lớn trong số họ hòa mình vào lòng đất Thành Cổ và đôi bờ Thạch Hãn. Xương máu của các anh đã trở thành một phần của đất mẹ, để hôm nay, trên chính mảnh đất bị tàn phá khốc liệt ấy, sự sống lại hồi sinh. Cây cối đâm chồi, và đóa hoa hòa bình lại nở, thắm đỏ như màu máu và rực rỡ như màu cờ chiến thắng.' },
        { type: 'image', content: '/images/bithuong.jpg', aiHint: 'flowers growing ruins', caption: 'Sự sống nảy mầm từ trong đổ nát, biểu tượng cho sự bất diệt.' },
    ],
    icon: 'Mountain',
    image: '/images/metdat.jpeg',
    aiHint: 'soldiers in trench',
    sound: '/sounds/battle-sound.mp3',
  },
  {
    year: 'Bàn Cờ Chính Trị',
    title: 'Di Sản Cho Tương Lai',
    description: 'Mỗi tấc đất được giữ vững ở Quảng Trị là một lợi thế trên bàn đàm phán Paris. Máu ở chiến trường đã tạo nên tiếng nói đanh thép trên mặt trận ngoại giao.',
    detailContent: [
        { type: 'paragraph', content: 'Cùng lúc với tiếng súng ở Quảng Trị, tại Paris, một cuộc chiến không khói súng nhưng không kém phần cam go đang diễn ra. Trên bàn đàm phán, bà Nguyễn Thị Bình, với tà áo dài và nụ cười điềm tĩnh, đã trở thành biểu tượng của một dân tộc không bao giờ cúi đầu. Mỗi tin thắng trận từ quê nhà là một "quả đấm thép" trên mặt trận ngoại giao.' },
        { type: 'image', content: '/images/madam-binh.jpg', aiHint: 'Nguyen Thi Binh Paris', caption: 'Bà Nguyễn Thị Bình tại Hội nghị Paris, người phụ nữ kiến tạo hòa bình.' },
        { type: 'paragraph', content: 'Sự kiên cường của các chiến sĩ tại Thành Cổ đã cho phái đoàn Việt Nam một vị thế vững chắc. Họ không đến để cầu xin hòa bình, họ đến để "mặc cả" cho độc lập và tự do. Mỗi điều khoản trong Hiệp định Paris, mỗi câu chữ được ký kết, đều được đánh đổi bằng xương máu của những người lính nơi quê nhà. Đó là cuộc mặc cả vĩ đại nhất, nơi giá trị là sinh mạng và phần thưởng là cả một dân tộc.' },
        { type: 'image', content: '/images/ky-ket.jpg', aiHint: 'Paris Peace Accords signing', caption: 'Lễ ký kết Hiệp định Paris - một chiến thắng của ý chí và trí tuệ Việt Nam.' },
        { type: 'paragraph', content: 'Xin hãy đi nhẹ, nói khẽ khi đến nơi đây. Dưới mỗi bước chân của chúng ta là xương máu của những người con đã ngã xuống. Lịch sử không phải để khép lại, mà để mở ra những bài học cho tương lai, để chúng ta biết trân quý hơn hai chữ "Hòa Bình" đã được đánh đổi bằng máu và trí tuệ.'},
    ],
    icon: 'Flag',
    image: '/images/hinh4-detail.png',
    aiHint: 'vietnam flag ruins',
    sound: '/sounds/solemn-music.mp3',
  },
  {
    year: 'Hòa bình & Tưởng nhớ',
    title: 'Di Sản Cho Tương Lai',
    description: 'Thành Cổ không còn là một pháo đài quân sự, mà đã trở thành một Đài Tưởng Niệm, một ngôi mộ chung không nấm mồ, nhắc nhở về giá trị của hòa bình.',
    detailContent: [
        { type: 'paragraph', content: 'Chiến tranh đã lùi xa, nhưng dư âm của 81 ngày đêm vẫn còn vang vọng. Thành Cổ Quảng Trị giờ đây là một không gian văn hóa, một tọa độ lửa của lương tri. Người ta đến đây không phải để tham quan một di tích, mà để cúi mình trước sự hy sinh của cả một thế hệ, để lắng nghe lời thì thầm của đất, của sông.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'veteran visiting memorial', caption: 'Những cựu chiến binh trở về thăm lại chiến trường xưa, lặng đi trong ký ức.' },
        { type: 'paragraph', content: 'Chiến thắng tại Thành Cổ đã góp một phần quyết định vào thắng lợi trên bàn đàm phán Hội nghị Paris, khẳng định ý chí sắt đá và chủ quyền thiêng liêng của dân tộc Việt Nam. Sự hy sinh của các anh chính là viên gạch nền móng vững chắc nhất cho hòa bình, thống nhất và độc lập hôm nay.' },
        { type: 'image', content: 'https://placehold.co/600x400.png', aiHint: 'peace monument', caption: 'Đài tưởng niệm Thành Cổ - một biểu tượng bất tử của khát vọng hòa bình.' },
        { type: 'paragraph', content: 'Xin hãy đi nhẹ, nói khẽ khi đến nơi đây. Dưới mỗi bước chân của chúng ta là xương máu của những người con đã ngã xuống. Lịch sử không phải để khép lại, mà để mở ra những bài học cho tương lai, để chúng ta biết trân quý hơn hai chữ "Hòa Bình" đã được đánh đổi bằng xương máu.'},
    ],
    icon: 'Flag',
    image: '/images/hinh4-detail.png',
    aiHint: 'vietnam flag ruins',
    sound: '/sounds/solemn-music.mp3',
  }
];

    

    
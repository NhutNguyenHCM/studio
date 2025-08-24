import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  title: 'Thành Cổ Quảng Trị - 81 Ngày Đêm Bất Tử',
  description: 'Một trang web tưởng niệm 81 ngày đêm chiến đấu tại Thành cổ Quảng Trị - Mùa hè đỏ lửa 1972. Một bản hùng ca về lòng dũng cảm và sự hy sinh.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <head>
        {/* Google Fonts links are removed as we are using local fonts now */}
      </head>
      <body className="antialiased">
        <div className="background-image-container" />
        <audio id="background-audio" loop>
          <source src="/congidephon.mp3" type="audio/mpeg" />
          Trình duyệt của bạn không hỗ trợ phát âm thanh.
        </audio>
        {children}
        <Toaster />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('DOMContentLoaded', function() {
                var audio = document.getElementById('background-audio');
                var playPromise = audio.play();
                if (playPromise !== undefined) {
                  playPromise.then(_ => {
                    // Autoplay started!
                  }).catch(error => {
                    // Autoplay was prevented.
                    // We can add a play button here if needed.
                    console.log('Autoplay prevented: ', error);
                  });
                }
              });
            `,
          }}
        />
      </body>
    </html>
  );
}

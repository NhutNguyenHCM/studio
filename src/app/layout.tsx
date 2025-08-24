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
      <body className="font-body antialiased">
        <div className="background-image-container" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}

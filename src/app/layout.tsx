
"use client";

import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster"
import { AudioControl } from '@/components/audio-control';
import { useEffect } from 'react';
import { initializeAnalytics } from '@/lib/firebase';

// This is a client component to safely initialize analytics
function FirebaseAnalyticsProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initializeAnalytics();
  }, []);

  return <>{children}</>;
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Google Fonts links are removed as we are using local fonts now */}
        <title>Thành Cổ 81 ngày đêm</title>
        <meta name="description" content="Một trang web tưởng niệm 81 ngày đêm chiến đấu tại Thành cổ Quảng Trị - Mùa hè đỏ lửa 1972. Một bản hùng ca về lòng dũng cảm và sự hy sinh." />
      </head>
      <body className="antialiased">
        <FirebaseAnalyticsProvider>
          <div className="background-image-container" />
          <audio id="background-audio" loop>
            <source src="/congidephon.mp3" type="audio/mpeg" />
            Trình duyệt của bạn không hỗ trợ phát âm thanh.
          </audio>
          <AudioControl />
          {children}
          <Toaster />
        </FirebaseAnalyticsProvider>
      </body>
    </html>
  );
}

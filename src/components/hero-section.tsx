
"use client";

import { useEffect, useState } from 'react';
import { StarIcon } from '@/components/icons/star';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { useRef } from 'react';
import { cn } from '@/lib/utils';


export function HeroSection() {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => {
    // Check if window is defined (runs only on client)
    if (typeof window !== "undefined") {
      setOffsetY(window.pageYOffset);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const h1Ref = useRef<HTMLHeadingElement>(null);
  const isH1Visible = useOnScreen(h1Ref, '-50px');

  return (
    <section className="relative flex h-[100svh] w-full flex-col items-center justify-center text-center">
      <div 
        className="absolute inset-0 z-0 bg-background"
        style={{ 
          transform: `translateY(${offsetY * 0.5}px)` 
        }}
      >
        <Image
          src="https://storage.googleapis.com/project-os-prod/images/456951a1-f33a-4422-b5b6-735999815b94"
          alt="Bối cảnh Thành cổ Quảng Trị"
          data-ai-hint="Quang Tri citadel ruins"
          fill
          priority
          className="object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center p-4">
        <div className="mb-4 flex items-center gap-2">
            <StarIcon className="h-8 w-8 text-accent" />
        </div>
        <h1 ref={h1Ref} className={cn("font-headline text-5xl font-bold text-primary md:text-7xl lg:text-8xl transition-all duration-1000", isH1Visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8")}>
          Thành Cổ Quảng Trị <span className={cn("transition-opacity duration-1000 delay-500", isH1Visible ? "opacity-100" : "opacity-0")}>Bất Tử</span>
        </h1>
        <p className="mt-4 max-w-2xl font-body text-lg text-foreground/80 md:text-xl">
          Bản anh hùng ca về 81 ngày đêm máu và hoa, nơi ý chí và lòng quả cảm đã hóa thành bất tử.
        </p>
      </div>
      <DynamicQuote />
    </section>
  );
}

function DynamicQuote() {
    const quote = "Đò lên Thạch Hãn ơi... chèo nhẹ. Đáy sông còn đó bạn tôi nằm. Có tuổi hai mươi thành sóng nước. Vỗ yên bờ, bãi mãi ngàn năm.";
    const [displayedQuote, setDisplayedQuote] = useState('');
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
        let index = 0;
        let animationFrameId: number;
        let startTime: number;

        const animate = (timestamp: number) => {
            if (startTime === undefined) {
                startTime = timestamp;
            }
            const elapsed = timestamp - startTime;

            if (elapsed > 50) {
                startTime = timestamp;
                if (index < quote.length) {
                    setDisplayedQuote(quote.substring(0, index + 1));
                    index++;
                } else {
                    setIsAnimating(false);
                    return;
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };
        
        if (isAnimating) {
            animationFrameId = requestAnimationFrame(animate);
        }

        return () => cancelAnimationFrame(animationFrameId);
    }, [isAnimating, quote]);

    return (
        <blockquote 
            className="absolute bottom-10 z-10 mx-auto max-w-3xl p-4 text-center"
            onClick={() => {
                if (!isAnimating) {
                    setDisplayedQuote('');
                    setIsAnimating(true);
                }
            }}
        >
            <p className="font-headline text-xl italic text-foreground/90 md:text-2xl min-h-[90px]">
                &ldquo;{displayedQuote}
                {isAnimating && <span className="animate-pulse ml-1">|</span>}
                &rdquo;
            </p>
            <footer className="mt-2 text-sm text-foreground/70">- Lê Bá Dương -</footer>
        </blockquote>
    );
}

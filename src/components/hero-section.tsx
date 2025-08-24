
"use client";

import { useEffect, useState, useRef } from 'react';
import { StarIcon } from '@/components/icons/star';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';


export function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(sectionRef, '-50px');

  return (
    <section ref={sectionRef} className="scroll-section w-full flex-col items-center justify-center text-center">
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent"></div>
      <div className="relative z-10 flex flex-col items-center p-4">
        <div className="mb-4 flex items-center gap-2">
            <StarIcon className="h-8 w-8 text-accent" />
        </div>
        <h1 className={cn("font-headline text-5xl font-bold text-primary drop-shadow-md md:text-7xl lg:text-8xl transition-all duration-1000 relative", isVisible ? "opacity-100" : "opacity-0")}>
          <span className={cn("transition-all duration-1000", isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4")}>
            Thành Cổ
          </span>
          <AnimatedText isVisible={isVisible} />
        </h1>
        <p className="mt-24 max-w-2xl font-body text-lg text-foreground/90 drop-shadow-sm md:text-xl lg:mt-32">
          Mùa hè đỏ lửa 1972, Thành cổ Quảng Trị trở thành tâm điểm của cuộc chiến, nơi mỗi mét đất là một sinh mạng, mỗi viên gạch thấm đẫm máu đào. Suốt 81 ngày đêm, các chiến sĩ đã giữ vững lời thề "Còn người, còn trận địa", viết nên bản tráng ca về lòng quả cảm và sự hy sinh tột cùng cho non sông thống nhất.
        </p>
      </div>
      <DynamicQuote />
    </section>
  );
}

function AnimatedText({ isVisible }: { isVisible: boolean }) {
    const text = "Bất Tử";
    const [displayedText, setDisplayedText] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (isVisible && !isAnimating) {
            setIsAnimating(true);
            setDisplayedText('');
        }
    }, [isVisible, isAnimating]);

    useEffect(() => {
        if (!isAnimating) return;

        const intervalId = setInterval(() => {
            setDisplayedText((prev) => {
                if (prev.length < text.length) {
                    return text.substring(0, prev.length + 1);
                } else {
                    clearInterval(intervalId);
                    setIsAnimating(false);
                    return prev;
                }
            });
        }, 250); // Tốc độ viết chữ

        return () => clearInterval(intervalId);
    }, [isAnimating, text]);

    return (
        <span className={cn(
            "absolute -bottom-8 right-[-2.5rem] block text-4xl md:-bottom-12 md:right-[-4rem] md:text-6xl lg:-bottom-16 lg:right-[-5rem] lg:text-7xl transition-all duration-1000 delay-500",
            isVisible ? "opacity-100" : "opacity-0"
        )}>
            {displayedText}
            {isAnimating && <span className="animate-pulse ml-1">|</span>}
        </span>
    );
}

function DynamicQuote() {
    const quote = "Đò lên Thạch Hãn ơi... chèo nhẹ. Đáy sông còn đó bạn tôi nằm. Có tuổi hai mươi thành sóng nước. Vỗ yên bờ, bãi mãi ngàn năm.";
    const [displayedQuote, setDisplayedQuote] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);
    
    useEffect(() => {
        if (isMounted) {
            setIsAnimating(true);
        }
    }, [isMounted])

    useEffect(() => {
        if (!isAnimating || !isMounted) return;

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
                    cancelAnimationFrame(animationFrameId);
                    return;
                }
            }
            animationFrameId = requestAnimationFrame(animate);
        };
        
        animationFrameId = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isAnimating, isMounted, quote]);

    if (!isMounted) {
        return (
             <blockquote className="absolute bottom-10 z-10 mx-auto max-w-3xl p-4 text-center">
                <p className="font-body text-xl italic text-foreground/90 drop-shadow-sm md:text-2xl min-h-[90px]">
                    &ldquo;&rdquo;
                </p>
                <footer className="mt-2 text-sm text-foreground/70">- Lê Bá Dương -</footer>
            </blockquote>
        );
    }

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
            <p className="font-body text-xl italic text-foreground/90 drop-shadow-sm md:text-2xl min-h-[90px]">
                &ldquo;{displayedQuote}
                {isAnimating && <span className="animate-pulse ml-1">|</span>}
                &rdquo;
            </p>
            <footer className="mt-2 text-sm text-foreground/70">- Lê Bá Dương -</footer>
        </blockquote>
    );
}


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
        <div className={cn(
            "mb-4 flex items-center gap-2 transition-all duration-700 delay-200",
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'
            )}>
            <StarIcon className="h-8 w-8 text-accent animate-pulse-star" />
        </div>
        <h1 className={cn("font-headline text-6xl font-bold text-primary drop-shadow-md md:text-8xl lg:text-9xl transition-all duration-1000 relative", isVisible ? "opacity-100" : "opacity-0")}>
          <span className={cn("transition-all duration-1000 inline-block", isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4")}>
            Thành Cổ
          </span>
          <AnimatedText isVisible={isVisible} />
        </h1>
        
        <DynamicQuote />

        <p className={cn(
            "mt-8 max-w-3xl font-body text-xl text-foreground/90 drop-shadow-sm md:text-2xl transition-all duration-1000 delay-1000",
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        )}>
          Mùa hè đỏ lửa 1972, Thành cổ Quảng Trị trở thành tâm điểm của cuộc chiến, nơi mỗi mét đất là một sinh mạng, mỗi viên gạch thấm đẫm máu đào. Suốt 81 ngày đêm, các chiến sĩ đã giữ vững lời thề "Còn người, còn trận địa", viết nên bản tráng ca về lòng quả cảm và sự hy sinh tột cùng cho non sông thống nhất.
        </p>
      </div>
    </section>
  );
}

function AnimatedText({ isVisible }: { isVisible: boolean }) {
    const text = "Bất Tử";

    return (
        <span className={cn(
            "absolute -bottom-8 right-[-2.5rem] block text-5xl md:-bottom-12 md:right-[-4rem] md:text-7xl lg:-bottom-16 lg:right-[-5rem] lg:text-8xl"
        )}>
           <span className="inline-block">
                {text.split('').map((char, index) => (
                    <span
                        key={index}
                        className={cn(
                            "inline-block transition-all duration-500",
                            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        )}
                        style={{ transitionDelay: `${500 + index * 100}ms` }}
                    >
                        {char === ' ' ? '\u00A0' : char}
                    </span>
                ))}
            </span>
        </span>
    );
}

function DynamicQuote() {
    const quote = "Đò lên Thạch Hãn ơi... chèo nhẹ. Đáy sông còn đó bạn tôi nằm. Có tuổi hai mươi thành sóng nước. Vỗ yên bờ, mãi mãi ngàn năm.";
    const [displayedQuote, setDisplayedQuote] = useState('');
    const [isAnimating, setIsAnimating] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);
    
    useEffect(() => {
        if (isMounted) {
            // Delay starting the animation
            const timer = setTimeout(() => setIsAnimating(true), 1000);
            return () => clearTimeout(timer);
        }
    }, [isMounted])

    useEffect(() => {
        if (!isAnimating || !isMounted) return;

        let index = 0;
        const intervalId = setInterval(() => {
            setDisplayedQuote(quote.substring(0, index + 1));
            index++;
            if (index >= quote.length) {
                clearInterval(intervalId);
                setIsAnimating(false);
            }
        }, 50); // Typing speed

        return () => clearInterval(intervalId);
    }, [isAnimating, isMounted, quote]);

    if (!isMounted) {
        return <div className="min-h-[118px]">&nbsp;</div>; // Placeholder to prevent layout shift
    }

    return (
        <blockquote 
            className="mt-24 z-10 mx-auto max-w-3xl p-4 text-center cursor-pointer"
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

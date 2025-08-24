
"use client"
import { StarIcon } from '@/components/icons/star';
import { useEffect, useState, useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';


export function Footer() {
    const footerRef = useRef<HTMLDivElement>(null);
    const isVisible = useOnScreen(footerRef, '-50px');
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        // This effect can be removed if we only set the year once.
        // Or kept if we want it to update for some reason (unlikely for a year).
    }, []);

    return (
        <footer ref={footerRef} className="scroll-section w-full">
            <div className="container mx-auto flex flex-col items-center justify-center text-center text-foreground/80 p-4">
                <div className={cn("flex items-center gap-2 mb-4 transition-all duration-700", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
                    <StarIcon className="h-8 w-8 text-accent animate-pulse-star" />
                </div>
                <h2 className={cn("font-headline text-6xl md:text-7xl font-bold text-primary drop-shadow-md transition-all duration-700 delay-200", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
                    Thành Cổ Quảng Trị
                </h2>
                <div className={cn("mt-6 max-w-3xl transition-all duration-700 delay-500", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
                    <blockquote className="mb-4">
                        <p className="text-2xl font-body italic">
                            "Xin một nén nhang cho những linh hồn đã hóa thành sóng nước Thạch Hãn, cho những người con đã ngã xuống vì màu cờ đỏ thắm."
                        </p>
                    </blockquote>
                    <p className="text-xl font-body">
                        Lịch sử không phải để khép lại, mà để mở ra những bài học cho tương lai, để chúng ta biết trân quý hơn hai chữ "Hòa Bình".
                    </p>
                </div>
                <p className={cn("mt-8 text-base text-muted-foreground transition-all duration-700 delay-700", isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4")}>
                    &copy; {year} Nhựt Nguyễn. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

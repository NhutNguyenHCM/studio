
"use client"
import { StarIcon } from '@/components/icons/star';
import { useEffect, useState } from 'react';

export function Footer() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="scroll-section w-full">
            <div className="container mx-auto flex flex-col items-center justify-center text-center text-foreground/80 p-4">
                <div className="flex items-center gap-2 mb-4">
                    <StarIcon className="h-8 w-8 text-accent" />
                </div>
                <h2 className="font-headline text-5xl md:text-6xl font-bold text-primary drop-shadow-md">
                    Thành Cổ Quảng Trị
                </h2>
                <blockquote className="mt-6 max-w-2xl">
                    <p className="text-xl font-body italic">
                        "Xin một nén nhang cho những linh hồn đã hóa thành sóng nước Thạch Hãn, cho những người con đã ngã xuống vì màu cờ đỏ thắm."
                    </p>
                </blockquote>
                <p className="mt-8 text-sm text-muted-foreground">
                    &copy; {year || ''} Nhựt Nguyễn. All rights reserved.
                </p>
            </div>
        </footer>
    )
}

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
            <div className="container mx-auto flex flex-col items-center justify-center text-center text-foreground/80">
                <div className="flex items-center gap-2 mb-2">
                    <StarIcon className="h-6 w-6 text-accent" />
                </div>
                <p className="font-headline text-lg font-semibold">Thành Cổ Quảng Trị</p>
                <p className="text-sm">
                    Xin một nén nhang cho những linh hồn đã hóa thành sóng nước Thạch Hãn, cho những người con đã ngã xuống vì màu cờ đỏ thắm.
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                    &copy; {year || new Date().getFullYear()} - Việt Sử Hùng Ca.
                </p>
            </div>
        </footer>
    )
}

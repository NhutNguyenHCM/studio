"use client"
import { StarIcon } from '@/components/icons/star';
import { useEffect, useState } from 'react';

export function Footer() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="w-full bg-primary/5 py-8 mt-16">
            <div className="container mx-auto flex flex-col items-center justify-center text-center text-foreground/80">
                <div className="flex items-center gap-2 mb-2">
                    <StarIcon className="h-6 w-6 text-accent" />
                </div>
                <p className="font-headline text-lg font-semibold">Việt Sử Hùng Ca</p>
                <p className="text-sm">
                    Tưởng nhớ và tri ân các anh hùng liệt sĩ đã hy sinh vì Tổ quốc.
                </p>
                <p className="mt-4 text-xs text-muted-foreground">
                    &copy; {year || new Date().getFullYear()} - All Rights Reserved.
                </p>
            </div>
        </footer>
    )
}

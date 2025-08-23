
"use client";

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import type { TimelineEvent } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { getSuggestedImage } from '@/app/actions';
import { Loader2, Wand2, Landmark, Swords, ScrollText, Flag, Sailboat, Mountain, Shield, Users } from 'lucide-react';
import type { SuggestTimelineImageOutput } from '@/ai/flows/suggest-timeline-image';
import type { LucideProps } from 'lucide-react';
import React from 'react';

const icons: { [key: string]: React.FC<LucideProps> } = {
  Sailboat,
  Landmark,
  Swords,
  ScrollText,
  Flag,
  Mountain,
  Shield,
  Users
};


interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export function TimelineItem({ event, index }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, '-100px');
  const isLeft = index % 2 !== 0;

  const [aiResult, setAiResult] = useState<SuggestTimelineImageOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAiSuggest = async () => {
    setIsLoading(true);
    setError(null);
    setAiResult(null);
    const result = await getSuggestedImage({ eventDescription: event.longDescription });
    if ('error' in result && result.error) {
        setError(result.error);
    } else if('suggestedImage' in result) {
        setAiResult(result);
    }
    setIsLoading(false);
  };
  
  const IconComponent = icons[event.icon];

  return (
    <div ref={ref} className="md:grid md:grid-cols-2 md:gap-8">
      <div className={cn(isLeft ? 'md:col-start-1 md:row-start-1' : 'md:col-start-2 md:row-start-1')}>
        <div
          className={cn(
            'relative transition-all duration-700 ease-out flex w-full items-center',
            isLeft ? 'justify-start' : 'justify-end',
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 ' + (isLeft ? '-translate-x-8' : 'translate-x-8')
          )}
        >
          <div className="w-full pl-12 md:pl-0">
             <Dialog onOpenChange={(open) => !open && setAiResult(null)}>
              <DialogTrigger asChild>
                <Card className="cursor-pointer transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between gap-4">
                        <p className="font-headline text-2xl font-bold text-primary">{event.year}</p>
                        {IconComponent && <IconComponent className="h-8 w-8 text-accent flex-shrink-0" />}
                    </div>
                    <CardTitle className="font-headline pt-2 text-2xl">{event.title}</CardTitle>
                    <CardDescription className="text-base">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md">
                        <Image src={event.image} alt={event.title} data-ai-hint={event.aiHint} fill className="object-cover" />
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-background">
                <DialogHeader>
                  <DialogTitle className="font-headline text-3xl text-primary">{event.title} - {event.year}</DialogTitle>
                  <DialogDescription className="pt-2 text-base text-foreground/80">{event.longDescription}</DialogDescription>
                </DialogHeader>
                <div className="mt-4">
                  <h3 className="font-headline text-xl text-foreground">Gợi ý hình ảnh từ AI</h3>
                  <p className="text-sm text-muted-foreground mb-4">Nhấn nút để AI gợi ý một hình ảnh minh họa dựa trên mô tả sự kiện.</p>
                  <Button onClick={handleAiSuggest} disabled={isLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                    {isLoading ? 'Đang xử lý...' : 'Gợi ý hình ảnh'}
                  </Button>
                  {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
                  {aiResult && (
                    <div className="mt-4 rounded-lg border bg-card p-4 animate-in fade-in-50">
                        <p className="mb-2 text-sm italic text-muted-foreground">{aiResult.reason}</p>
                        <div className="relative aspect-video w-full overflow-hidden rounded">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={aiResult.suggestedImage} alt="AI suggested image" className="object-cover w-full h-full" />
                        </div>
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import type { TimelineEvent, DetailContent } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Info } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { trackEvent } from '@/lib/firebase';


interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

const renderDetailItem = (item: DetailContent, key: string) => {
    if (item.type === 'paragraph') {
      return <p key={key} className="font-body text-2xl text-foreground/90">{item.content}</p>;
    }
    if (item.type === 'image') {
      return (
        <div key={key} className="flex flex-col gap-2">
            <div className="relative aspect-video w-full rounded-md overflow-hidden shadow-lg">
                <Image src={item.content} alt={`Detail image`} data-ai-hint={item.aiHint} fill className="object-cover" />
            </div>
            {item.caption && <p className="text-base italic text-muted-foreground text-center">{item.caption}</p>}
        </div>
      );
    }
    return null;
  };

export function TimelineItem({ event, index }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const isVisible = useOnScreen(ref, '-100px');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const hasBeenTracked = useRef(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted && isVisible && !hasBeenTracked.current) {
        trackEvent('scroll_to_section', { section_title: event.title });
        hasBeenTracked.current = true;
    }
  }, [isVisible, event.title, isMounted]);
  
  const isReversed = index % 2 !== 0;


  return (
    <div
      ref={ref}
      className={cn(
        'w-full max-w-5xl'
      )}
    >
      <Card className="bg-old-paper shadow-lg border overflow-hidden">
        <div className={cn("md:flex md:min-h-[500px]", isReversed ? "md:flex-row-reverse" : "md:flex-row")}>
            <div className={cn(
                "relative md:w-1/2 aspect-[4/3] md:aspect-auto w-full transition-all duration-1000 ease-in-out",
                isVisible ? "opacity-100 translate-x-0" : (isReversed ? "opacity-0 md:translate-x-4" : "opacity-0 md:-translate-x-4"), "md:h-auto"
                )}>
              <Image 
                src={event.image} 
                alt={event.title} 
                data-ai-hint={event.aiHint} 
                fill 
                className="object-cover" 
              />
            </div>
            <div className={cn(
                "flex flex-col md:w-1/2 transition-all duration-1000 ease-in-out delay-200",
                 isVisible ? "opacity-100 translate-x-0" : (isReversed ? "opacity-0 md:-translate-x-4" : "opacity-0 md:translate-x-4")
                )}>
              <CardHeader>
                <p className="text-xl font-bold text-primary">{event.year}</p>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription className="text-xl font-body">{event.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
                <div className="mt-4 flex justify-center">
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                       <DialogTrigger asChild>
                         <Button 
                            variant="outline" 
                            className="w-full max-w-xs"
                            onClick={() => trackEvent('view_details', { item_title: event.title })}
                          >
                           <Info className="mr-2" /> Chi tiết
                         </Button>
                       </DialogTrigger>
                       <DialogContent className="max-w-6xl h-[90svh] flex flex-col bg-old-paper p-0">
                          <DialogHeader className="p-6 pb-0 shrink-0">
                             <DialogTitle className="text-3xl">{event.title}</DialogTitle>
                          </DialogHeader>
                          <ScrollArea className="flex-1 px-6">
                            <div className="flex flex-col gap-8 py-4">
                               {Array.from({ length: Math.ceil(event.detailContent.length / 2) }).map((_, pairIndex) => {
                                 const item1 = event.detailContent[pairIndex * 2];
                                 const item2 = event.detailContent[pairIndex * 2 + 1];
                                 const isPairReversed = pairIndex % 2 !== 0;

                                 if (!item1) return null;

                                 return (
                                    <div 
                                        key={`pair-${pairIndex}`} 
                                        className={cn(
                                            "grid grid-cols-1 md:grid-cols-2 gap-8 items-center transition-all duration-700",
                                            isDialogOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                                        )}
                                        style={{ transitionDelay: `${pairIndex * 200}ms`}}
                                    >
                                        <div className={cn("flex flex-col justify-center gap-4", isPairReversed && "md:order-last")}>
                                            {renderDetailItem(item1, `pair-${pairIndex}-item-1`)}
                                        </div>
                                        {item2 && (
                                            <div className="flex flex-col justify-center gap-4">
                                                {renderDetailItem(item2, `pair-${pairIndex}-item-2`)}
                                            </div>
                                        )}
                                    </div>
                                 );
                               })}
                            </div>
                          </ScrollArea>
                       </DialogContent>
                     </Dialog>
                </div>
                {isMounted && <audio ref={audioRef} src={event.sound} preload="none"></audio>}
              </CardContent>
            </div>
        </div>
      </Card>
    </div>
  );
}

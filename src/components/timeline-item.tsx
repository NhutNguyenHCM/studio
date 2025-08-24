
"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import type { TimelineEvent, DetailContent } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Info, Video } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';


interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

const renderDetailItem = (item: DetailContent, key: string) => {
    if (item.type === 'paragraph') {
      return <p key={key} className="text-lg text-foreground/90">{item.content}</p>;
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
  
  const isReversed = index % 2 !== 0;


  return (
    <div
      ref={ref}
      className={cn(
        'w-full max-w-5xl'
      )}
    >
      <Card className="bg-background/80 backdrop-blur-sm overflow-hidden shadow-xl">
        <div className={cn("md:flex", isReversed ? "md:flex-row-reverse" : "md:flex-row")}>
            <div className={cn(
                "relative md:w-1/2 aspect-[4/3] md:aspect-auto w-full h-full transition-all duration-1000 ease-in-out delay-[1000ms]",
                isVisible ? "scale-100 opacity-100" : "scale-110 opacity-0"
                )}>
              <Image 
                src={event.image} 
                alt={event.title} 
                data-ai-hint={event.aiHint} 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="flex flex-col md:w-1/2">
              <CardHeader className={cn("transition-opacity duration-1000 delay-[1000ms]", isVisible ? "opacity-100" : "opacity-0")}>
                <p className="text-xl font-bold text-primary">{event.year}</p>
                 <div className="relative h-12 md:h-16">
                    <div className={cn(
                        "absolute w-full",
                        isVisible ? 'animate-zoom-and-move' : 'opacity-0'
                    )}>
                        <CardTitle className="text-2xl md:text-3xl">{event.title}</CardTitle>
                    </div>
                 </div>
                <CardDescription className="text-lg">{event.description}</CardDescription>
              </CardHeader>
              <CardContent className={cn("mt-auto transition-opacity duration-1000 delay-[1000ms]", isVisible ? "opacity-100" : "opacity-0")}>
                <div className="mt-4 flex flex-col sm:flex-row gap-2">
                    <Dialog>
                       <DialogTrigger asChild>
                         <Button variant="outline" className="w-full">
                           <Info className="mr-2" /> Chi tiết
                         </Button>
                       </DialogTrigger>
                       <DialogContent className="max-w-6xl h-[90svh] flex flex-col bg-background/90 backdrop-blur-sm p-0">
                          <DialogHeader className="p-6 pb-0 shrink-0">
                             <DialogTitle className="text-3xl text-primary">{event.title} - {event.year}</DialogTitle>
                          </DialogHeader>
                          <ScrollArea className="flex-1 px-6">
                            <div className="flex flex-col gap-8 py-4">
                               {Array.from({ length: Math.ceil(event.detailContent.length / 2) }).map((_, pairIndex) => {
                                 const item1 = event.detailContent[pairIndex * 2];
                                 const item2 = event.detailContent[pairIndex * 2 + 1];
                                 const isPairReversed = pairIndex % 2 !== 0;

                                 if (!item1) return null;

                                 return (
                                    <div key={`pair-${pairIndex}`} className={cn("grid grid-cols-1 md:grid-cols-2 gap-8 items-center")}>
                                        <div className={cn("flex flex-col gap-4", isPairReversed && "md:order-last")}>
                                            {renderDetailItem(item1, `pair-${pairIndex}-item-1`)}
                                        </div>
                                        {item2 && (
                                            <div className="flex flex-col gap-4">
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
                    {event.videoUrl && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="w-full">
                            <Video className="mr-2" /> Xem Video
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl bg-background/90 backdrop-blur-sm p-4">
                           <DialogHeader>
                               <DialogTitle className="sr-only">{event.title}</DialogTitle>
                           </DialogHeader>
                           <video src={event.videoUrl} controls className="w-full rounded-md aspect-video" />
                        </DialogContent>
                      </Dialog>
                    )}
                </div>
                <audio ref={audioRef} src={event.sound} preload="auto"></audio>
              </CardContent>
            </div>
        </div>
      </Card>
    </div>
  );
}


"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import type { TimelineEvent } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Info, Video } from 'lucide-react';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';


interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
}

export function TimelineItem({ event, index }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const isVisible = useOnScreen(ref, '-100px');

  const isReversed = index % 2 !== 0;

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-1000 ease-in-out w-full max-w-5xl',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      )}
    >
      <Card className="bg-card/80 backdrop-blur-sm overflow-hidden shadow-xl">
        <div className={cn("md:grid md:grid-cols-2", isReversed && "md:grid-cols-[1fr,auto] md:grid-flow-col-dense")}>
            <div className={cn(
                "relative aspect-[4/3] md:aspect-auto w-full h-full transition-transform duration-1000 ease-in-out",
                isReversed ? "md:col-start-2" : "md:col-start-1",
                isVisible ? "scale-100" : "scale-110"
                )}>
              <Image 
                src={event.image} 
                alt={event.title} 
                data-ai-hint={event.aiHint} 
                fill 
                className="object-cover" 
              />
            </div>
            <div className={cn("flex flex-col", isReversed ? "md:col-start-1 md:row-start-1" : "")}>
              <CardHeader>
                <p className="text-xl font-bold text-primary">{event.year}</p>
                <CardTitle className="pt-2 text-2xl md:text-3xl">{event.title}</CardTitle>
                <CardDescription className="text-base">{event.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto">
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
                          <ScrollArea className="flex-1">
                              <div className="p-6 pt-2 text-base text-foreground/80 grid md:grid-cols-2 gap-x-8 gap-y-4">
                                {event.detailContent.map((item, idx) => (
                                  <div key={idx} className="space-y-2">
                                    {item.type === 'paragraph' && (
                                      <p>{item.content}</p>
                                    )}
                                    {item.type === 'image' && (
                                      <div className="relative aspect-video w-full rounded-md overflow-hidden my-2 shadow-lg">
                                        <Image src={item.content} alt={`${event.title} detail ${idx}`} data-ai-hint={item.aiHint} fill className="object-cover" />
                                      </div>
                                    )}
                                  </div>
                                ))}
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

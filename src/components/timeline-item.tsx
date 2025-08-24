
"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import type { TimelineEvent } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Landmark, Swords, ScrollText, Flag, Mountain, Shield, Users, Info, Video } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import React from 'react';
import { Button } from './ui/button';

const icons: { [key: string]: React.FC<LucideProps> } = {
  Sailboat: Mountain, // Placeholder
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

export function TimelineItem({ event }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const isVisible = useOnScreen(ref, '-100px');

  const IconComponent = icons[event.icon];

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-1000 w-full max-w-5xl',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      )}
    >
      <Card className="bg-card/80 backdrop-blur-sm overflow-hidden">
        <div className="md:grid md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto w-full h-full">
              <Image 
                src={event.image} 
                alt={event.title} 
                data-ai-hint={event.aiHint} 
                fill 
                className="object-cover" 
              />
            </div>
            <div className="flex flex-col">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xl font-bold text-primary">{event.year}</p>
                  {IconComponent && <IconComponent className="h-8 w-8 text-accent flex-shrink-0" />}
                </div>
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
                       <DialogContent className="max-w-2xl bg-background/90 backdrop-blur-sm">
                         <DialogHeader>
                           <DialogTitle className="font-headline text-3xl text-primary">{event.title} - {event.year}</DialogTitle>
                           <DialogDescription className="pt-2 text-base text-foreground/80 max-h-[60vh] overflow-y-auto">{event.longDescription}</DialogDescription>
                         </DialogHeader>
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
                              <DialogTitle className="font-headline text-3xl text-primary sr-only">{event.title}</DialogTitle>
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

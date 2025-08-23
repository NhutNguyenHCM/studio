
"use client";

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import type { TimelineEvent } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Landmark, Swords, ScrollText, Flag, Mountain, Shield, Users, Volume2, Info } from 'lucide-react';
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

export function TimelineItem({ event, index }: TimelineItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const isVisible = useOnScreen(ref, '-100px');
  const isLeft = index % 2 !== 0;

  const playSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(error => console.error("Audio play failed", error));
    }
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
            <Card className="transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl overflow-hidden">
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
                <div className="mt-4 flex gap-2">
                    <Dialog>
                       <DialogTrigger asChild>
                         <Button variant="outline" className="w-full">
                           <Info className="mr-2" /> Chi tiết
                         </Button>
                       </DialogTrigger>
                       <DialogContent className="max-w-2xl bg-background">
                         <DialogHeader>
                           <DialogTitle className="font-headline text-3xl text-primary">{event.title} - {event.year}</DialogTitle>
                           <DialogDescription className="pt-2 text-base text-foreground/80">{event.longDescription}</DialogDescription>
                         </DialogHeader>
                       </DialogContent>
                     </Dialog>
                    <Button onClick={playSound} className="w-full">
                        <Volume2 className="mr-2" /> Nghe
                    </Button>
                </div>
                <audio ref={audioRef} src={event.sound} preload="auto"></audio>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

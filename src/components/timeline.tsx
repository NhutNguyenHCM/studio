import { timelineData } from '@/lib/data';
import { TimelineItem } from './timeline-item';

export function Timeline() {
  return (
    <section className="w-full max-w-5xl px-4 py-24">
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-0.5 -translate-x-1/2 bg-border md:left-1/2"></div>
        <div className="space-y-12 md:space-y-0">
          {timelineData.map((event, index) => (
            <TimelineItem key={event.year} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

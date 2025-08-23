import { HeroSection } from '@/components/hero-section';
import { TimelineItem } from '@/components/timeline-item';
import { Footer } from '@/components/footer';
import { timelineData } from '@/lib/data';

export default function Home() {
  return (
    <main className="scroll-container">
      <HeroSection />
      {timelineData.map((event, index) => (
        <section key={event.year} className="scroll-section p-4">
          <TimelineItem event={event} index={index} />
        </section>
      ))}
      <Footer />
    </main>
  );
}

import { HeroSection } from '@/components/hero-section';
import { Timeline } from '@/components/timeline';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="flex flex-col items-center overflow-x-hidden">
      <HeroSection />
      <Timeline />
      <Footer />
    </main>
  );
}

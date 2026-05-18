import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Founders from '@/components/Founders';
import Services from '@/components/Services';
import CaseStudies from '@/components/CaseStudies';
import Testimonials from '@/components/Testimonials';
import IntegrationHero from '@/components/ui/integration-hero';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { GridPattern } from '@/components/ui/grid-pattern';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <main className="min-h-screen relative selection:bg-orange-accent selection:text-white">
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <GridPattern
          width={40}
          height={40}
          x={-1}
          y={-1}
          className={cn(
            "[mask-image:linear-gradient(to_bottom_right,white,transparent,transparent)] opacity-60"
          )}
        />
      </div>
      <Navbar />
      <Hero />
      <About />
      <Founders />
      <Services />
      <CaseStudies />
      <Testimonials />
      <IntegrationHero />
      <Contact />
      <Footer />
    </main>
  );
}

import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import AboutSection from '@/components/AboutSection';

const Index = () => {
  return (
    <div id='top' className="min-h-screen bg-saas-black text-white">
      <main>
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <PricingSection />
        {/* <TestimonialsSection /> */}
        <FaqSection />
        <CtaSection />
      </main>
    </div>
  );
};

export default Index;

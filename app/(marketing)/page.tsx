import { HeroSection, AboutSection, ValuesSection, FeaturedProperties } from '@/components/home';
import { ContactSection } from '@/components/contact';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ValuesSection />
      <FeaturedProperties />
      <ContactSection />
    </>
  );
}

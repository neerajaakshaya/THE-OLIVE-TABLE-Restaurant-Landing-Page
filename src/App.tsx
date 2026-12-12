import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChefsSpecialSection } from './components/ChefsSpecialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReservationSection } from './components/ReservationSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';

const OBSERVED_SECTION_IDS = ['home', 'about', 'menu', 'gallery', 'contact'] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-background">
      <Navbar
        activeSection={activeSection}
        onBookTable={() => scrollToSection('reservations')}
      />

      <main className="flex-1 flex flex-col">
        <HeroSection
          onExploreMenu={() => scrollToSection('menu')}
          onReserveTable={() => scrollToSection('reservations')}
        />
        <AboutSection onDiscoverStory={() => scrollToSection('why-choose-us')} />
        <WhyChooseUsSection />
        <MenuSection />
        <ChefsSpecialSection onDiscoverMore={() => scrollToSection('menu')} />
        <TestimonialsSection />
        <GallerySection />
        <ReservationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

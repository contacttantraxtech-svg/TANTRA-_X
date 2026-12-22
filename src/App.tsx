import { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesAndAbout } from './components/ServicesAndAbout';
import { WorkSection } from './components/WorkSection';
import { PricingAndTeam } from './components/PricingAndTeam';
import { ContactSection, type EnquiryPrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectLightbox } from './components/ProjectLightbox';
import { PROJECTS, type PricingPackage } from './data/siteContent';

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [prefill, setPrefill] = useState<EnquiryPrefill | null>(null);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectPlan = useCallback(
    (pkg: PricingPackage) => {
      setPrefill({
        service: 'Website Development',
        budget: pkg.budgetOption,
        message: `I'm interested in the ${pkg.name} package (starting at ${pkg.price}). Please share more details.`,
        label: pkg.planLabel,
        token: Date.now(),
      });
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleSelectService = useCallback(
    (serviceOption: string) => {
      setPrefill({
        service: serviceOption,
        label: serviceOption,
        token: Date.now(),
      });
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleCloseLightbox = useCallback(() => setLightboxIndex(null), []);
  const handlePrevProject = useCallback(
    () =>
      setLightboxIndex((curr) =>
        curr === null ? null : (curr - 1 + PROJECTS.length) % PROJECTS.length,
      ),
    [],
  );
  const handleNextProject = useCallback(
    () =>
      setLightboxIndex((curr) =>
        curr === null ? null : (curr + 1) % PROJECTS.length,
      ),
    [],
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />

      <main>
        <Hero />
        <ServicesAndAbout onSelectService={handleSelectService} />
        <WorkSection onOpenLightbox={setLightboxIndex} />
        <PricingAndTeam onSelectPlan={handleSelectPlan} />
        <ContactSection prefill={prefill} />
      </main>

      <Footer />

      <ProjectLightbox
        project={lightboxIndex !== null ? PROJECTS[lightboxIndex] : null}
        currentIndex={lightboxIndex ?? 0}
        total={PROJECTS.length}
        onClose={handleCloseLightbox}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
      />
    </div>
  );
}

import { HistorySection, MissionVision, TeamSection, MethodologySection } from '@/components/about';

export const metadata = {
  title: 'Nosotros',
  description: 'Conoce nuestra historia, misión, visión y equipo de profesionales. Más de 15 años de experiencia en el mercado inmobiliario.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
        <div className="container-custom">
          <h1 className="heading-primary text-white mb-4">Nosotros</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Más de 15 años ayudando a chilenos a encontrar su propiedad ideal con confianza y transparencia.
          </p>
        </div>
      </section>

      {/* History */}
      <HistorySection />

      {/* Mission & Vision */}
      <MissionVision />

      {/* Team */}
      <TeamSection />

      {/* Methodology */}
      <MethodologySection />
    </>
  );
}

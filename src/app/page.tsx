import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Services from '@/components/sections/Services';
import WhyTequorra from '@/components/sections/WhyTequorra';
import Process from '@/components/sections/Process';
import CTA from '@/components/sections/CTA';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <WhyTequorra />
        <Process />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

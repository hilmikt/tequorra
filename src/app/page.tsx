import Audiences from '@/components/home/Audiences';
import Hero from '@/components/home/Hero';
import Process from '@/components/home/Process';
import SelectedWork from '@/components/home/SelectedWork';
import ServicesIndex from '@/components/home/ServicesIndex';
import Stages from '@/components/home/Stages';
import Why from '@/components/home/Why';
import ClosingCta from '@/components/layout/ClosingCta';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stages />
      <SelectedWork />
      <ServicesIndex />
      <Why />
      <Process />
      <Audiences />
      <ClosingCta
        heading="What should your digital presence be doing for you?"
        body="Tell us where the business is today and what you want to change. We will suggest a sensible place to start, even if it is a small one."
      />
    </>
  );
}

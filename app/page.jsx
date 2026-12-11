import { InstallBar, ToTop } from '../components/chrome';
import { Contact, CtaBand, Faq, Hero, Journey, Pricing, Results, Services, Team, Testimonials, Values } from '../components/sections';

export default function Page() {
  return (
    <main id="main">
      <Hero />
      <Values />
      <Services />
      <Journey />
      <Results />
      <Team />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact />
      <CtaBand />
      <ToTop />
      <InstallBar />
    </main>
  );
}

import { useState } from 'react';
import type { CategoryId } from '../../models/types';
import { SeoHead } from '../components/SeoHead';
import { About } from './About';
import { BookingForm, type Preselect } from './BookingForm';
import { Contact } from './Footer';
import { Hero } from './Hero';
import { Portfolio } from './Portfolio';
import { scrollToSection } from './scroll';
import { Services } from './Services';

export default function LandingPage() {
  const [preselect, setPreselect] = useState<Preselect | null>(null);
  const quote = (category: CategoryId) => {
    setPreselect({ category, nonce: Date.now() });
    scrollToSection('reservas');
  };

  return (
    <>
      <SeoHead />
      <Hero />
      <About />
      <Services onQuote={quote} />
      <Portfolio />
      <BookingForm preselect={preselect} />
      <Contact />
    </>
  );
}

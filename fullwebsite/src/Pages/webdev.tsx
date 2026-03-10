import '../index.css';

import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import Services from '../components/Services';
import Pricing from '../components/Pricing';
import WhyChooseUs from '../components/WhyChooseUs';
import EnablingOrganizations from '../components/EnablingOrganizations';

import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Topics from '../components/Topics';

import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function WebPage() {
  return (
    <div id="app-shell" className="min-h-screen bg-ink text-cream transition-colors duration-300">
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Marquee />
        <Services />
        <Pricing />
        <WhyChooseUs />
        <EnablingOrganizations />

        <Process />
        <Testimonials />
        <Topics />

        <Contact />
        <Footer />
      </div>
    </div>
  );
}
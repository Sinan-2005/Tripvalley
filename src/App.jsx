import React, { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Destinations from './components/Destinations';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Policy from './components/Policy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [searchFilter, setSearchFilter] = useState({ query: '', tripType: 'All' });

  useEffect(() => {
    const handleScroll = () => {
      const bar = document.getElementById('bar');
      if (!bar) return;
      const max = document.body.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F7F8] text-[#1C2333] flex flex-col font-sans selection:bg-[#F4A62A] selection:text-[#011547] relative overflow-x-hidden w-full max-w-full">
      <div id="bar" aria-hidden="true" />
      <Preloader />
      <Navbar />

      <main className="flex-grow relative z-10 w-full max-w-full overflow-x-hidden">
        <Hero onSearch={setSearchFilter} />
        <About />
        <Destinations searchFilter={searchFilter} />
        {/* Team section hidden until real names and photos are added */}
        <WhyChooseUs />
        <Gallery />
        {/* Reviews section hidden until real reviews are added */}
        <Policy />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Services from './components/Services';
import Projects from './components/Projects';
import Process from './components/Process';
import { Testimonials } from './components/Testimonials';
import FAQ from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-brand-dark font-sans text-brand-text antialiased overflow-x-hidden relative">
      {/* Background Aurora */}
      <div aria-hidden="true" className="absolute inset-0 -z-50 overflow-hidden">
        <div className="absolute top-0 left-0 w-[80rem] h-[80rem] bg-brand-primary/20 rounded-full filter blur-3xl opacity-20 animate-aurora-1"></div>
        <div className="absolute top-1/4 right-0 w-[80rem] h-[80rem] bg-brand-secondary/20 rounded-full filter blur-3xl opacity-20 animate-aurora-2"></div>
         <div className="absolute bottom-0 left-1/3 w-[80rem] h-[80rem] bg-brand-accent/10 rounded-full filter blur-3xl opacity-20 animate-aurora-3"></div>
      </div>

      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <Services />
        <Projects />
        <Process />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default App;

import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative text-white overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-brand-text-heading mb-6">
          Build Your Vision,
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary shadow-brand-primary/80 text-glow">
            Not Just an MVP.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-brand-text max-w-3xl mx-auto mb-10">
          We partner with ambitious founders to build, launch, and scale remarkable products that users love—in record time.
        </p>
        <div className="flex justify-center items-center flex-wrap gap-4 mb-20">
          <a
            href="#contact"
            className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:shadow-brand-primary/40 transform hover:-translate-y-1"
          >
            Start Your Project &rarr;
          </a>
          <a
            href="#projects"
            className="bg-brand-surface/50 border border-white/20 text-brand-text-heading font-medium py-3 px-8 rounded-lg hover:bg-brand-surface hover:border-white/30 transition-all duration-300 transform hover:-translate-y-1"
          >
            View Our Work
          </a>
        </div>
        <div className="max-w-4xl mx-auto flex flex-row justify-around items-baseline gap-x-4 flex-wrap gap-y-4">
          <div className="text-center">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">50+</span>
            <span className="text-brand-text text-sm ml-1">MVPs Launched</span>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">95%</span>
            <span className="text-brand-text text-sm ml-1">Founder Satisfaction</span>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-brand-secondary">2 weeks</span>
            <span className="text-brand-text text-sm ml-1">Avg. Time to Market</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
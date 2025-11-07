import React from 'react';

const TrustedBy: React.FC = () => {
  const companies = ["TechFlow", "DataSync", "CloudBase", "NextGen", "SmartHub", "InnovateCo", "FlowState", "Buildr", "QuantumLeap", "Zenith"];

  return (
    <section className="py-24">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-sm font-semibold text-brand-text uppercase tracking-[0.2em] mb-16">
          Trusted by Forward-Thinking Founders
        </h3>
        <div className="relative overflow-hidden group">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-brand-dark to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-brand-dark to-transparent z-10 pointer-events-none"></div>
          <div className="flex flex-nowrap items-center gap-x-16 animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap">
            {companies.concat(companies).map((company, index) => (
               <span key={index} className="text-gray-400 font-medium text-2xl">
                  {company}
                </span>
            ))}
          </div>
        </div>
      </div>
       <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 60s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default TrustedBy;

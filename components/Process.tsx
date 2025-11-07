import React from 'react';
import { DiscoveryIcon, RoadmapIcon, CodeBracketIcon } from './Icons';

interface ProcessStepProps {
  step: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const steps = [
    { icon: <DiscoveryIcon className="w-7 h-7" />, title: "Discovery & Vision", description: "A deep dive into your idea, target users, and success metrics. We align on a shared vision." },
    { icon: <RoadmapIcon className="w-7 h-7" />, title: "Strategy & Roadmap", description: "We map out features, prioritize for impact, and create a clear, actionable launch timeline." },
    { icon: <CodeBracketIcon className="w-7 h-7" />, title: "Agile Development", description: "Rapid, transparent development with weekly check-ins. You're involved every step of the way." },
];

const DesktopProcessStep: React.FC<ProcessStepProps> = ({ step, icon, title, description }) => {
  const isOdd = step % 2 !== 0;

  const IconCircle = () => (
    <div className={`sticky top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center ring-4 ring-brand-surface z-10 shadow-lg ${isOdd ? 'bg-brand-primary/10 text-brand-primary shadow-brand-primary/20' : 'bg-brand-secondary/10 text-brand-secondary shadow-brand-secondary/20'}`}>
      {icon}
    </div>
  );

  const ContentCard = () => (
    <div className="bg-brand-surface p-6 rounded-xl ring-1 ring-white/10">
      <p className={`text-sm font-semibold mb-1 ${isOdd ? 'text-brand-primary' : 'text-brand-secondary'}`}>STEP {step}</p>
      <h3 className="text-xl font-bold text-brand-text-heading mb-2">{title}</h3>
      <p className="text-brand-text text-sm">{description}</p>
    </div>
  );

  return (
    <>
      {isOdd ? (
        <>
          <div className="text-right"> <ContentCard /> </div>
          <div className="flex-shrink-0 w-0.5 h-full bg-gradient-to-b from-transparent via-brand-primary to-transparent relative self-stretch my-[-3rem]">
            <IconCircle />
          </div>
          <div></div>
        </>
      ) : (
        <>
          <div></div>
          <div className="flex-shrink-0 w-0.5 h-full bg-gradient-to-b from-transparent via-brand-secondary to-transparent relative self-stretch my-[-3rem]">
            <IconCircle />
          </div>
          <div className="text-left"> <ContentCard /> </div>
        </>
      )}
    </>
  );
};


const Process: React.FC = () => {
  return (
    <section id="process" className="py-24 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-text-heading">Your Roadmap to Launch</h2>
          <p className="mt-4 text-lg text-brand-text">
            A proven, transparent process designed for speed and success.
          </p>
        </div>

        {/* Mobile View */}
        <div className="relative md:hidden">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-brand-primary/20"></div>
          <div className="space-y-12">
            {steps.map((item, index) => (
              <div key={item.title} className="flex items-start gap-6">
                 <div className="relative z-10 w-12 h-12 rounded-full flex-shrink-0 flex items-center justify-center ring-4 ring-brand-dark shadow-lg bg-brand-primary/10 text-brand-primary shadow-brand-primary/20">
                  {item.icon}
                </div>
                <div className="bg-brand-surface p-6 rounded-xl ring-1 ring-white/10 w-full">
                    <p className="text-sm font-semibold text-brand-primary mb-1">STEP {index + 1}</p>
                    <h3 className="text-xl font-bold text-brand-text-heading mb-2">{item.title}</h3>
                    <p className="text-brand-text text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Desktop View */}
        <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-8 max-w-4xl mx-auto md:space-y-24">
          {steps.map((item, index) => (
            <DesktopProcessStep
              key={item.title}
              step={index + 1}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
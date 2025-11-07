import React from 'react';
import { RocketIcon, CodeBracketIcon, ChartBarIcon, BoltIcon, UserGroupIcon, ArrowPathIcon } from './Icons';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => (
  <div className="relative bg-brand-surface p-8 rounded-xl ring-1 ring-white/10 shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
    {/* Glow effect */}
    <div className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
         style={{
             background: 'radial-gradient(400px at 50% 50%, rgba(168, 85, 247, 0.2), transparent 80%)'
         }}>
    </div>
    <div className="relative">
      <div className="bg-brand-primary/10 text-brand-primary rounded-full w-14 h-14 flex items-center justify-center mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-brand-text-heading mb-3">{title}</h3>
      <p className="text-brand-text">{description}</p>
    </div>
  </div>
);

const Services: React.FC = () => {
  const services = [
    {
      icon: <RocketIcon className="w-7 h-7" />,
      title: "MVP Development",
      description: "Transform your idea into a working product in weeks, not months. Full-stack development with modern tools."
    },
    {
      icon: <CodeBracketIcon className="w-7 h-7" />,
      title: "No-Code & Low-Code",
      description: "Seamlessly integrate platforms with custom features for the perfect balance of speed and flexibility."
    },
    {
      icon: <ChartBarIcon className="w-7 h-7" />,
      title: "Growth Strategy",
      description: "Launch strategies designed to get your first 100 users. Analytics, user feedback loops, and iteration plans."
    },
    {
      icon: <BoltIcon className="w-7 h-7" />,
      title: "Rapid Prototyping",
      description: "Test multiple concepts quickly. Interactive prototypes that help you validate before building."
    },
    {
      icon: <UserGroupIcon className="w-7 h-7" />,
      title: "User Research",
      description: "Understand your market. We help identify pain points and validate product-market fit early."
    },
    {
      icon: <ArrowPathIcon className="w-7 h-7" />,
      title: "Iteration & Scaling",
      description: "Post-launch support to iterate based on user feedback. Quick pivots and feature adjustments."
    }
  ];

  return (
    <section id="services" className="py-24 bg-brand-dark/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
           <h2 className="text-4xl md:text-5xl font-extrabold text-brand-text-heading">A Founder's Full-Stack Toolkit</h2>
          <p className="mt-4 text-lg text-brand-text">
            End-to-end services to take your idea from concept to scaled success.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(service => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
import React from 'react';
import { ChatBubbleOvalLeftEllipsisIcon } from './Icons';

interface TestimonialCardProps {
  quote: string;
  name: string;
  title: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, name, title }) => (
  <div className="bg-brand-surface p-8 rounded-xl shadow-lg flex flex-col h-full">
    <ChatBubbleOvalLeftEllipsisIcon className="w-8 h-8 text-brand-primary mb-6" />
    <blockquote className="text-brand-text text-lg italic flex-grow mb-6">"{quote}"</blockquote>
    <footer className="mt-auto flex items-center">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary flex-shrink-0 mr-4"/>
      <div>
        <p className="font-bold text-brand-text-heading">{name}</p>
        <p className="text-sm text-brand-text/70">{title}</p>
      </div>
    </footer>
  </div>
);

export const Testimonials: React.FC = () => {
  const testimonials = [
    {
      quote: "The MVP Garage turned my health app idea into reality in just 3 weeks. We hit 1,000 users in the first month!",
      name: "Sarah Chen",
      title: "Founder, HealthTrack Pro",
    },
    {
      quote: "Best decision I made was working with them. They understood the no-code space and built exactly what I needed.",
      name: "Marcus Johnson",
      title: "CEO, TaskMaster",
    },
    {
      quote: "From concept to paying customers in under a month. Their process is incredibly efficient and collaborative.",
      name: "Elena Rodriguez",
      title: "Founder, LocalEats",
    },
    {
      quote: "They are more than developers; they are true product partners. Their insights were invaluable.",
      name: "David Lee",
      title: "CTO, SkillSwap",
    }
  ];

  return (
    <section className="py-24 bg-brand-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-text-heading">What Our Founders Say</h2>
          <p className="mt-4 text-lg text-brand-text">
            Don't just take our word for it.
          </p>
        </div>
        <div className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-6 lg:gap-8 pb-4 -mx-6 px-6 scrollbar-hide">
          {testimonials.map(testimonial => (
            <div key={testimonial.name} className="w-[90%] md:w-[45%] lg:w-[31%] flex-shrink-0 snap-start">
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>
      </div>
       <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

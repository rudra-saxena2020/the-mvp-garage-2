import React, { useState } from 'react';
import { PlusIcon, MinusIcon } from './Icons';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-6 group"
        aria-expanded={isOpen}
      >
        <span className="text-lg font-medium text-brand-text-heading group-hover:text-brand-primary transition-colors duration-300">{question}</span>
        {isOpen ? <MinusIcon className="w-6 h-6 text-brand-primary flex-shrink-0" /> : <PlusIcon className="w-6 h-6 text-brand-text group-hover:text-brand-primary transition-colors duration-300 flex-shrink-0" />}
      </button>
      <div className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
            <div className="pb-6 pr-10 text-brand-text/80">
              <p>{answer}</p>
            </div>
        </div>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqItems = [
    {
      question: "What is an MVP and why do I need one?",
      answer: "A Minimum Viable Product (MVP) is the simplest version of your product that solves a core problem for your target users. It's the fastest way to validate your idea, get real user feedback, and start learning before investing significant time and money."
    },
    {
      question: "How long does it take to build an MVP?",
      answer: "Our process is optimized for speed. While every project is unique, we typically launch MVPs in 2-4 weeks. This allows you to get to market quickly and start iterating based on real-world data."
    },
    {
      question: "What technologies do you use?",
      answer: "We are experts in modern no-code and low-code platforms (like Bubble, Webflow, and Retool) combined with custom code and AI integrations where needed. This 'hybrid' approach gives us maximum speed without sacrificing scalability or flexibility."
    },
    {
      question: "How much does an MVP cost?",
      answer: "Our pricing is transparent and tailored to the scope of your project. We offer fixed-price packages to ensure there are no surprises. Get in touch for a free consultation and a custom quote."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-brand-dark/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-brand-text-heading">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-brand-text">
            Have questions? We've got answers.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          {faqItems.map(item => (
            <FAQItem key={item.question} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
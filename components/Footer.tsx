import React, { useState } from 'react';
import { LinkedinIcon, TwitterIcon, EnvelopeIcon } from './Icons';

const SocialIcon: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-gray-400 hover:text-brand-primary transition-colors duration-300">
    {children}
  </a>
);

const Footer: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', idea: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData(prev => ({ ...prev, [name]: value }));
    };
  
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      // In a real app, you'd send this data to a server
      console.log("Form submitted:", formData);
      alert("Thank you for your message! We'll be in touch soon.");
      setFormData({ name: '', email: '', idea: '' });
    };

  return (
    <footer id="contact" className="bg-brand-dark border-t border-white/10">
      <div className="container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
                 <h2 className="text-4xl md:text-5xl font-extrabold text-brand-text-heading">Let's Build Your Future.</h2>
                <p className="mt-4 text-lg text-brand-text max-w-md">
                    Ready to turn your idea into a reality? We're here to help. Fill out the form or email us directly.
                </p>
                <div className="mt-8 flex items-center gap-4">
                    <EnvelopeIcon className="w-6 h-6 text-brand-primary"/>
                    <a href="mailto:hello@mvpgarage.com" className="text-brand-text hover:text-white transition-colors duration-300">hello@mvpgarage.com</a>
                </div>
            </div>
            <div className="bg-brand-surface p-8 rounded-xl ring-1 ring-white/10 shadow-2xl shadow-brand-dark">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="sr-only">Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} placeholder="Your name" required className="w-full bg-brand-dark/50 px-4 py-3 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-150 outline-none" />
                    </div>
                     <div>
                        <label htmlFor="email" className="sr-only">Email</label>
                        <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} placeholder="Your email" required className="w-full bg-brand-dark/50 px-4 py-3 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-150 outline-none" />
                    </div>
                    <div>
                        <label htmlFor="idea" className="sr-only">Your Idea</label>
                        <textarea name="idea" id="idea" rows={4} value={formData.idea} onChange={handleChange} placeholder="Tell us about your project..." required className="w-full bg-brand-dark/50 px-4 py-3 border border-white/10 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition duration-150 outline-none"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold py-3 px-8 rounded-lg hover:opacity-90 transition-all duration-300 shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:shadow-brand-primary/40 transform hover:-translate-y-0.5">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
        <div className="border-t border-white/10 mt-24 pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 sm:mb-0">© 2024 The MVP Garage. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <SocialIcon href="#"><TwitterIcon className="h-6 w-6" /></SocialIcon>
            <SocialIcon href="#"><LinkedinIcon className="h-6 w-6" /></SocialIcon>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
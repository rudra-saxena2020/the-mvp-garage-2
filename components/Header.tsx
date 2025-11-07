import React, { useState } from 'react';
import { Bars3Icon } from './Icons';

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-brand-text hover:text-white transition-colors duration-300 font-medium hover:shadow-brand-primary/50 hover:text-glow">
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = ["Services", "Projects", "Process", "FAQ"];

  return (
    <header className="bg-brand-dark/50 backdrop-blur-xl sticky top-0 z-50 transition-all duration-300 border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#" className="text-xl font-bold text-brand-text-heading flex items-center gap-2 group">
            <span className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white font-black text-sm p-1.5 rounded-md group-hover:scale-105 transition-transform duration-300">MVP</span>
            The MVP Garage
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(link => <NavLink key={link} href={`#${link.toLowerCase()}`}>{link}</NavLink>)}
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-block bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold py-2.5 px-6 rounded-lg hover:opacity-90 transition-all duration-300 shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:shadow-brand-primary/40 transform hover:-translate-y-0.5"
          >
            Get Started
          </a>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white">
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-brand-surface/80 backdrop-blur-sm rounded-lg p-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map(link => <NavLink key={link} href={`#${link.toLowerCase()}`}>{link}</NavLink>)}
              <a
                href="#contact"
                className="bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-semibold py-2.5 px-5 rounded-lg hover:opacity-90 transition-opacity duration-300 text-center mt-2"
              >
                Get Started
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

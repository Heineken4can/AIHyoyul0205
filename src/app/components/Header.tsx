import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import Button from './Button';
import ContactForm from './ContactForm';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-black/80 backdrop-blur-md border-white/10' : 'bg-transparent border-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div
            className="text-2xl font-bold tracking-tighter cursor-pointer flex items-center gap-2 text-white"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-3 h-3 bg-[#00FFD1] rounded-full animate-pulse" />
            RALPH<span className="font-light text-zinc-500">.AI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('services')} className="text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer">WHAT WE DO</button>
            <button onClick={() => scrollToSection('portfolio')} className="text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer">WORKS</button>
            <Button variant="primary" className="!py-2 !px-4 text-sm" onClick={() => setIsContactOpen(true)}>
              Coffee Chat <MessageCircle size={16} />
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu Content */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-black border-b border-zinc-800 p-6 flex flex-col gap-4 shadow-2xl">
            <button onClick={() => scrollToSection('services')} className="text-lg font-medium text-left py-2 text-white">Services</button>
            <button onClick={() => scrollToSection('portfolio')} className="text-lg font-medium text-left py-2 text-white">Portfolio</button>
            <Button variant="primary" className="w-full justify-center" onClick={() => { setIsMenuOpen(false); setIsContactOpen(true); }}>
              Coffee Chat
            </Button>
          </div>
        )}
      </nav>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Header;

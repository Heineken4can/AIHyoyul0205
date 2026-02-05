import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Github, Instagram, Mail } from 'lucide-react';
import Button from './Button';
import ContactForm from './ContactForm';

const Footer = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <footer className="bg-zinc-950 border-t border-zinc-900 pt-20 pb-10 px-6 text-white">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">Ready to start your journey?</h2>
          <p className="text-zinc-400 mb-10">AI 기술 도입이나 프로젝트 협업에 대해 궁금한 점이 있으신가요?<br />가볍게 커피챗으로 시작해보세요.</p>
          <Button variant="primary" className="mx-auto text-lg px-8 py-4" onClick={() => setIsContactOpen(true)}>
            무료 커피챗 신청하기
          </Button>
        </div>

        <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-xl font-bold tracking-tighter mb-4">
              RALPH<span className="font-light text-zinc-500">.AI</span>
            </div>
            <p className="text-zinc-500 text-sm max-w-sm">
              Futuristic design & AI solutions studio. <br />
              Creating the next generation of digital experiences.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li><a href="#" className="hover:text-[#00FFD1] transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-[#00FFD1] transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-[#00FFD1] transition-colors">Portfolio</a></li>
              <li><Link to="/admin" className="hover:text-[#00FFD1] transition-colors">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Connect</h3>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#00FFD1] transition-colors"><Github size={20} /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#00FFD1] transition-colors"><Instagram size={20} /></a>
              <a href="mailto:contact@ralph.ai" className="text-zinc-400 hover:text-[#00FFD1] transition-colors"><Mail size={20} /></a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-900 text-center md:text-left">
          <div className="text-zinc-600 text-xs">
            © 2024 Kim Ralph AI Studio. All rights reserved.
          </div>
        </div>
      </footer>

      <ContactForm isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Footer;

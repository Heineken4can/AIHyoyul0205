import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from './Button';

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden bg-black">
      {/* Background Graphic Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00FFD1] rounded-full mix-blend-screen filter blur-[128px] opacity-10 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-screen filter blur-[128px] opacity-10" />
      
      <div className="relative max-w-5xl mx-auto text-center z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00FFD1]" />
          <span className="text-xs text-zinc-400 uppercase tracking-widest">Next Generation AI Studio</span>
        </div>
        
        <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-tight text-white">
          We Design <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">The Future Intelligence.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          AI 기술로 비즈니스의 한계를 넘어섭니다.<br className="hidden md:block" />
          감각적인 디자인과 강력한 코드로 당신의 상상을 현실로 만듭니다.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button onClick={() => scrollToSection('portfolio')}>
            프로젝트 보기
          </Button>
          <Button variant="text" onClick={() => scrollToSection('services')}>
            서비스 알아보기 <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

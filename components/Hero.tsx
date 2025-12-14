
import React from 'react';
import { ArrowRight, BatteryWarning, Activity } from 'lucide-react';
import Button from './Button';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-neuro-teal/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob"></div>
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-neuro-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[500px] h-[500px] bg-neuro-soft/40 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm font-medium text-neuro-teal animate-fade-in">
          <Activity size={16} />
          <span>Терапевтическая группа Норма</span>
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-neuro-dark mb-6 leading-[1.1] tracking-tight">
          Выход из апатии <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neuro-teal to-neuro-accent">
             и выгорания
          </span>
        </h1>

        <div className="mb-8 space-y-2">
            <p className="text-xl md:text-2xl text-gray-500 font-serif italic">
              Усталость, которую не лечит сон.
            </p>
            <p className="text-xl md:text-2xl text-gray-500 font-serif italic">
              Тяжесть, которую не снимает массаж
            </p>
        </div>

        <div className="mb-10 max-w-2xl mx-auto space-y-4">
           <p className="text-lg text-gray-600 leading-relaxed">
             Система восстановления из выгорания, депрессии и апатии за 12 недель. Перестаньте работать на «автопилоте» и верните вкус к жизни через доказательную нейрофизиологию.
           </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button onClick={onCtaClick}>
            Узнать подробности
            <ArrowRight size={18} />
          </Button>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-4 md:mt-0 md:ml-4 bg-white/50 px-3 py-1 rounded-lg">
             <BatteryWarning size={16} className="text-neuro-teal"/>
             Старт 21 декабря
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

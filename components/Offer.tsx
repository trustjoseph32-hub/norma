
import React from 'react';
import { Check, Calendar, Clock } from 'lucide-react';
import { STACK_ITEMS, TRANSFORMATION_ROWS } from '../constants';
import Button from './Button';

interface OfferProps {
  onCtaClick: () => void;
}

const Offer: React.FC<OfferProps> = ({ onCtaClick }) => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        
        {/* 1. Заголовок секции */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-neuro-dark leading-tight">
            Системный протокол восстановления <br className="hidden md:block" />
            <span className="text-neuro-teal">нейрохимии и вкуса к жизни</span>
          </h2>
          <p className="text-gray-600 mt-6 text-lg">
            Перестаньте имитировать жизнь. Начните её чувствовать.
          </p>
        </div>

        {/* 2. Визуализация Трансформации (Table) */}
        <div className="mb-16 overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
          <div className="grid grid-cols-2 bg-gray-50 border-b border-gray-200">
             <div className="p-4 md:p-6 text-center font-bold text-gray-500 text-sm md:text-base uppercase tracking-wider">
               Ваша реальность сейчас
             </div>
             <div className="p-4 md:p-6 text-center font-bold text-neuro-teal text-sm md:text-base uppercase tracking-wider bg-neuro-teal/5">
               Через 12 недель
             </div>
          </div>
          
          <div className="divide-y divide-gray-100">
            {TRANSFORMATION_ROWS.map((row, index) => (
              <div key={index} className="grid grid-cols-2 relative group">
                {/* Left Side (Before) */}
                <div className="p-4 md:p-6 bg-white text-gray-500 text-sm md:text-base leading-relaxed border-r border-gray-100">
                  <span className="md:hidden font-bold block mb-1 text-xs uppercase text-gray-400">{row.aspect}:</span>
                  {row.before}
                </div>
                
                {/* Right Side (After) */}
                <div className="p-4 md:p-6 bg-neuro-teal/5 text-neuro-dark font-medium text-sm md:text-base leading-relaxed">
                   <span className="md:hidden font-bold block mb-1 text-xs uppercase text-neuro-teal">{row.aspect}:</span>
                   {row.after}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. "Стек" Ценности */}
        <div className="bg-gradient-to-b from-neuro-bg to-white rounded-3xl p-1 border border-gray-200 shadow-2xl">
          <div className="bg-white rounded-[20px] p-6 md:p-10">
            <h3 className="text-2xl font-serif font-bold text-neuro-dark mb-8 text-center">
              Стратегическая инвестиция в себя
            </h3>
            
            <div className="space-y-6">
              {STACK_ITEMS.map((item, index) => (
                <div key={index} className="flex gap-4 md:gap-6 border-b border-gray-100 last:border-0 pb-6 last:pb-0 items-start">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                      <Check size={14} strokeWidth={3} />
                    </div>
                  </div>
                  <div className="flex-grow">
                     <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
                        <h3 className="text-lg font-bold text-neuro-dark leading-tight">{item.title}</h3>
                        <div className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap self-start md:self-auto ${item.value === 'Бесценно' ? 'bg-neuro-teal text-white' : 'bg-gray-100 text-gray-600'}`}>
                           Ценность: {item.value}
                        </div>
                     </div>
                     <p className="text-gray-500 text-sm leading-relaxed max-w-xl">
                       {item.description}
                     </p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* 4. Ценовая "Вилка" & CTA */}
            <div className="mt-10 bg-neuro-dark rounded-xl p-6 md:p-10 text-center text-white relative overflow-hidden">
                <div className="relative z-10">
                    
                    {/* Info Pills */}
                    <div className="flex flex-col md:flex-row justify-center items-center gap-3 mb-8">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/10">
                            <Calendar size={14} className="text-neuro-teal" />
                            <span className="text-xs font-medium text-neuro-soft uppercase tracking-wide">Старт 21 декабря</span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-full border border-white/10">
                            <Clock size={14} className="text-neuro-teal" />
                            <span className="text-xs font-medium text-neuro-soft uppercase tracking-wide">Длительность 3 месяца</span>
                        </div>
                    </div>

                    <p className="text-gray-400 text-xs font-bold tracking-widest uppercase mb-8">Суммарная ценность: +100 000 ₽</p>
                    
                    <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 mb-8">
                         {/* Option 1: One-time (Special) */}
                         <div className="relative bg-white/5 border border-neuro-teal/40 rounded-xl p-5 min-w-[220px] text-center group hover:bg-white/10 transition-colors">
                             <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-neuro-teal text-white text-[10px] font-bold px-3 py-1 rounded shadow-sm whitespace-nowrap">
                               ЦЕНА ДО 18 ДЕКАБРЯ
                             </div>
                             <p className="text-xs text-gray-400 mb-1">Весь курс сразу</p>
                             <div className="flex items-center justify-center gap-2">
                                <span className="text-gray-500 line-through text-sm decoration-red-500/50">36 000</span>
                                <span className="text-3xl font-serif font-bold text-white">30 000 ₽</span>
                             </div>
                             <p className="text-[10px] text-neuro-teal mt-1 opacity-80">Оплата одним платежом</p>
                         </div>
                         
                         {/* Divider for mobile */}
                         <div className="md:hidden w-full h-px bg-white/10 relative">
                            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-neuro-dark px-2 text-xs text-gray-500 font-bold uppercase">или</span>
                         </div>

                         {/* Option 2: Monthly */}
                         <div className="text-center md:text-left">
                             <p className="text-xs text-gray-400 mb-1 uppercase tracking-wide">Рассрочка / Помесячно</p>
                             <p className="text-4xl md:text-5xl font-serif font-bold text-white">12 000 ₽</p>
                         </div>
                    </div>
                    
                    <Button 
                      onClick={onCtaClick} 
                      variant="primary" 
                      className="mx-auto w-full md:w-auto md:min-w-[280px] mb-4 shadow-xl shadow-neuro-teal/20 px-6 whitespace-normal h-auto md:px-8 py-4"
                    >
                        Забронировать место на интервью
                    </Button>
                    
                     <p className="text-[10px] text-gray-500 mb-6 max-w-xs mx-auto leading-tight">
                        Возможна оплата зарубежными картами.
                    </p>

                    {/* 5. Дефицит (NDA Removed) */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-[11px] text-gray-400 mt-4 border-t border-white/10 pt-4 max-w-lg mx-auto">
                        <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            Группа закрытая (12 мест).
                        </span>
                    </div>
                </div>
                
                {/* Background decoration */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-[-50%] left-[-50%] w-full h-full bg-neuro-teal/30 blur-3xl rounded-full"></div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Offer;

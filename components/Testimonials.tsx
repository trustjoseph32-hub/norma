
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote, ArrowDown } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-neuro-dark relative">
      {/* Background Ambience - Wrapped in overflow-hidden to allow sticky to work on section content */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-neuro-teal/20 rounded-full filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-neuro-accent/10 rounded-full filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-16 text-white">
          Истории возвращения
        </h2>

        {/* Mobile: flex-col (allows sticky stacking). Desktop: grid (cards side-by-side) */}
        <div className="flex flex-col md:grid md:grid-cols-3 gap-0 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div 
              key={i} 
              className="bg-white rounded-3xl md:rounded-2xl md:bg-white/95 md:backdrop-blur-sm relative shadow-2xl md:shadow-xl md:shadow-black/20 flex flex-col overflow-hidden 
                         sticky top-0 h-[100dvh] w-full
                         md:static md:h-auto md:hover:-translate-y-2 md:transition-transform md:duration-300
                         border border-gray-200"
              style={{ 
                zIndex: i + 1
              }}
            >
              
              {/* Mobile handle indicator */}
              <div className="md:hidden w-full flex justify-center pt-3 pb-1 bg-white">
                 <div className="w-16 h-1 bg-gray-300/50 rounded-full"></div>
              </div>
              
              {/* Header: Role */}
              <div className="px-6 pb-4 pt-4 border-b border-gray-100 flex-shrink-0 md:pt-6">
                <h4 className="font-bold text-neuro-dark text-xl leading-tight">{t.role}</h4>
              </div>

              {/* Scrollable Content Area containing both Body and Footer */}
              <div className="flex flex-col flex-grow overflow-y-auto bg-white">
                
                {/* Main Text Content */}
                <div className="p-6 pb-2 space-y-6">
                  {/* Before */}
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Было</p>
                    </div>
                    <p className="text-base text-gray-700 italic leading-relaxed pl-4 border-l-2 border-red-100">
                      "{t.before}"
                    </p>
                  </div>

                  {/* Arrow visual connector */}
                  <div className="flex justify-center -my-2 opacity-20">
                      <ArrowDown size={16} />
                  </div>

                  {/* After */}
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-neuro-teal"></div>
                      <p className="text-xs text-neuro-teal uppercase font-bold tracking-wider">Стало</p>
                    </div>
                    <p className="text-base text-gray-900 font-semibold leading-relaxed pl-4 border-l-2 border-neuro-teal/30">
                      "{t.after}"
                    </p>
                  </div>
                </div>

                {/* Footer: Quote - Moved inside scrollable area for better mobile layout, pushed to bottom on desktop */}
                <div className="bg-neuro-bg/50 p-6 pt-4 border-t border-gray-100 relative pb-24 md:pb-6 mt-4 md:mt-auto">
                  <Quote className="text-neuro-teal/10 absolute top-4 left-4" size={40} />
                  <p className="text-neuro-dark font-serif italic text-center relative z-10 text-base leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

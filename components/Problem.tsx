
import React from 'react';
import { Navigation, PauseCircle, LifeBuoy } from 'lucide-react';

const Problem: React.FC = () => {
  return (
    <section className="py-24 bg-neuro-dark text-white relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Внешне - живые. <span className="text-gray-500">Внутри - пустые.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
             Вы не лежите на диване. Вы не бездействуете. Но цена этих действий становится непомерной.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 group">
            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center text-blue-400 mb-6">
              <Navigation size={24} className="animate-float" />
            </div>
            <h3 className="text-xl font-bold mb-4">Режим «Автопилот»</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Коллеги видят лидера, а вы чувствуете себя обманщиком. Главная эмоция - не грусть, а тревожная анестезия. Вы делаете дела, но ничего не чувствуете.
            </p>
          </div>

          {/* Card 2 - Functional Freeze */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 group">
            <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center text-red-400 mb-6">
              <PauseCircle size={24} className="animate-pulse-slow" />
            </div>
            <h3 className="text-xl font-bold mb-4">Функциональное замирание</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              «Я знаю, что делать и как, но сижу и не делаю». Накопленная тревога дезориентирует. Вы часами зависаете перед задачами, а воля больше не работает как топливо.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors duration-300 group">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-400 mb-6">
              <LifeBuoy size={24} className="animate-wiggle" />
            </div>
            <h3 className="text-xl font-bold mb-4">Усталость «Спасателя»</h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              Вы тащите на себе команду и семью. Этот невидимый труд истощает. Чувство вины за отдых возникает раньше, чем мысль о самом отдыхе.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;

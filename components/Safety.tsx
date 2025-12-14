
import React from 'react';
import { Heart, ShieldCheck, UserCheck } from 'lucide-react';

const Safety: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-serif font-bold text-neuro-dark mb-6">
              Безопасная среда
            </h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Группа - это пространство, где вы можете снять социальные маски. Мы создаем атмосферу доверия, принятия и глубокой человеческой поддержки, свободную от осуждения.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-neuro-dark">
                  <Heart size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-neuro-dark">Поддерживающая атмосфера</h4>
                  <p className="text-sm text-gray-500">Здесь не нужно «держать лицо». Вы получаете безусловную поддержку и понимание от людей, которые проходят тот же путь.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 text-neuro-dark">
                  <UserCheck size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-neuro-dark">Безопасный вход</h4>
                  <p className="text-sm text-gray-500">Попадание в группу только через личное интервью с ведущим. Я отсеиваю возможных токсичных участников и формирую круг близких по духу.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-neuro-soft rounded-2xl p-8 border border-neuro-teal/10 relative overflow-hidden">
             <ShieldCheck size={120} className="absolute -bottom-4 -right-4 text-neuro-teal/10" />
             <h3 className="text-xl font-bold text-neuro-teal mb-4">Гарантия результата</h3>
             <p className="text-neuro-dark/80 text-sm mb-6">
               Если после 3-й сессии вы поймете, что методология вам не подходит, я верну 100% стоимости остатка программы без лишних вопросов.
             </p>
             <div className="h-1 w-20 bg-neuro-teal rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Safety;

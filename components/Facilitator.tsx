
import React from 'react';
import { Award, Calendar } from 'lucide-react';

const Facilitator: React.FC = () => {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          
          {/* Avatar / Image */}
          <div className="relative group">
            <div className="w-64 h-64 bg-gray-200 rounded-full overflow-hidden shadow-2xl border-4 border-white relative z-10 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300">
              <img 
                src="https://cicsvdxtasskrbzbqfod.supabase.co/storage/v1/object/public/Temp_Temp/photo_2025-07-18_01-29-13.jpg" 
                alt="Василий Алешин" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-4 -right-4 w-16 h-16 bg-neuro-teal rounded-full flex items-center justify-center text-white font-bold shadow-lg z-20">
              <span className="text-xs text-center leading-tight">C 2015<br/>года</span>
            </div>
            <div className="absolute inset-0 bg-neuro-teal/10 rounded-full transform scale-110 -z-0 blur-xl"></div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neuro-dark mb-2">
              Василий Алешин
            </h2>
            <p className="text-xl text-neuro-teal font-medium mb-6">Клинический психолог</p>
            
            <div className="space-y-4 text-gray-600 mb-8 leading-relaxed">
              <p>
                Специализируюсь на работе с высокофункциональным выгоранием, тревожными и психосоматическими расстройствами и депрессиями.
              </p>
              <p>
                В своей работе я объединяю доказательную психологию (CBT, ACT) с нейрофизиологическим подходом. Моя задача - не просто «поговорить», а перенастроить работу вашей нервной системы.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-neuro-bg p-4 rounded-xl flex items-center gap-3">
                <div className="bg-white p-2 rounded-full text-neuro-teal">
                  <Award size={20} />
                </div>
                <span className="text-sm font-semibold text-neuro-dark">Клинический опыт</span>
              </div>
              <div className="bg-neuro-bg p-4 rounded-xl flex items-center gap-3">
                <div className="bg-white p-2 rounded-full text-neuro-teal">
                  <Calendar size={20} />
                </div>
                <span className="text-sm font-semibold text-neuro-dark">Веду группы 5+ лет</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Facilitator;

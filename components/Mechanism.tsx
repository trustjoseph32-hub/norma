
import React from 'react';
import { Activity, BrainCircuit, Zap } from 'lucide-react';

const Mechanism: React.FC = () => {
  return (
    <section className="py-24 bg-neuro-bg relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <span className="text-neuro-teal font-semibold tracking-wider uppercase text-sm">Методология</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mt-4 text-neuro-dark max-w-4xl mx-auto leading-tight">
            Почему выходные не восстанавливают, а отпуск больше не помогает?
          </h2>
          <div className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
            <p>Отдых лечит усталость, но не меняет нейронные паттерны. Здесь нужен подход, работающий на трех уровнях одновременно.</p>
          </div>
        </div>

        <div className="relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-neuro-teal/20 via-neuro-teal/50 to-neuro-teal/20 -translate-y-1/2 z-0"></div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {/* Phase 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-neuro-teal text-white rounded-full flex items-center justify-center shadow-lg">
                <Activity size={20} />
              </div>
              <h3 className="text-xl font-bold mt-6 mb-2 text-center">1. Регуляция</h3>
              <p className="text-center text-sm text-gray-500 mb-4">Недели 1-4</p>
              <p className="text-gray-600 text-center text-sm">
                Восстановление базовой физиологии. Снижение кортизола. Работа с телом и выходом из «замирания».
              </p>
            </div>

            {/* Phase 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-neuro-teal text-white rounded-full flex items-center justify-center shadow-lg">
                <BrainCircuit size={20} />
              </div>
              <h3 className="text-xl font-bold mt-6 mb-2 text-center">2. Реструктуризация</h3>
              <p className="text-center text-sm text-gray-500 mb-4">Недели 5-8</p>
              <p className="text-gray-600 text-center text-sm">
                Работа с когнитивными искажениями (CBT). Разбор жестких требований к себе и перфекционизма.
              </p>
            </div>

            {/* Phase 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative group">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-neuro-teal text-white rounded-full flex items-center justify-center shadow-lg">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-bold mt-6 mb-2 text-center">3. Активация</h3>
              <p className="text-center text-sm text-gray-500 mb-4">Недели 9-12</p>
              <p className="text-gray-600 text-center text-sm">
                Построение жизни на основе ценностей (ACT). Возврат в состояние Твердой нормы.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mechanism;

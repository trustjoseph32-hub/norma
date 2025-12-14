
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../constants';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-neuro-bg">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
           <span className="text-neuro-teal font-semibold tracking-wider uppercase text-sm">Важные детали</span>
           <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 text-neuro-dark">
             Ответы на частые вопросы
           </h2>
        </div>
        
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md hover:border-neuro-teal/30"
            >
              <button
                className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 focus:outline-none"
                onClick={() => toggleAccordion(index)}
              >
                <span className="font-medium text-neuro-dark text-lg pr-4">{item.question}</span>
                <span className={`text-neuro-teal flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <div
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

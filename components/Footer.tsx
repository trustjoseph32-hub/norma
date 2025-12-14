
import React from 'react';

interface FooterProps {
  onOpenOffer: () => void;
  onOpenPrivacy: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenOffer, onOpenPrivacy }) => {
  return (
    <footer className="bg-neuro-dark text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-serif font-bold">Группа Норма</h2>
            <p className="text-gray-400 text-sm mt-2">Neuro-Therapeutic Group © 2025</p>
          </div>
          <div className="text-left md:text-right flex flex-col items-start md:items-end gap-2">
            <p className="text-gray-500 text-sm mb-2">
              Не является медицинской услугой. Это психологический групповой онлайн тренинг.<br/>
              При острой депрессии обратитесь к психиатру.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <button 
                onClick={onOpenOffer} 
                className="text-neuro-teal hover:text-white transition-colors text-sm underline underline-offset-4"
              >
                Публичная оферта
              </button>
              <button 
                onClick={onOpenPrivacy} 
                className="text-neuro-teal hover:text-white transition-colors text-sm underline underline-offset-4"
              >
                Политика конфиденциальности
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 text-xs text-gray-500">
          <p className="font-bold text-gray-400 mb-2">Реквизиты:</p>
          <p>ИП Алешин Василий Игоревич</p>
          <p>ИНН: 772327366160</p>
          <p>ОГРНИП: 325774600005151</p>
          <p>Email: sintetica@list.ru</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

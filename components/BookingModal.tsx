
import React from 'react';
import { X, Send } from 'lucide-react';
import { ModalProps } from '../types';
import Button from './Button';

const BookingModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleTelegramRedirect = () => {
    window.open('https://t.me/psy_aleshin', '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-neuro-dark/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 text-center">
            <h3 className="text-2xl font-serif font-bold text-neuro-dark mb-4">
              Заявка на интервью
            </h3>
            <p className="text-gray-600 mb-8 text-sm leading-relaxed max-w-sm mx-auto">
              Я провожу предварительный отбор, чтобы убедиться, что методология группы вам подходит. Это конфиденциально.
            </p>
            
            <div className="bg-neuro-bg/50 p-6 rounded-xl mb-8 border border-gray-100">
               <p className="text-neuro-dark font-medium mb-2">Как записаться?</p>
               <p className="text-sm text-gray-500">
                 Нажмите кнопку ниже - откроется диалог в Telegram. Напишите «Хочу в группу» или задайте любой вопрос.
               </p>
            </div>
            
            <Button onClick={handleTelegramRedirect} fullWidth>
              Написать в Telegram
              <Send size={18} className="ml-2" />
            </Button>
            
            <p className="text-xs text-gray-400 mt-4">
              Отвечаю лично в течение дня.
            </p>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;

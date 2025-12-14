
import React, { useState } from 'react';
import { ArrowRight, RefreshCw, CheckCircle2 } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../constants';
import Button from './Button';

interface QuizProps {
  onComplete: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [yesAnswers, setYesAnswers] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (isYes: boolean) => {
    if (isYes) setYesAnswers(prev => prev + 1);

    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setYesAnswers(0);
    setIsFinished(false);
  };

  const getResult = () => {
    if (yesAnswers <= 3) {
      return {
        title: "Умеренная усталость",
        description: "У вас есть признаки стресса, но ресурсы организма еще не истощены. Профилактика сейчас даст лучший результат.",
        color: "text-yellow-600",
        bg: "bg-yellow-50"
      };
    } else if (yesAnswers <= 7) {
      return {
        title: "Высокий риск выгорания",
        description: "Ваша нервная система работает в кредит. Вы находитесь в «серой зоне» функционального замирания. Требуется вмешательство.",
        color: "text-orange-600",
        bg: "bg-orange-50"
      };
    } else {
      return {
        title: "Критическое истощение",
        description: "Режим «выживания». Нервная система истощена. Если ничего не менять, риск соматических заболеваний очень высок.",
        color: "text-red-600",
        bg: "bg-red-50"
      };
    }
  };

  if (isFinished) {
    const result = getResult();
    
    return (
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className={`${result.bg} rounded-2xl p-8 md:p-12 text-center animate-fade-in`}>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-md">
              <CheckCircle2 size={32} className={result.color} />
            </div>
            
            <h3 className={`text-2xl md:text-3xl font-serif font-bold mb-4 ${result.color}`}>
              {result.title}
            </h3>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              {result.description}
            </p>
            
            <div className="bg-white/60 p-4 rounded-xl mb-8 inline-block">
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Ваш результат</p>
              <p className="text-3xl font-bold text-neuro-dark">{yesAnswers} из {QUIZ_QUESTIONS.length}</p>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Button onClick={onComplete}>
                Обсудить результат
                <ArrowRight size={18} />
              </Button>
              <button 
                onClick={resetQuiz}
                className="flex items-center justify-center gap-2 px-6 py-4 rounded-full font-medium text-gray-500 hover:text-neuro-dark hover:bg-gray-100 transition-colors"
              >
                <RefreshCw size={18} />
                Пройти заново
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const progress = ((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section className="py-24 bg-white border-t border-gray-100" id="quiz">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-12">
           <span className="text-neuro-teal font-semibold tracking-wider uppercase text-sm">Самодиагностика</span>
           <h2 className="text-3xl md:text-4xl font-serif font-bold mt-4 text-neuro-dark">
             Честный разговор с собой
           </h2>
        </div>

        <div className="bg-neuro-bg rounded-3xl p-8 md:p-12 shadow-lg relative overflow-hidden min-h-[400px] flex flex-col justify-center">
           {/* Progress Bar */}
           <div className="absolute top-0 left-0 w-full h-2 bg-gray-200">
             <div 
               className="h-full bg-neuro-teal transition-all duration-500 ease-out"
               style={{ width: `${progress}%` }}
             />
           </div>

           <div className="mb-8">
             <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-4">
               Вопрос {currentQuestion + 1} из {QUIZ_QUESTIONS.length}
             </p>
             <h3 className="text-xl md:text-2xl font-medium text-neuro-dark leading-relaxed">
               {QUIZ_QUESTIONS[currentQuestion]}
             </h3>
           </div>

           <div className="grid grid-cols-2 gap-4 md:gap-8 mt-auto">
             <button
               onClick={() => handleAnswer(false)}
               className="p-6 rounded-xl border-2 border-gray-200 hover:border-gray-400 hover:bg-gray-50 transition-all text-gray-600 font-medium text-lg"
             >
               Нет
             </button>
             <button
               onClick={() => handleAnswer(true)}
               className="p-6 rounded-xl bg-neuro-dark text-white hover:bg-gray-800 transition-all font-medium text-lg shadow-lg hover:shadow-xl"
             >
               Да
             </button>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Quiz;

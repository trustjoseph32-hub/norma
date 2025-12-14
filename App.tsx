
import React, { useState } from 'react';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Mechanism from './components/Mechanism';
import Offer from './components/Offer';
import Testimonials from './components/Testimonials';
import Safety from './components/Safety';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Facilitator from './components/Facilitator';
import Quiz from './components/Quiz';
import FAQ from './components/FAQ';
import LegalOffer from './components/LegalOffer';
import PrivacyPolicy from './components/PrivacyPolicy';

type ViewState = 'home' | 'offer' | 'privacy';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  if (currentView === 'offer') {
    return <LegalOffer onBack={() => setCurrentView('home')} />;
  }

  if (currentView === 'privacy') {
    return <PrivacyPolicy onBack={() => setCurrentView('home')} />;
  }

  return (
    <main className="antialiased text-neuro-dark selection:bg-neuro-teal selection:text-white">
      <Hero onCtaClick={openModal} />
      <Problem />
      <Mechanism />
      <Offer onCtaClick={openModal} />
      <Facilitator />
      <Testimonials />
      <Quiz onComplete={openModal} />
      <FAQ />
      <Safety />
      <Footer 
        onOpenOffer={() => setCurrentView('offer')} 
        onOpenPrivacy={() => setCurrentView('privacy')} 
      />
      
      {/* Sticky Mobile CTA if needed, but the main CTAs are prominent enough. 
          Adding a simple scarcity banner at bottom right. */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:block">
        <div className="bg-white/90 backdrop-blur shadow-xl border border-gray-200 p-4 rounded-xl max-w-xs animate-fade-in">
          <p className="text-xs font-bold text-neuro-teal uppercase mb-1">Статус набора</p>
          <p className="text-sm text-gray-700">
            Старт <span className="font-semibold">21 декабря</span>. Всего 12 мест.
          </p>
        </div>
      </div>

      <BookingModal isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
};

export default App;

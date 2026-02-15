
import React, { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { VideoSection } from './components/VideoSection';
import { LeadForm } from './components/LeadForm';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { BackgroundDecorations } from './components/BackgroundDecorations';
import { Masterclass } from './components/Masterclass';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Logo } from './components/Logo';

const App: React.FC = () => {
  const [showMasterclass, setShowMasterclass] = useState(false);

  // Lock body scroll when modal is open to prevent "double scroll" on mobile
  useEffect(() => {
    if (showMasterclass) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showMasterclass]);

  const scrollToLeadForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const section = document.getElementById('funnel');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="relative overflow-hidden selection:bg-blue-500/30 selection:text-blue-200 min-h-screen"
      style={{
        backgroundColor: '#ffffff',
        backgroundImage: 'radial-gradient(#e2e8f0 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px'
      }}
    >
      {/* Global Background Pattern */}
      <BackgroundDecorations 
        color="text-slate-100" 
        className="fixed inset-0 z-0" 
      />

      {/* Optimized Dynamic Cursor Spotlight */}
      <CursorSpotlight />
      
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b py-3 md:py-4 px-3 md:px-12 flex justify-between items-center transition-colors duration-500 bg-white/90 border-slate-200 shadow-sm">
        <div className="flex items-center flex-shrink-0">
          {/* Official Logo: Resized for mobile to prevent crowding (h-7) */}
          <Logo className="h-7 md:h-10 lg:h-12 w-auto" />
        </div>
        
        <div className="flex items-center gap-2 md:gap-6">
          <button 
            onClick={() => setShowMasterclass(true)}
            className="text-[10px] md:text-[11px] font-bold uppercase tracking-wider md:tracking-widest text-slate-900 hover:text-[#0090ff] transition-colors cursor-pointer select-none whitespace-nowrap px-2 py-1"
          >
            How It's Done
          </button>

          <a 
            href="#funnel"
            onClick={scrollToLeadForm}
            className="px-4 py-2 md:px-5 md:py-2 rounded-full font-semibold transition-all duration-300 text-xs md:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 bg-[#0090ff] text-white hover:bg-blue-700 shadow-blue-500/30 whitespace-nowrap"
          >
            Free Analysis
          </a>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        <TrustBar />
        <section id="funnel" className="py-16 md:py-24 px-4 md:px-12">
          <div className="max-w-4xl mx-auto">
            <LeadForm />
          </div>
        </section>
        <VideoSection />
        <FAQ />
      </main>

      <Footer />

      {/* Popup Modal */}
      {showMasterclass && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-0 md:p-8 animate-fade-in">
          {/* 
            'transform' is added here to create a new containing block. 
            This ensures that 'fixed' elements inside Masterclass (like its nav) 
            are positioned relative to this modal, not the browser window.
          */}
          <div className="relative w-full h-full max-w-7xl bg-white md:rounded-3xl shadow-2xl overflow-hidden flex flex-col transform">
            <button 
              onClick={() => setShowMasterclass(false)}
              className="absolute top-4 right-4 z-[60] p-2 bg-white/80 hover:bg-white text-slate-900 rounded-full backdrop-blur-md transition-all shadow-sm border border-slate-200"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="w-full h-full overflow-y-auto">
               <Masterclass />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;

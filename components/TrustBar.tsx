
import React, { useState, useEffect } from 'react';
import { Testimonial } from '../types';

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Michael R.',
    location: 'Austin, TX',
    quote: 'I thought I was stuck with bad credit forever. UCHVA changed my life.',
    result: '3 deletions → mortgage approved'
  },
  {
    id: '2',
    name: 'Sarah L.',
    location: 'Orlando, FL',
    quote: 'Professional, transparent, and effective. The results speak for themselves.',
    result: '+72 points in 60 days'
  },
  {
    id: '3',
    name: 'David K.',
    location: 'Chicago, IL',
    quote: 'The team handled everything. I finally got my car loan at a 3.5% rate!',
    result: '6 errors removed from Experian'
  }
];

export const TrustBar: React.FC = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Add a small delay to ensure the browser paints the initial state before transitioning
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section className="py-16 md:py-20 border-y relative transition-colors duration-500 border-slate-100 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-8 md:mb-12 text-slate-400">
            Direct dispute integration with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-16">
            {['EXPERIAN', 'EQUIFAX', 'TRANSUNION'].map((name, i) => (
              <span 
                key={name}
                className={`text-2xl md:text-5xl font-black tracking-tighter text-slate-300 hover:text-slate-400 cursor-default transform transition-all duration-1000 ease-out hover:scale-105 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        <div 
          className="relative rounded-3xl p-6 md:p-14 transition-all duration-500 glass-panel max-w-5xl mx-auto" 
          role="region" 
          aria-label="Testimonial Carousel"
        >
          <div 
            className="flex flex-col items-center text-center transition-opacity duration-500"
            aria-live="polite"
          >
            <p 
              className="text-base md:text-2xl font-medium mb-6 md:mb-8 leading-relaxed text-slate-800"
              style={{ transform: 'skewX(-10deg)' }}
            >
              "{TESTIMONIALS[active].quote}"
            </p>
            <div className="flex flex-col items-center gap-1 md:gap-2">
              <h4 className="font-bold text-base md:text-lg text-slate-900">{TESTIMONIALS[active].name}</h4>
              <p className="text-xs md:text-sm text-slate-500">{TESTIMONIALS[active].location}</p>
            </div>
            <div className="mt-4 md:mt-6 px-4 py-1.5 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-bold border transition-colors bg-green-100 text-green-700 border-green-200">
              {TESTIMONIALS[active].result}
            </div>
          </div>

          <div className="flex justify-center items-center gap-6 mt-8 md:mt-10">
            <button 
              onClick={() => setActive(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              className="p-3 rounded-full transition-colors text-slate-400 hover:text-[#0090ff] hover:bg-slate-50"
              aria-label="Previous Testimonial"
            >
              ←
            </button>
            <button 
              onClick={() => setIsPaused(!isPaused)}
              className="px-4 py-1.5 text-[10px] font-bold tracking-widest rounded-full transition-colors bg-slate-100 text-slate-500 hover:bg-slate-200"
              aria-label={isPaused ? "Play Carousel" : "Pause Carousel"}
            >
              {isPaused ? 'PLAY' : 'PAUSE'}
            </button>
            <button 
              onClick={() => setActive(prev => (prev + 1) % TESTIMONIALS.length)}
              className="p-3 rounded-full transition-colors text-slate-400 hover:text-[#0090ff] hover:bg-slate-50"
              aria-label="Next Testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

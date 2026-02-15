
import React, { useState, useEffect } from 'react';
import { BackgroundDecorations } from './BackgroundDecorations';

export const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Trigger animation after mount
    requestAnimationFrame(() => setMounted(true));
  }, []);

  const scrollToLeadForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const section = document.getElementById('funnel');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section 
        className={`pt-28 pb-16 md:pt-32 md:pb-20 px-4 md:px-12 min-h-screen md:min-h-0 flex flex-col items-center justify-center text-center relative bg-transparent transition-all duration-1000 ease-out ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <BackgroundDecorations 
          color="text-slate-200" 
          className="transition-opacity duration-1000 opacity-100" 
        />
        
        {/* Trust Badge */}
        <div className="mb-6 md:mb-8 flex items-center gap-3 px-4 py-2 md:px-5 md:py-2.5 rounded-full border shadow-sm backdrop-blur-md transition-all duration-1000 bg-white border-blue-100 shadow-slate-200/50">
          <div className="flex gap-1">
            {[1,2,3,4,5].map(i => (
               <span key={i} className="text-yellow-400 text-[10px] md:text-xs">★</span>
            ))}
          </div>
          <div className="w-px h-3 md:h-4 bg-slate-200"></div>
          <span className="text-[10px] md:text-xs font-bold tracking-wide uppercase text-slate-600">Google Rated & BBB Accredited</span>
        </div>
        
        {/* Headline */}
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-6 md:mb-8 leading-[1.1] max-w-5xl text-slate-900">
          Reclaim Your <span className="relative inline-block text-[#0090ff]">
            Financial Freedom
            {/* Underline decoration */}
            <svg className="absolute w-full h-2 md:h-3 -bottom-1 left-0 text-blue-500 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
               <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </span> With Expert Credit Repair.
        </h1>
        
        {/* Subhead */}
        <p className="text-base md:text-xl mb-10 md:mb-12 max-w-2xl leading-relaxed text-slate-600 px-2 md:px-0">
          Legally dispute errors and improve your credit score with UCHVA Global's proven multi-step repair process.
        </p>

        {/* CTA Section */}
        <div className="flex flex-col items-center gap-5 md:gap-6 relative z-10 w-full px-4">
          <a 
            href="#funnel"
            onClick={scrollToLeadForm}
            className="w-full md:w-auto px-8 md:px-10 py-4 md:py-5 rounded-full text-base md:text-lg font-bold shadow-2xl transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 bg-[#0090ff] hover:bg-blue-700 text-white shadow-blue-500/30 hover:shadow-blue-500/50 flex justify-center items-center"
            aria-label="Get My Free Credit Analysis"
          >
            Get My Free Credit Analysis
          </a>
          <p className="text-xs md:text-sm font-medium text-slate-500">
            No Upfront Fees — Only Pay For Results.
          </p>
        </div>

        {/* Logos Container */}
        <div className="mt-16 md:mt-20 flex flex-wrap items-center justify-center gap-8 md:gap-12 transition-all duration-1000 px-8 py-6 md:px-10 md:py-8 rounded-2xl border bg-white/40 backdrop-blur-md border-white/50 shadow-lg shadow-blue-900/5 w-full md:w-auto max-w-[90%]">
          
          {/* Google Logo with Tooltip */}
          <div className="group relative flex flex-col items-center cursor-help">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
              alt="Google 5-Star Badge" 
              width="92"
              height="30"
              className="h-6 md:h-8 w-auto transition-all duration-700 opacity-90 grayscale-[20%] hover:grayscale-0"
              aria-label="Google 5-Star rated service"
              loading="lazy"
            />
            <div className="hidden md:block absolute bottom-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold tracking-wide rounded-lg shadow-xl whitespace-nowrap z-20">
                Google 5-Star Rated
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
            </div>
          </div>

          <div className="w-px h-6 md:h-8 bg-slate-300"></div>
          
          {/* BBB Logo with Tooltip */}
          <div className="group relative flex flex-col items-center cursor-help">
            <img 
              src="https://logos-world.net/wp-content/uploads/2022/01/Better-Business-Bureau-Logo.png" 
              alt="BBB Accredited Logo" 
              width="150"
              height="55"
              className="h-8 md:h-12 w-auto object-contain transition-all duration-700 opacity-90 grayscale-[20%] hover:grayscale-0" 
              aria-label="BBB Accredited A+ rating"
              loading="lazy"
            />
             <div className="hidden md:block absolute bottom-full mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none px-3 py-1.5 bg-slate-900 text-white text-[10px] font-bold tracking-wide rounded-lg shadow-xl whitespace-nowrap z-20">
                BBB Accredited A+ Rating
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

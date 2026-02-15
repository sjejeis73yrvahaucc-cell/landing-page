
import React, { useState } from 'react';

export const VideoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="py-24 px-6 md:px-12 backdrop-blur-sm transition-colors duration-500 bg-blue-50/30"> 
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-slate-900">Your Rights Under The Law</h2>
        <p className="text-lg mb-12 max-w-2xl mx-auto text-slate-600">
          We believe in empowering consumers. Learn how the Fair Credit Reporting Act (FCRA) protects you and why you have the legal right to dispute inaccuracies.
        </p>

        <div className="relative aspect-video rounded-3xl overflow-hidden border shadow-2xl group transition-colors glass-panel border-white bg-slate-900">
          {!isPlaying ? (
            <button 
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 w-full h-full flex flex-col items-center justify-center cursor-pointer z-10 focus:outline-none"
              aria-label="Play educational video about credit repair rights"
            >
              {/* Thumbnail Image with overlay */}
              <img 
                src="https://img.youtube.com/vi/Y49pan9yPFs/maxresdefault.jpg" 
                alt="Educational Video Thumbnail"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/60 transition-opacity group-hover:opacity-80"></div>

              {/* Play Button with Pulse */}
              <div className="relative flex items-center justify-center">
                <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20 duration-1000"></div>
                <div className="w-20 h-20 md:w-24 md:h-24 bg-[#0090ff] rounded-full flex items-center justify-center shadow-2xl shadow-blue-500/40 transform group-hover:scale-110 transition-all duration-300 relative z-20 border-4 border-white/20 backdrop-blur-sm">
                  <svg className="w-8 h-8 md:w-10 md:h-10 text-white fill-current translate-x-1" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>

              {/* Call to Action Text */}
              <div className="mt-8 px-6 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/20 transform transition-all group-hover:-translate-y-1 shadow-lg">
                <span className="text-white font-bold tracking-widest text-sm uppercase">Click to Watch Video</span>
              </div>
            </button>
          ) : (
            <div className="relative w-full h-full bg-black">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/Y49pan9yPFs?autoplay=1&rel=0&controls=1&modestbranding=1" 
                title="How the FCRA Protects Your Credit"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              ></iframe>
              
              {/* Close/Stop Button */}
              <button
                onClick={() => setIsPlaying(false)}
                className="absolute top-4 right-4 z-50 bg-black/60 hover:bg-red-600/90 text-white pl-3 pr-4 py-2 rounded-full backdrop-blur-md border border-white/10 shadow-lg flex items-center gap-2 transition-all duration-300 hover:scale-105 group/close"
                aria-label="Stop Video"
              >
                <div className="w-2 h-2 rounded-full bg-red-500 group-hover/close:bg-white transition-colors"></div>
                <span className="text-xs font-bold uppercase tracking-wider">Close Video</span>
              </button>
            </div>
          )}
        </div>
        
        <div className="mt-8 text-left max-w-2xl mx-auto">
          <p className="text-sm font-bold text-[#0090ff] mb-2 uppercase tracking-widest">Transcript Summary</p>
          <p className="text-sm leading-relaxed italic text-slate-600">
            "The Fair Credit Reporting Act (FCRA) is a federal law that regulates the collection of consumer credit information. 
            This video explains your right to accurate reporting and how UCHVA Global navigates these laws to remove verified errors on your behalf."
          </p>
        </div>
      </div>
    </section>
  );
};

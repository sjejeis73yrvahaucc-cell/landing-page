
import React, { useEffect, useRef } from 'react';

export const CursorSpotlight: React.FC = () => {
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Optimization: Only run on devices with a fine pointer (mouse)
    // This prevents performance drain on mobiles/tablets
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    let mouseX = -1000;
    let mouseY = -1000;
    let animationFrameId: number;

    const updatePosition = () => {
      if (spotlightRef.current) {
        // use translate3d for hardware acceleration
        spotlightRef.current.style.transform = `translate3d(${mouseX - 500}px, ${mouseY - 500}px, 0)`;
      }
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={spotlightRef}
      className="fixed pointer-events-none w-[1000px] h-[1000px] rounded-full blur-[100px] transition-opacity duration-700 ease-out z-0 mix-blend-screen will-change-transform top-0 left-0 hidden md:block"
      style={{
        background: 'radial-gradient(circle at center, rgba(0, 144, 255, 0.08) 0%, rgba(255, 255, 255, 0) 70%)',
        opacity: 0.6,
      }}
    />
  );
};

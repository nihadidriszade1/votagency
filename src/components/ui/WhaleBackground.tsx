import { useEffect, useRef } from 'react';
import backgroundWhale from '../../assets/backgroundWhale.webp';

export default function WhaleBackground() {
  const whaleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const whale = whaleRef.current;
    if (!whale) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const updatePosition = () => {
      // Gentle parallax translation (slow movement)
      const translateY = lastScrollY * 0.1; 
      
      // Gentle horizontal waving (swimming motion)
      const translateX = Math.sin(lastScrollY * 0.0015) * 15; 
      
      // Subtle Z-rotation (tilt)
      const rotateZ = Math.sin(lastScrollY * 0.0015) * 1.2; 

      // Subtle Y-rotation (perspective shift)
      const rotateY = Math.sin(lastScrollY * 0.0008) * 3;
      
      // Subtle depth scale
      const scale = 1 + Math.sin(lastScrollY * 0.0003) * 0.02;

      // Opacity: Visible on hero, fades out completely by 450px scroll
      const startOpacity = 0.3;
      const fadeDistance = 900;
      const opacity = Math.max(0, startOpacity * (1 - lastScrollY / fadeDistance));

      // Apply transforms (horizontal center offset is no longer needed since it's right-aligned globally)
      whale.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
      whale.style.opacity = opacity.toFixed(3);
      ticking = false;
    };

    const handleScroll = () => {
      lastScrollY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(updatePosition);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    
    // Initial position trigger
    updatePosition();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={whaleRef}
      className="fixed top-[25vh] left-auto right-[-12vw] w-[65vw] max-w-[360px] lg:top-[50vh] lg:right-[-6vw] lg:w-[44vw] lg:max-w-[780px] pointer-events-none select-none z-0 transition-transform duration-1000 ease-out will-change-transform"
      aria-hidden="true"
      style={{ opacity: 0.3 }} // Fallback opacity
    >
      <img 
        src={backgroundWhale} 
        alt="" 
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className="w-full h-auto filter drop-shadow-[0_0_100px_rgba(99,102,241,0.35)] select-none pointer-events-none"
      />
    </div>
  );
}

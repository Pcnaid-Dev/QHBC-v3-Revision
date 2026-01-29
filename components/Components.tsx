import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LucideIcon, Star, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { COMPANY_INFO } from '../constants';

// --- BUTTON ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, variant = 'primary', size = 'md', fullWidth = false, className = '', ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-serif tracking-wide transition-all duration-300 ease-out rounded-full active:scale-95 disabled:opacity-50";
  
  const variants = {
    primary: "bg-charcoal text-ivory hover:bg-neonOrchid hover:text-white hover:shadow-lg hover:shadow-neonOrchid/30",
    secondary: "bg-queenGold text-white hover:bg-royalGold hover:shadow-md",
    outline: "border-2 border-charcoal text-charcoal hover:bg-charcoal hover:text-white",
    accent: "bg-gradient-to-r from-royalBlush to-neonOrchid text-white hover:shadow-[0_0_20px_rgba(80,46,108,0.4)] hover:-translate-y-1"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-10 py-4 text-lg font-bold"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

// --- SECTION WRAPPER ---
export const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string }> = ({ children, className = '', id }) => {
  return (
    <section id={id} className={`py-16 md:py-24 px-6 md:px-12 max-w-7xl mx-auto ${className}`}>
      {children}
    </section>
  );
};

// --- FADE IN REVEAL ---
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number }> = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

// --- BEFORE / AFTER SLIDER ---
export const BeforeAfter: React.FC<{ before: string; after: string; label?: string }> = ({ before, after, label }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pageX = 'touches' in e ? e.touches[0].pageX : (e as React.MouseEvent).pageX;
    const position = ((pageX - left) / width) * 100;
    setSliderPosition(Math.min(100, Math.max(0, position)));
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-[4/5] md:aspect-square overflow-hidden rounded-t-[100px] rounded-b-3xl shadow-2xl border-4 border-white select-none group"
      ref={containerRef}
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      {/* Background (Before) */}
      <img src={before} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
      <span className="absolute top-4 left-4 bg-black/50 text-white px-2 py-1 text-xs uppercase tracking-widest font-bold rounded">Before</span>

      {/* Foreground (After) - Clipped */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img src={after} alt="After" className="absolute top-0 left-0 h-full max-w-none w-[100vw] max-w-[calc(100vw-3rem)] md:w-[42rem] object-cover" /> {/* Width needs to match container visually to avoid squashing */}
        <span className="absolute top-4 right-4 bg-queenGold text-white px-2 py-1 text-xs uppercase tracking-widest font-bold rounded">After</span>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.3)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-queenGold">
          <div className="flex gap-0.5">
            <ChevronLeft size={12} />
            <ChevronRight size={12} />
          </div>
        </div>
      </div>
      
      {label && <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
        <span className="bg-white/90 text-charcoal px-4 py-2 rounded-full font-serif font-bold text-lg shadow-lg">
          {label}
        </span>
      </div>}
    </div>
  );
};

// --- SERVICE CARD ---
export const ServiceCard: React.FC<{ 
  title: string; 
  description: string; 
  price: string; 
  icon: LucideIcon;
  image: string;
}> = ({ title, description, price, icon: Icon, image }) => {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-stone-100">
      <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent z-10 opacity-60 group-hover:opacity-40 transition-opacity" />
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute top-4 right-4 z-20 bg-white/90 p-2 rounded-full shadow-lg text-queenGold">
          <Icon size={20} />
        </div>
      </div>
      <div className="p-6 relative">
        <h3 className="text-xl font-serif font-bold text-charcoal mb-2 group-hover:text-neonOrchid transition-colors">{title}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-queenGold font-bold text-lg">{price}</span>
          <span className="text-xs text-stone-400 font-medium uppercase tracking-wider">Starting at</span>
        </div>
        
        {/* Decorative border glow */}
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-neonOrchid/20 rounded-3xl pointer-events-none transition-colors duration-300" />
      </div>
    </div>
  );
};

// --- LIGHTBOX ---
export const Lightbox: React.FC<{ isOpen: boolean; image: string; onClose: () => void }> = ({ isOpen, image, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <button className="absolute top-6 right-6 text-white hover:text-queenGold transition-colors" onClick={onClose}>
        <X size={32} />
      </button>
      <img src={image} alt="Gallery view" className="max-w-full max-h-[90vh] rounded-lg shadow-2xl object-contain animate-fade-in-up" onClick={(e) => e.stopPropagation()} />
    </div>
  );
};

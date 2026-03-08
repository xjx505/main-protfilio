
import React from 'react';
import { motion } from 'framer-motion';

interface GlitchImageProps {
  src: string;
  alt: string;
  className?: string;
}

const GlitchImage: React.FC<GlitchImageProps> = ({ src, alt, className = "" }) => {
  return (
    <div className={`relative group overflow-hidden ${className}`}>
      {/* Base Image */}
      <img 
        src={src} 
        alt={alt} 
        className="relative z-10 w-full h-auto block object-top grayscale group-hover:grayscale-0 transition-all duration-500"
      />
      
      {/* Red Channel (Shift Left) */}
      <img 
        src={src} 
        alt="" 
        className="absolute top-0 left-0 w-full h-full object-top opacity-0 group-hover:opacity-60 mix-blend-screen translate-x-0 group-hover:-translate-x-2 transition-all duration-200 pointer-events-none z-0 filter saturate-200 brightness-125 sepia-100 hue-rotate-[-50deg]"
        style={{ clipPath: 'inset(0 0 0 0)' }}
      />

      {/* Blue Channel (Shift Right) */}
      <img 
        src={src} 
        alt="" 
        className="absolute top-0 left-0 w-full h-full object-top opacity-0 group-hover:opacity-60 mix-blend-screen translate-x-0 group-hover:translate-x-2 transition-all duration-200 pointer-events-none z-0 filter saturate-200 brightness-125 sepia-100 hue-rotate-[180deg]"
        style={{ clipPath: 'inset(0 0 0 0)' }}
      />
      
      {/* Scanline Overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%]"></div>
    </div>
  );
};

export default GlitchImage;

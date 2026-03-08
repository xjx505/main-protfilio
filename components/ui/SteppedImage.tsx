
import React, { useState, useEffect } from 'react';

interface SteppedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  className?: string;
  containerClassName?: string;
}

export const SteppedImage: React.FC<SteppedImageProps> = ({ 
  src, 
  className = "", 
  containerClassName = "",
  alt = "",
  ...props 
}) => {
  const [level, setLevel] = useState(0); // 0: Tiny, 1: Medium, 2: Full
  const isWindows = typeof document !== 'undefined' && document.body.classList.contains('theme-windows');

  const getUrl = (url: string, w: number, q: number) => {
    // Check for valid remote URL
    if (!url || typeof url !== 'string' || url.startsWith('data:') || url.startsWith('blob:') || url.startsWith('/')) return url;
    
    // Remove protocol for weserv cleanliness
    const clean = url.replace(/^https?:\/\//, '');
    return `https://images.weserv.nl/?url=${encodeURIComponent(clean)}&w=${w}&q=${q}&output=webp`;
  };

  // Level 0: Ultra low quality, blurred (approx 4x-10x smaller)
  const tiny = getUrl(src, isWindows ? 32 : 50, isWindows ? 1 : 10);
  
  // Level 1: Medium quality (2x smaller/faster)
  const medium = getUrl(src, 600, 60);
  
  // Level 2: Original
  const full = src;

  useEffect(() => {
    // Reset when source changes
    setLevel(0);

    if (isWindows) {
        // Don't load higher quality images in Windows theme to keep it pixelated
        return;
    }

    // Preload Medium
    const imgMedium = new Image();
    imgMedium.src = medium;
    imgMedium.onload = () => {
      setLevel(prev => Math.max(prev, 1));
      
      // Preload Full only after Medium is done
      const imgFull = new Image();
      imgFull.src = full;
      imgFull.onload = () => {
        setLevel(prev => Math.max(prev, 2));
      };
    };
  }, [src, medium, full, isWindows]);

  return (
    <div className={`relative overflow-hidden ${className} ${containerClassName}`} style={{ isolation: 'isolate' }}>
      {/* 
         BASE LAYER: Tiny Image
         Acts as the layout placeholder (relative) so height is correct for h-auto images.
         Heavily blurred to look like a placeholder.
      */}
      <img
        src={tiny}
        alt={alt}
        className={`w-full h-full object-cover ${isWindows ? 'pixelated-image' : 'filter blur-lg scale-110'} transform transition-opacity duration-700 block ${props.style ? '' : 'relative'}`}
        {...props}
      />

      {/* MEDIUM LAYER */}
      {!isWindows && (
        <img
          src={medium}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${level >= 1 ? 'opacity-100' : 'opacity-0'}`}
          {...props}
        />
      )}

      {/* FULL LAYER */}
      {!isWindows && (
        <img
          src={full}
          alt={alt}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${level >= 2 ? 'opacity-100' : 'opacity-0'}`}
          {...props}
        />
      )}
    </div>
  );
};

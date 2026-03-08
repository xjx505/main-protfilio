
import React, { useEffect, useRef, useState } from 'react';

interface InteractiveGridProps {
  className?: string;
}

const InteractiveGrid: React.FC<InteractiveGridProps> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer for performance
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );

    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let mouseX = -1000;
    let mouseY = -1000;

    const handleResize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
        const rect = canvas.getBoundingClientRect();
        mouseX = e.clientX - rect.left;
        mouseY = e.clientY - rect.top;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    handleResize();

    const gridSize = 40; 
    const hoverRadius = 300; 

    // Helper to get current accent color from CSS variable
    // FIX: Canvas requires comma-separated RGB (e.g., 255, 0, 0) unlike Tailwind which uses space-separated (255 0 0)
    const getAccentColor = (rgbRaw: string, opacity = 1) => {
        // Replace spaces/commas with commas for Canvas API compatibility and better robustness
        const rgb = rgbRaw.split(/[,\s]+/).filter(Boolean).join(', ');
        return rgb ? `rgba(${rgb}, ${opacity})` : `rgba(197, 148, 1, ${opacity})`;
    };

    const draw = () => {
      // Pause loop if not visible
      if (!isVisible) {
          animationFrameId = requestAnimationFrame(draw);
          return;
      }

      const width = canvas.width;
      const height = canvas.height;

      // Get current accent color once per frame to avoid layout thrashing
      const style = getComputedStyle(document.body);
      const rgbRaw = style.getPropertyValue('--color-accent-rgb').trim();
      
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Static Grid (Visible everywhere)
      ctx.beginPath();
      // Use a visible gray that works on both dark and light modes
      // Or pull from theme if needed, but hardcoded low-opacity gray is usually safe for grids
      ctx.strokeStyle = 'rgba(100, 100, 100, 0.15)'; 
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = 0; x <= width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      
      // Horizontal lines
      for (let y = 0; y <= height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 2. Draw Interactive Spotlight Grid (If mouse is present)
      if (mouseX !== -1000 && mouseY !== -1000) {
          const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, hoverRadius);
          
          // Use dynamic theme colors with corrected format
          try {
            gradient.addColorStop(0, getAccentColor(rgbRaw, 0.8));
            gradient.addColorStop(0.2, getAccentColor(rgbRaw, 0.4));
            gradient.addColorStop(0.5, getAccentColor(rgbRaw, 0.1));
            gradient.addColorStop(1, getAccentColor(rgbRaw, 0));
          } catch (e) {
            // Fallback if color parsing fails
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
          }

          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.5; // Slightly thicker for the highlight
          ctx.beginPath();

          // Optimize: Only iterate grid lines within radius
          const startX = Math.floor(Math.max(0, mouseX - hoverRadius) / gridSize) * gridSize;
          const endX = Math.ceil(Math.min(width, mouseX + hoverRadius) / gridSize) * gridSize;
          
          for (let x = startX; x <= endX; x += gridSize) {
            ctx.moveTo(x, Math.max(0, mouseY - hoverRadius));
            ctx.lineTo(x, Math.min(height, mouseY + hoverRadius));
          }
          
          const startY = Math.floor(Math.max(0, mouseY - hoverRadius) / gridSize) * gridSize;
          const endY = Math.ceil(Math.min(height, mouseY + hoverRadius) / gridSize) * gridSize;

          for (let y = startY; y <= endY; y += gridSize) {
            ctx.moveTo(Math.max(0, mouseX - hoverRadius), y);
            ctx.lineTo(Math.min(width, mouseX + hoverRadius), y);
          }
          ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isVisible]);

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};

export default InteractiveGrid;

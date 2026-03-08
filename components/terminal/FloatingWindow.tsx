
import React, { useRef, useEffect } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, GripHorizontal } from 'lucide-react';

interface FloatingWindowProps {
  id: string;
  title: string;
  content: React.ReactNode;
  initialX: number;
  initialY: number;
  zIndex: number;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onPositionChange: (id: string, rect: DOMRect) => void;
}

const FloatingWindow: React.FC<FloatingWindowProps> = ({
  id,
  title,
  content,
  initialX,
  initialY,
  zIndex,
  onClose,
  onFocus,
  onPositionChange,
}) => {
  const windowRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();

  // Broadcast position on mount and during interaction
  const updatePosition = () => {
    if (windowRef.current) {
      onPositionChange(id, windowRef.current.getBoundingClientRect());
    }
  };

  useEffect(() => {
    updatePosition();
    // Update on resize observer to handle content shifts
    const observer = new ResizeObserver(() => updatePosition());
    if (windowRef.current) observer.observe(windowRef.current);
    return () => observer.disconnect();
  }, [id]);

  return (
    <motion.div
      ref={windowRef}
      drag
      dragListener={false} 
      dragControls={dragControls}
      dragMomentum={false}
      onDrag={updatePosition}
      onDragEnd={updatePosition}
      onClick={() => onFocus(id)}
      style={{ x: initialX, y: initialY, zIndex }}
      className="fixed top-0 left-0 min-w-[300px] min-h-[200px] max-w-[90vw] max-h-[80vh] flex flex-col bg-[#0a0a0a] rounded-lg border border-white/20 shadow-[0_0_30px_rgba(0,0,0,0.5)] overflow-hidden"
    >
      {/* Title Bar (Draggable Handle) */}
      <div
        onPointerDown={(e) => {
          dragControls.start(e);
          onFocus(id);
        }}
        className="bg-[#1a1a1a] px-4 py-2 flex items-center justify-between border-b border-white/10 cursor-grab active:cursor-grabbing select-none"
      >
        <div className="flex gap-2 items-center">
           {/* Visual-only buttons for style matching */}
          <div className="w-3 h-3 rounded-full bg-white/20"></div>
          <span className="text-xs font-mono text-gray-400 font-bold ml-2">{title}</span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onClose(id);
          }}
          className="text-gray-500 hover:text-red-400 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-4 overflow-auto text-gray-300 font-mono text-sm bg-black/90 selection:bg-accent selection:text-black">
        {content}
      </div>

      {/* Resizer Handle */}
      <div className="absolute bottom-0 right-0 p-1 cursor-nwse-resize text-gray-600 hover:text-accent">
        <GripHorizontal size={12} />
      </div>
      
      {/* Resizing is handled via CSS resize property on the main container usually, 
          but for custom styled resizing with framer-motion drag, we use a standard overflow-resize approach 
          or just allow the container to be naturally flexible. 
          Here we enable CSS resize for simplicity on the container style.
      */}
      <style>{`
        .resize-handle {
          resize: both;
          overflow: hidden;
        }
      `}</style>
    </motion.div>
  );
};

export default FloatingWindow;

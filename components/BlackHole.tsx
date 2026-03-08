
import React from 'react';

const BlackHole: React.FC = () => {
  return (
    <div 
      id="blackhole"
      className="fixed inset-0 z-0 w-full h-full bg-black overflow-hidden"
    >
      <iframe 
        src="https://animated-paletas-105138.netlify.app/"
        className="w-full h-full border-0"
        title="Black Hole Background"
        style={{ pointerEvents: 'auto' }}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      />
    </div>
  );
};

export default BlackHole;

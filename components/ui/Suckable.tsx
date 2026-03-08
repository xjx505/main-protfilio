
import React from 'react';

interface SuckableProps {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

const Suckable: React.FC<SuckableProps> = ({ children, className = "" }) => {
  // Pass-through component. 
  // The global blackHoleAnimator will handle the animation logic by querying the DOM.
  return (
    <div className={`${className}`}>
      {children}
    </div>
  );
};

export default Suckable;
    

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, className = "", children }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    // Changed max-w-7xl to max-w-[90vw] and 2xl:max-w-[1800px] to fill emptiness on large screens
    <section id={id} className={`py-16 md:py-24 px-4 md:px-12 lg:px-16 max-w-[95vw] 2xl:max-w-[1800px] mx-auto ${className}`} ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default Section;

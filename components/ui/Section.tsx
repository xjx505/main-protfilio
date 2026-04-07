
import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, className = "", children }) => {
  return (
    // Changed max-w-7xl to max-w-[90vw] and 2xl:max-w-[1800px] to fill emptiness on large screens
    <section id={id} className={`py-16 md:py-24 px-4 md:px-12 lg:px-16 max-w-[95vw] 2xl:max-w-[1800px] mx-auto ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default Section;

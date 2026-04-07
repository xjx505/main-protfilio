import React, { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import BackgroundAnimation from './components/BackgroundAnimation';
import BlackHole from './components/BlackHole';
import { useBlackHole } from './contexts/BlackHoleContext';
import TargetCursor from './components/ui/TargetCursor';
import EasterEggLayer from './components/EasterEggLayer';
import WelcomeScreen from './components/WelcomeScreen';
import KawaiiBackground from './components/ui/KawaiiBackground';
import StyleSuggestion from './components/StyleSuggestion';
import { Outlet } from 'react-router-dom';

const Chatbot = lazy(() => import('./components/Chatbot'));
const GlobalRobot = lazy(() => import('./components/guidance/GlobalRobot'));
const GuidanceOverlay = lazy(() => import('./components/guidance/GuidanceOverlay'));

const Layout: React.FC = () => {
  const { isActive } = useBlackHole();

  return (
    <div className="bg-dark min-h-screen text-gray-200 font-sans selection:bg-accent selection:text-dark relative overflow-hidden transition-all duration-500">
      <WelcomeScreen />
      <EasterEggLayer />
      <KawaiiBackground />

      <TargetCursor 
        spinDuration={4}
        hideDefaultCursor={true}
        parallaxOn={true}
        targetSelector=".cursor-target, .select-text"
        allowedSections={['#fabrication', '#impact', '#works']}
      />

      {isActive ? <BlackHole /> : <BackgroundAnimation />}
      
      <motion.div
        animate={isActive ? {
           scale: 0,
           rotate: 720,
           opacity: 0,
        } : {
           scale: 1,
           rotate: 0,
           opacity: 1,
        }}
        transition={{ 
            duration: 3.5, 
            ease: [0.7, 0, 0.84, 0],
        }}
        className={`relative z-10 origin-center ${isActive ? 'pointer-events-none' : ''}`}
        style={{ 
          transformOrigin: '50% 50%',
          willChange: 'transform, opacity'
        }} 
      >
        <Navbar />
        <main className="flex flex-col">
          <Outlet />
          <StyleSuggestion position="bottom" />
        </main>
      </motion.div>
      
      <Suspense fallback={null}>
        <Chatbot />
      </Suspense>

      <Suspense fallback={null}>
        <GlobalRobot />
        <GuidanceOverlay />
      </Suspense>
    </div>
  );
};

export default Layout;

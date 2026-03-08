
import React, { useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Marquee from './components/Marquee';
import BackgroundAnimation from './components/BackgroundAnimation';
import BlackHole from './components/BlackHole';
import { BlackHoleProvider, useBlackHole } from './contexts/BlackHoleContext';
import { GuidanceProvider } from './contexts/GuidanceContext';
import { EasterEggProvider } from './contexts/EasterEggContext';
import { ThemeProvider } from './contexts/ThemeContext';
import TargetCursor from './components/ui/TargetCursor';
import EasterEggLayer from './components/EasterEggLayer';
import WelcomeScreen from './components/WelcomeScreen';
import KawaiiBackground from './components/ui/KawaiiBackground';

// Lazy Loaded Components
// Chatbot is lazy loaded again to ensure it doesn't block the main thread if dependencies fail
const Chatbot = lazy(() => import('./components/Chatbot'));
const SkillTree = lazy(() => import('./components/SkillTree'));
const Journey = lazy(() => import('./components/Journey'));
const Portfolio = lazy(() => import('./components/Portfolio'));
const Contact = lazy(() => import('./components/Contact'));
const Impact = lazy(() => import('./components/Impact'));
const Fabrication = lazy(() => import('./components/Fabrication'));
const GlobalRobot = lazy(() => import('./components/guidance/GlobalRobot'));
const GuidanceOverlay = lazy(() => import('./components/guidance/GuidanceOverlay'));

const LoadingFallback = () => <div className="h-20 flex items-center justify-center text-accent/50 font-mono text-xs uppercase tracking-widest">Initialising_Component...</div>;

const AppContent = () => {
  const { isActive, triggerBlackHole } = useBlackHole();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-dark min-h-screen text-gray-200 font-sans selection:bg-accent selection:text-dark relative overflow-hidden transition-all duration-500">
      
      <WelcomeScreen />

      {/* Visual Layer for Easter Eggs */}
      <EasterEggLayer />
      
      {/* Special Background for Cute Theme */}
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
          <Hero />
          <Marquee />
          <About onTriggerBlackHole={triggerBlackHole} />
          
          <Suspense fallback={<LoadingFallback />}>
            <SkillTree />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Journey />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Fabrication />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Impact />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Portfolio />
          </Suspense>
          
          <Suspense fallback={<LoadingFallback />}>
            <Contact />
          </Suspense>
        </main>
      </motion.div>
      
      {/* Chatbot wrapped in Suspense to prevent app crash if it fails to load */}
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

function App() {
  return (
    <ThemeProvider>
      <BlackHoleProvider>
        <GuidanceProvider>
          <EasterEggProvider>
            <AppContent />
          </EasterEggProvider>
        </GuidanceProvider>
      </BlackHoleProvider>
    </ThemeProvider>
  );
}

export default App;

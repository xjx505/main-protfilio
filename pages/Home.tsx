import React, { Suspense, lazy, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import About from '../components/About';
import { useBlackHole } from '../contexts/BlackHoleContext';

const SkillTree = lazy(() => import('../components/SkillTree'));
const Journey = lazy(() => import('../components/Journey'));
const Portfolio = lazy(() => import('../components/Portfolio'));
const Contact = lazy(() => import('../components/Contact'));
const Impact = lazy(() => import('../components/Impact'));
const Fabrication = lazy(() => import('../components/Fabrication'));

const LoadingFallback = () => <div className="h-20 flex items-center justify-center text-accent/50 font-mono text-xs uppercase tracking-widest">Initialising_Component...</div>;

const Home: React.FC = () => {
  const { triggerBlackHole } = useBlackHole();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Abedalraheem Alagha | IT Student, Robotics Researcher & Maker</title>
        <meta name="description" content="Explore the official portfolio of Abedalraheem Alagha (عبد الرحيم), an IT student and robotics researcher in Qatar specializing in autonomous systems, Python, and creative fabrication." />
        <link rel="canonical" href="https://abed.page/" />
      </Helmet>
      
      {/* SEO Semantic Context (Invisible to users, visible to bots) */}
            <div className="sr-only">
        <h1>Abedalraheem Alagha (عبد الرحيم) - IT Student & Robotics Researcher</h1>
        <p>
          Abedalraheem Alagha is an Information Technology student at the University of Doha for Science and Technology (UDST) in Qatar. 
          He specializes in autonomous vehicles, computer vision, and social robotics. His technical stack includes Python, C++, ROS, 
          YOLOv8, and LiDAR integration on edge devices like the Jetson Nano, ESP32, and Arduino. He is a published researcher with 
          QRDI InnoLite, focusing on sustainable tech and machine learning. He also has experience as a Robotics Instructor at the 
          Qatar Foundation and led the Science Research Group. His skills span web development (React, HTML, CSS), embedded systems, 
          IoT, and cybersecurity.
        </p>
      </div>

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
    </>
  );
};

export default Home;

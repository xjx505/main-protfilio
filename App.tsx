
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { BlackHoleProvider } from './contexts/BlackHoleContext';
import { GuidanceProvider } from './contexts/GuidanceContext';
import { EasterEggProvider } from './contexts/EasterEggContext';
import { ThemeProvider } from './contexts/ThemeContext';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './Layout';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ResearchPage = lazy(() => import('./pages/ResearchPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NameVariants = lazy(() => import('./components/NameVariants'));

const LoadingFallback = () => <div className="h-screen w-full flex items-center justify-center bg-dark text-accent/50 font-mono text-xs uppercase tracking-widest">Initialising_System...</div>;

function App() {
  return (
    <HelmetProvider>
      <ErrorBoundary>
        <ThemeProvider>
          <BlackHoleProvider>
            <GuidanceProvider>
              <EasterEggProvider>
                <BrowserRouter>
                  <Suspense fallback={<LoadingFallback />}>
                    <Routes>
                      <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<AboutPage />} />
                        <Route path="projects" element={<ProjectsPage />} />
                        <Route path="research" element={<ResearchPage />} />
                        <Route path="achievements" element={<AchievementsPage />} />
                        <Route path="contact" element={<ContactPage />} />
                        <Route path="name-variants" element={<NameVariants />} />
                      </Route>
                    </Routes>
                  </Suspense>
                </BrowserRouter>
              </EasterEggProvider>
            </GuidanceProvider>
          </BlackHoleProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </HelmetProvider>
  );
}

export default App;

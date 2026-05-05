import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import About from '../components/About';
import SkillTree from '../components/SkillTree';
import { useBlackHole } from '../contexts/BlackHoleContext';

const AboutPage: React.FC = () => {
  const { triggerBlackHole } = useBlackHole();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <Helmet>
        <title>About Abedalraheem Alagha (عبد الرحيم) | Background & Skills</title>
        <meta name="description" content="Learn about Abedalraheem Alagha, an IT student and robotics researcher in Qatar. Discover his background, technical skills, and professional journey." />
        <link rel="canonical" href="https://abed.page/about" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://abed.page/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "About",
                "item": "https://abed.page/about"
              }
            ]
          })}
        </script>
      </Helmet>
      <About onTriggerBlackHole={triggerBlackHole} />
      <SkillTree />
    </div>
  );
};

export default AboutPage;

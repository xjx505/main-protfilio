import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Impact from '../components/Impact';
import Fabrication from '../components/Fabrication';

const ResearchPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <Helmet>
        <title>Research & Fabrication | Abedalraheem Alagha</title>
        <meta name="description" content="Discover the research initiatives and fabrication projects by Abedalraheem Alagha, focusing on autonomous vehicles, computer vision, and sustainable tech." />
        <link rel="canonical" href="https://abed.page/research" />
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
                "name": "Research",
                "item": "https://abed.page/research"
              }
            ]
          })}
        </script>
      </Helmet>
      <Impact />
      <Fabrication />
    </div>
  );
};

export default ResearchPage;

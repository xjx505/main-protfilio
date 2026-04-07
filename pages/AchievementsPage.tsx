import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Journey from '../components/Journey';

const AchievementsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <Helmet>
        <title>Achievements & Journey | Abedalraheem Alagha</title>
        <meta name="description" content="View the professional journey, awards, and achievements of Abedalraheem Alagha in the fields of IT, robotics, and scientific research." />
        <link rel="canonical" href="https://abed.page/achievements" />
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
                "name": "Achievements",
                "item": "https://abed.page/achievements"
              }
            ]
          })}
        </script>
      </Helmet>
      <Journey />
    </div>
  );
};

export default AchievementsPage;

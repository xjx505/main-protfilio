import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Portfolio from '../components/Portfolio';

const ProjectsPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <Helmet>
        <title>Projects & Technical Portfolio | Abedalraheem Alagha</title>
        <meta name="description" content="Explore the technical projects and engineering portfolio of Abedalraheem Alagha, featuring autonomous systems, robotics, and web development." />
        <link rel="canonical" href="https://abed.page/projects" />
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
                "name": "Projects",
                "item": "https://abed.page/projects"
              }
            ]
          })}
        </script>
      </Helmet>
      <Portfolio />
    </div>
  );
};

export default ProjectsPage;

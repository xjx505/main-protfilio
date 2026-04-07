import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Contact from '../components/Contact';

const ContactPage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <Helmet>
        <title>Contact Abedalraheem Alagha | Collaboration & Opportunities</title>
        <meta name="description" content="Get in touch with Abedalraheem Alagha for collaboration, research opportunities, or professional inquiries in IT and robotics." />
        <link rel="canonical" href="https://abed.page/contact" />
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
                "name": "Contact",
                "item": "https://abed.page/contact"
              }
            ]
          })}
        </script>
      </Helmet>
      <Contact />
    </div>
  );
};

export default ContactPage;

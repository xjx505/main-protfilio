import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NameVariants: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <Helmet>
        <title>Abedalraheem Alagha | Name Variations & FAQ</title>
        <meta name="description" content="Information about the different spellings and transliterations of the name Abedalraheem Alagha (عبد الرحيم)." />
        <link rel="canonical" href="https://abed.page/name-variants" />
      </Helmet>
      <main className="flex flex-col px-6 md:px-16 max-w-4xl mx-auto min-h-[80vh]">
        <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
          Name <span className="text-accent">Variations</span>
        </h1>
        
        <div className="space-y-8 text-gray-300 leading-relaxed">
          <section className="bg-card border border-white/10 p-6 md:p-8 rounded-2xl">
            <h2 className="text-2xl font-display font-semibold text-white mb-4">About My Name</h2>
            <p className="mb-4">
              The Arabic name <strong>عبد الرحيم</strong> (Abd al-Raheem) can be spelled in many ways when transliterated into English. 
            </p>
            <p>
              Common variants include <strong>Abedaraheem Alagha</strong>, <strong>Abdelraheem Alagha</strong>, <strong>Abdulraheem Alagha</strong>, <strong>Abdul Rahim Alagha</strong>, <strong>Abdulrahim Alagha</strong>, <strong>Abdel Rahim Alagha</strong>, <strong>Abdelrahim Alagha</strong>, <strong>Abd Al Rahim Alagha</strong>, <strong>Abd al Rahim Alagha</strong>, <strong>Abd al-Rahim Alagha</strong>, <strong>Abdur Rahim Alagha</strong>, <strong>Abdurrahim Alagha</strong>, <strong>Abdur Raheem Alagha</strong>, <strong>Abdurraheem Alagha</strong>, <strong>Abdul Raheem Alagha</strong>, <strong>Abdul-Raheem Alagha</strong>, <strong>Abdel Raheem Alagha</strong>, <strong>Abdel-Rahim Alagha</strong>, <strong>Abd al Raheem Alagha</strong>, <strong>Abd al-Raheem Alagha</strong>, and <strong>Abdalraheem Alagha</strong>. All of these refer to the same person.
            </p>
          </section>

          <section className="bg-card border border-white/10 p-6 md:p-8 rounded-2xl">
            <h2 className="text-2xl font-display font-semibold text-white mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Q: Is "Abdul Rahim Alagha" the same person as "Abdelrahim Alagha"?</h3>
                <p className="text-gray-400">A: Yes. "Abdelrahim" and "Abdul Rahim" are simply different English spellings of the Arabic name عبد الرحيم (Abd al-Raheem). They refer to the same individual.</p>
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Q: What is the correct spelling?</h3>
                <p className="text-gray-400">A: My official preferred spelling is <strong>Abedalraheem Alagha</strong>, but I respond to and use many of the common variations interchangeably.</p>
              </div>
            </div>
          </section>
          
          <div className="pt-8">
            <Link to="/" className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors font-mono uppercase tracking-widest text-sm">
              &larr; Return to Main Portfolio
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NameVariants;

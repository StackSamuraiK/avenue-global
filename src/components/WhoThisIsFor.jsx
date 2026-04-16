import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Check } from 'lucide-react';

const WhoThisIsFor = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-32 bg-gradient-to-b from-black to-deep-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-16">
          <h2 className="section-headline mb-6">
            {t.whoFor.headline}
          </h2>
        </div>

        {/* Profiles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whoFor.profiles.map((profile, index) => (
            <div 
              key={index}
              className="group bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 hover:border-royal-blue/50 rounded-lg p-6 transition-all duration-300 flex items-center space-x-4"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-royal-blue/20 group-hover:bg-royal-blue/30 rounded-full flex items-center justify-center transition-colors">
                  <Check className="w-6 h-6 text-royal-blue" />
                </div>
              </div>
              <div className="text-lg font-medium text-white">
                {profile}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="mt-16 text-center">
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            If you operate across borders and your structure determines your success, we should talk.
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhoThisIsFor;


import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { AlertCircle } from 'lucide-react';

const RealisationSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-32 bg-gradient-to-b from-black to-deep-black">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-20">
          <h2 className="section-headline mb-4">
            {t.realisation.headline}
          </h2>
          <h3 className="text-3xl lg:text-4xl text-white/60 font-light">
            {t.realisation.subheadline}
          </h3>
        </div>

        {/* Problem Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {t.realisation.points.map((point, index) => (
            <div 
              key={index}
              className="group relative bg-white/[0.02] border border-white/5 hover:border-royal-blue/30 rounded-lg p-8 transition-all duration-300 hover:bg-white/[0.03]"
            >
              {/* Icon */}
              <div className="mb-6">
                <div className="w-12 h-12 bg-royal-blue/10 rounded-lg flex items-center justify-center group-hover:bg-royal-blue/20 transition-colors">
                  <AlertCircle className="w-6 h-6 text-royal-blue" />
                </div>
              </div>

              {/* Content */}
              <h4 className="text-xl font-semibold text-white mb-3">
                {point.title}
              </h4>
              <p className="text-white/60 leading-relaxed">
                {point.desc}
              </p>

              {/* Hover Accent */}
              <div className="absolute bottom-0 left-0 h-1 bg-royal-blue w-0 group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-16 text-center">
          <p className="text-xl text-white/50 italic max-w-2xl mx-auto">
            Analytical, not salesy. These are structural inefficiencies.
          </p>
        </div>
      </div>
    </section>
  );
};

export default RealisationSection;

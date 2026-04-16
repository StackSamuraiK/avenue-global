import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Target, Layers, TrendingUp } from 'lucide-react';

const ReframeSection = () => {
  const { t } = useLanguage();

  const icons = {
    0: Target,
    1: Layers,
    2: TrendingUp
  };

  return (
    <section className="relative py-32 bg-deep-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-royal-blue/5 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-20">
          <h2 className="section-headline mb-4">
            {t.reframe.headline}
          </h2>
          <h3 className="text-3xl lg:text-4xl text-royal-blue font-light">
            {t.reframe.subheadline}
          </h3>
        </div>

        {/* Points Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {t.reframe.points.map((point, index) => {
            const Icon = icons[index];
            
            return (
              <div 
                key={index}
                className="group relative bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 hover:border-royal-blue/50 rounded-lg p-8 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-14 h-14 bg-royal-blue/10 rounded-lg flex items-center justify-center group-hover:bg-royal-blue/20 group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-7 h-7 text-royal-blue" />
                  </div>
                </div>

                {/* Content */}
                <h4 className="text-xl font-semibold text-white mb-4">
                  {point.title}
                </h4>
                <p className="text-white/60 leading-relaxed">
                  {point.desc}
                </p>

                {/* Number Indicator */}
                <div className="absolute top-8 right-8 text-6xl font-bold text-white/[0.03] group-hover:text-royal-blue/10 transition-colors">
                  {index + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Separator */}
        <div className="mt-20 flex items-center justify-center">
          <div className="h-px bg-gradient-to-r from-transparent via-royal-blue/50 to-transparent w-full max-w-md"></div>
        </div>
      </div>
    </section>
  );
};

export default ReframeSection;


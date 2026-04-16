import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Search, Wrench, CheckCircle, Users } from 'lucide-react';

const ProcessSection = () => {
  const { t } = useLanguage();

  const icons = [Search, Wrench, CheckCircle, Users];

  return (
    <section id="process" className="relative py-32 bg-black">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-20">
          <h2 className="section-headline mb-6">
            {t.process.headline}
          </h2>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-royal-blue/30 to-transparent transform -translate-y-1/2"></div>

          {/* Steps Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {t.process.steps.map((step, index) => {
              const Icon = icons[index];
              
              return (
                <div 
                  key={index}
                  className="group text-center"
                >
                  {/* Step Number & Icon */}
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <div className="w-20 h-20 bg-gradient-to-br from-royal-blue/20 to-royal-blue/5 border-2 border-royal-blue/30 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:border-royal-blue/60 transition-all duration-300">
                        <Icon className="w-10 h-10 text-royal-blue" />
                      </div>
                      {/* Step Number Badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-royal-blue rounded-full flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl font-semibold text-white mb-4">
                    {step.title}
                  </h4>
                  <p className="text-white/60 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <p className="text-white/70 text-lg mb-6">Ready to explore your options?</p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-royal-blue hover:bg-royal-blue/90 text-white px-8 py-4 rounded-sm font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-royal-blue/30"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;


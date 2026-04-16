import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';

const FinalClose = () => {
  const { t } = useLanguage();

  const openCalendly = () => {
    window.open('https://calendly.com/sanskar-kimbocorp/learaboutsgwithavenue', '_blank');
  };

  return (
    <section className="relative py-32 bg-deep-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-royal-blue/5 rounded-full blur-3xl"></div>
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwyfHxnbG9iYWwlMjBuZXR3b3JrJTIwZmluYW5jaWFsfGVufDB8fHx8MTc3NDk3NzU1M3ww&ixlib=rb-4.1.0&q=85"
          alt="Global Network"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          {t.finalClose.headline}
        </h2>
        <h3 className="text-3xl lg:text-5xl font-light text-royal-blue mb-12">
          {t.finalClose.subheadline}
        </h3>

        {/* CTA */}
        <button 
          onClick={openCalendly}
          className="group inline-flex items-center space-x-3 bg-royal-blue hover:bg-royal-blue/90 text-white px-12 py-5 rounded-sm font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-royal-blue/40"
        >
          <span>{t.finalClose.cta}</span>
          <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
        </button>

        {/* Supporting Text */}
        <p className="mt-12 text-white/40 text-sm">
          Private consultations • No obligation • Strategic clarity
        </p>
      </div>
    </section>
  );
};

export default FinalClose;


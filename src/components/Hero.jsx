import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight } from 'lucide-react';
import StructureAssessmentTool from './StructureAssessmentTool';

const Hero = () => {
  const { t } = useLanguage();
  const [showAssessment, setShowAssessment] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openCalendly = () => {
    window.open('https://calendly.com/sanskar-kimbocorp/learaboutsgwithavenue', '_blank');
  };

  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black z-10"></div>
          <img 
            src="https://images.pexels.com/photos/33416438/pexels-photo-33416438.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            alt="Singapore Financial District"
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-royal-blue/5 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-royal-blue/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-5xl mx-auto px-6 lg:px-8 text-center pt-20">
          {/* Main Headline */}
          <h1 className="hero-headline mb-8">
            {t.hero.headline}
          </h1>

          {/* Subtext */}
          <p className="text-xl lg:text-2xl text-white/70 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
            {t.hero.subtext}
          </p>
          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
             onClick={() => setShowAssessment(true)}
              className="group bg-royal-blue hover:bg-royal-blue/90 text-white px-8 py-4 rounded-sm font-medium transition-all duration-300 hover:shadow-2xl hover:shadow-royal-blue/30 flex items-center space-x-2"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button 
              onClick={openCalendly}
              className="group bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-white/40 px-8 py-4 rounded-sm font-medium transition-all duration-300 backdrop-blur-sm"
            >
              {t.hero.ctaSecondary}
            </button>
          </div>

          {/* Assessment CTA Badge */}
          <div className="mt-8">
            <button
              onClick={() => setShowAssessment(true)}
              className="inline-flex items-center space-x-2 text-white/60 hover:text-royal-blue transition-colors text-sm group"
            >
              <span className="w-2 h-2 bg-royal-blue rounded-full animate-pulse"></span>
              <span>Take our 2-minute Structure Assessment</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-white/50 rounded-full animate-scroll"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Tool Modal */}
      <StructureAssessmentTool 
        isOpen={showAssessment} 
        onClose={() => setShowAssessment(false)} 
      />
    </>
  );
};

export default Hero;


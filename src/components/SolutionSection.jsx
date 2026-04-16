import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { TrendingUp, Globe, Rocket, Shield } from 'lucide-react';

const SolutionSection = () => {
  const { t } = useLanguage();

  const iconMap = {
    'TrendingUp': TrendingUp,
    'Globe': Globe,
    'Rocket': Rocket,
    'Shield': Shield
  };

  return (
    <section id="solution" className="relative py-32 bg-gradient-to-b from-deep-black to-black">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1533281808624-e9b07b4294ff?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwxfHxNYXJpbmElMjBCYXklMjBTaW5nYXBvcmV8ZW58MHx8fHwxNzc0OTc3NTY0fDA&ixlib=rb-4.1.0&q=85"
          alt="Singapore"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-20">
          <h2 className="section-headline mb-6">
            {t.solution.headline}
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            {t.solution.subtext}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {t.solution.benefits.map((benefit, index) => {
            const Icon = iconMap[benefit.icon];
            
            return (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-white/[0.05] to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-royal-blue/50 rounded-xl p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-royal-blue/10"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-royal-blue/20 to-royal-blue/5 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-royal-blue" />
                  </div>
                </div>

                {/* Content */}
                <h4 className="text-2xl font-semibold text-white mb-4">
                  {benefit.title}
                </h4>
                <p className="text-white/70 leading-relaxed text-lg">
                  {benefit.desc}
                </p>

                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-royal-blue/0 to-royal-blue/0 group-hover:from-royal-blue/5 group-hover:to-transparent transition-all duration-500 pointer-events-none"></div>
              </div>
            );
          })}
        </div>

        {/* Why Singapore Callout */}
        <div className="mt-16 bg-royal-blue/5 border border-royal-blue/20 rounded-xl p-8 backdrop-blur-sm">
          <h3 className="text-2xl font-semibold text-white mb-4 text-center">Why Singapore?</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-royal-blue mb-2">0%</div>
              <div className="text-white/60">Capital Gains Tax</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-royal-blue mb-2">22+</div>
              <div className="text-white/60">Banking Partners</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-royal-blue mb-2">MAS</div>
              <div className="text-white/60">Regulated Environment</div>
            </div>
          </div>
        </div>
        <div className="text-center mt-6">
          <p className="text-white/50 text-sm">
            Plus channel partner access to Hong Kong incorporation and global business immigration services
          </p>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;


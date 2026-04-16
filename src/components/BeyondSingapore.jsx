import React from 'react';
import { Building2, Plane, Globe2, ArrowRight } from 'lucide-react';

const BeyondSingapore = () => {
  const additionalServices = [
    {
      icon: Building2,
      title: 'Hong Kong Incorporation',
      description: 'Strategic access to Chinese markets with Hong Kong\'s business-friendly environment',
      features: [
        'Channel partner network',
        '0% territorial tax system',
        'Gateway to mainland China',
        'International financial hub'
      ],
      color: 'from-purple-500/20 to-purple-500/5'
    },
    {
      icon: Plane,
      title: 'Business Immigration Services',
      description: 'Expand your global footprint with strategic immigration solutions',
      features: [
        'US L-1, L-1A & L-2 Visas',
        'New Zealand Business Investor Work Visa',
        'Australia National Innovation Visa (Sub-class 858)',
        'Expert channel partners'
      ],
      color: 'from-blue-500/20 to-blue-500/5'
    }
  ];

  return (
    <section className="relative py-32 bg-gradient-to-b from-black to-deep-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div id="beyond-singapore" className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-royal-blue/20 text-royal-blue px-4 py-1 rounded-full text-sm font-medium mb-4">
            Channel Partner Services
          </div>
          <h2 className="section-headline mb-6">
            Beyond Singapore
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Expand your reach with our trusted channel partners for Hong Kong incorporation and global business immigration
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {additionalServices.map((service, index) => {
            const Icon = service.icon;
            
            return (
              <div 
                key={index}
                className="group relative bg-white/[0.02] border border-white/10 hover:border-royal-blue/30 rounded-xl p-8 transition-all duration-300 hover:transform hover:-translate-y-1 overflow-hidden"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-royal-blue/10 rounded-xl flex items-center justify-center group-hover:bg-royal-blue/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-8 h-8 text-royal-blue" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/70 mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-white/80 text-sm">
                        <ArrowRight className="w-4 h-4 text-royal-blue flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="text-royal-blue hover:text-royal-blue/80 font-medium transition-colors text-sm flex items-center space-x-2 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="text-center bg-white/[0.02] border border-white/10 rounded-xl p-6">
          <div className="flex items-center justify-center space-x-2 text-white/70">
            <Globe2 className="w-5 h-5 text-royal-blue" />
            <p className="text-sm">
              Through our trusted channel partner network, we provide seamless access to incorporation and immigration services beyond Singapore
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeyondSingapore;


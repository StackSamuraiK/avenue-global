import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Download, BookOpen, FileText, ArrowRight } from 'lucide-react';
import LeadCaptureModal from './LeadCaptureModal';

const ResourcesSection = () => {
  const { t } = useLanguage();
  const [showLeadCapture, setShowLeadCapture] = useState(false);

  const featuredResource = {
    title: 'The Singapore Solution',
    description: 'Complete guide to Singapore holding structures - understand how global founders optimize their capital positioning',
    icon: FileText,
    type: 'PDF Guide',
    url: 'https://drive.google.com/uc?export=download&id=1VNexbed4AnICcDpBRoZlF-r1NcSXbSum',
    featured: true
  };

  // Placeholder resources - will be populated later
  const comingSoonResources = [
    {
      title: 'Hong Kong vs Singapore',
      description: 'Comparative analysis for Asian market entry',
      icon: BookOpen,
      type: 'Article',
      available: false
    },
    {
      title: 'Business Immigration Guide',
      description: 'Navigate US, NZ & Australia visas',
      icon: Download,
      type: 'PDF',
      available: false
    }
  ];

  return (
    <>
      <section id="resources" className="relative py-32 bg-gradient-to-b from-deep-black to-black">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          {/* Headline */}
          <div className="text-center mb-16">
            <h2 className="section-headline mb-6">
              {t.resources.headline}
            </h2>
            <p className="text-white/60 text-lg">
              Expert insights on global structuring and capital optimization
            </p>
          </div>

          {/* Featured Resource */}
          <div className="mb-12">
            <div className="relative group bg-gradient-to-br from-royal-blue/10 to-royal-blue/5 border-2 border-royal-blue/30 hover:border-royal-blue/50 rounded-2xl p-8 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-royal-blue/20">
              <div className="absolute top-4 right-4 bg-royal-blue text-white text-xs font-bold px-3 py-1 rounded-full">
                FREE DOWNLOAD
              </div>

              <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-6 lg:space-y-0 lg:space-x-8">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-royal-blue/30 to-royal-blue/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FileText className="w-10 h-10 text-royal-blue" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow">
                  <div className="mb-2">
                    <span className="inline-block bg-white/5 text-white/60 text-xs font-medium px-3 py-1 rounded-full">
                      {featuredResource.type}
                    </span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3">
                    {featuredResource.title}
                  </h3>
                  <p className="text-white/70 text-lg mb-4 max-w-2xl">
                    {featuredResource.description}
                  </p>
                  <ul className="text-white/60 text-sm space-y-2 mb-6">
                    <li className="flex items-center space-x-2">
                      <ArrowRight className="w-4 h-4 text-royal-blue" />
                      <span>Why Singapore for holding structures</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <ArrowRight className="w-4 h-4 text-royal-blue" />
                      <span>Tax optimization strategies</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <ArrowRight className="w-4 h-4 text-royal-blue" />
                      <span>Step-by-step incorporation guide</span>
                    </li>
                  </ul>
                </div>

                {/* CTA */}
                <div className="flex-shrink-0">
                  <button
                    onClick={() => setShowLeadCapture(true)}
                    className="group bg-royal-blue hover:bg-royal-blue/90 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-royal-blue/30 flex items-center space-x-2"
                  >
                    <Download className="w-5 h-5 group-hover:animate-bounce" />
                    <span>Download Free</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Coming Soon Resources */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {comingSoonResources.map((resource, index) => {
              const Icon = resource.icon;
              
              return (
                <div 
                  key={index}
                  className="relative bg-white/[0.02] border border-white/10 rounded-xl p-6 opacity-60"
                >
                  {/* Coming Soon Badge */}
                  <div className="absolute top-4 right-4 bg-royal-blue/20 text-royal-blue text-xs font-medium px-3 py-1 rounded-full">
                    Coming Soon
                  </div>

                  {/* Icon */}
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-royal-blue/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-royal-blue/50" />
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-xl font-semibold text-white mb-2">
                    {resource.title}
                  </h4>
                  <p className="text-white/50 text-sm mb-3">
                    {resource.description}
                  </p>

                  {/* Type Badge */}
                  <div className="text-white/30 text-xs font-medium">
                    {resource.type}
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center bg-white/[0.02] border border-white/10 rounded-xl p-8">
            <p className="text-white/70 mb-6">
              Want exclusive insights delivered to your inbox?
            </p>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center space-x-2 text-royal-blue hover:text-royal-blue/80 font-medium transition-colors"
            >
              <span>Subscribe to Our Newsletter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Lead Capture Modal */}
      <LeadCaptureModal 
        isOpen={showLeadCapture}
        onClose={() => setShowLeadCapture(false)}
        resourceName="The Singapore Solution"
        resourceUrl={featuredResource.url}
      />
    </>
  );
};

export default ResourcesSection;


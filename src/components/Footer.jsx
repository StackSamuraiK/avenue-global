import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ExternalLink, Mail } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-deep-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_structure-capital/artifacts/7o8eyup2_667595b2c12ec45428957726_-RGgeljiH3bK6NxyfH12v8vaV__y-unLRI7saw-ug5Y.webp" 
                alt="Avenue Global" 
                className="h-10 w-10"
              />
              <div>
                <div className="text-white font-semibold text-lg">Avenue Global</div>
                <div className="text-white/40 text-sm">{t.footer.tagline}</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              {t.footer.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/50 hover:text-royal-blue transition-colors text-sm"
                >
                  Singapore Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('beyond-singapore')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/50 hover:text-royal-blue transition-colors text-sm"
                >
                  Hong Kong & Immigration
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/50 hover:text-royal-blue transition-colors text-sm"
                >
                  Process
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('resources')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/50 hover:text-royal-blue transition-colors text-sm"
                >
                  Resources
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-white/50 hover:text-royal-blue transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="space-y-3">
              <a 
                href="mailto:sanskar@avenueglobal.in" 
                className="flex items-center space-x-2 text-white/50 hover:text-royal-blue transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>sanskar@avenueglobal.in</span>
              </a>
              <a 
                href="https://www.linkedin.com/company/avenue-consulting-pvt-ltd/" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-white/50 hover:text-royal-blue transition-colors text-sm"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
            
            {/* Kimbocorp Alliance */}
            <div className="mt-6 pt-6 border-t border-white/5">
              <p className="text-white/40 text-xs mb-2">In Alliance With</p>
              <div className="text-white/60 font-semibold">Kimbocorp</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-white/40 text-sm">
              ©️ {currentYear} Avenue Global Consulting. {t.footer.rights}
            </p>
            <div className="flex space-x-6">
              <button className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t.footer.links.privacy}
              </button>
              <button className="text-white/40 hover:text-white/60 text-sm transition-colors">
                {t.footer.links.terms}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


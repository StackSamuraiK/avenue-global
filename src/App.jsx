import React from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Hero from './components/Hero';
import RealisationSection from './components/RealisationSection';
import ReframeSection from './components/ReframeSection';
import SolutionSection from './components/SolutionSection';
import WhoThisIsFor from './components/WhoThisIsFor';
import ProcessSection from './components/ProcessSection';
import BeyondSingapore from './components/BeyondSingapore';
import FinalClose from './components/FinalClose';
import ContactForm from './components/ContactForm';
import ResourcesSection from './components/ResourcesSection';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <div className="bg-black min-h-screen text-white font-sans">
        <Hero />
        <RealisationSection />
        <ReframeSection />
        <SolutionSection />
        <WhoThisIsFor />
        <ProcessSection />
        <BeyondSingapore />
        <ResourcesSection />
        <FinalClose />
        <ContactForm />
        <Footer />
        <LiveChat />
      </div>
    </LanguageProvider>
  );
}

export default App;

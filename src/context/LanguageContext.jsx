import React, { createContext, useContext, useState } from 'react';

const defaultTranslations = {
  hero: {
    headline: "Transform Your Vision Into Reality",
    subtext: "Navigate the complex landscape of modern business with our proven strategies and tools.",
    ctaPrimary: "Get Started Now",
    ctaSecondary: "Schedule a Call"
  },
  realisation: {
    headline: "The Realisation",
    subheadline: "Identifying the core challenges holding you back",
    points: [
      { title: "Fragmented Data", desc: "Data is siloed across too many separate systems." },
      { title: "Manual Processes", desc: "Too much time spent on error-prone manual tasks." },
      { title: "Lack of Insight", desc: "Decision making is delayed by slow reporting." },
      { title: "Compliance Risks", desc: "Struggling to keep up with changing regulations." }
    ]
  },
  reframe: {
    headline: "The Reframe",
    subheadline: "A new perspective on structural efficiency",
    points: [
      { title: "Targeted Strategy", desc: "We focus on high-impact areas first." },
      { title: "Layered Approach", desc: "Building a solid foundation before scaling." },
      { title: "Continuous Growth", desc: "Implementing systems that scale with you." }
    ]
  },
  solution: {
    headline: "The Solution",
    subtext: "Our comprehensive platform designed for modern enterprises.",
    benefits: [
      { icon: "TrendingUp", title: "Accelerated Growth", desc: "Boost your revenue with our proven methodologies." },
      { icon: "Globe", title: "Global Reach", desc: "Expand your business across international borders seamlessly." },
      { icon: "Rocket", title: "Rapid Deployment", desc: "Get up and running in a fraction of the usual time." },
      { icon: "Shield", title: "Enterprise Security", desc: "Bank-grade security protecting your most valuable assets." }
    ]
  },
  whoFor: {
    headline: "Who This Is For",
    profiles: [
      "Founders with multi-jurisdictional operations",
      "Family offices seeking tax-efficient structures",
      "Entrepreneurs planning international expansion",
      "Investors optimizing cross-border capital flows",
      "Businesses needing regulatory compliance",
      "High-net-worth individuals restructuring assets"
    ]
  },
  process: {
    headline: "Our Process",
    steps: [
      { title: "Discovery", desc: "We analyze your current structure and identify opportunities." },
      { title: "Strategy", desc: "We design a tailored plan for your specific needs." },
      { title: "Execution", desc: "We handle the entire setup process end-to-end." },
      { title: "Support", desc: "Ongoing compliance and optimization support." }
    ]
  },
  finalClose: {
    headline: "Ready to Optimize?",
    subheadline: "Let's Build Your Structure",
    cta: "Book a Free Consultation"
  },
  contact: {
    headline: "Get in Touch",
    subtext: "Take the first step towards a optimized global structure.",
    form: {
      name: "Full Name",
      email: "Email Address",
      company: "Company Name",
      message: "Your Message",
      submit: "Send Inquiry",
      submitting: "Sending...",
      success: "Thank you! We'll be in touch shortly.",
      error: "Something went wrong. Please try again."
    }
  },
  resources: {
    headline: "Resources"
  },
  footer: {
    tagline: "Global Structure Experts",
    description: "Helping businesses and investors build efficient cross-border structures through Singapore and beyond.",
    rights: "All rights reserved.",
    links: {
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    }
  }
};

const LanguageContext = createContext({
  t: defaultTranslations,
  language: 'en',
  setLanguage: () => {}
});

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const value = {
    t: defaultTranslations,
    language,
    setLanguage
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);

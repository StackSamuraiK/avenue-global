import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import emailjs from '@emailjs/browser';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

const SERVICE_ID = 'service_3g7vocg';
const TEMPLATE_ID = 'template_h0h3ryn';
const PUBLIC_KEY = 'JovNHDcXYxPC9NejY';

const ContactForm = () => {
  const { t } = useLanguage();
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        { publicKey: PUBLIC_KEY }
      );
      console.log('EmailJS SUCCESS:', result.status, result.text);
      setStatus('success');
      setFormData({ name: '', email: '', company: '', message: '' });

      // Reset success message after 5 seconds
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.log('EmailJS FAILED:', error.text || error.message);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="relative py-32 bg-black">
      <div className="max-w-2xl mx-auto px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center mb-12">
          <h2 className="section-headline mb-6">
            {t.contact.headline}
          </h2>
          <p className="text-white/60 text-lg">
            {t.contact.subtext}
          </p>
        </div>

        {/* Form */}
        <div className="bg-white/[0.02] border border-white/10 rounded-xl p-8 backdrop-blur-sm">
          {status === 'success' ? (
            <div className="text-center py-12">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <p className="text-xl text-white mb-2">{t.contact.form.success}</p>
              <button
                onClick={() => setStatus('idle')}
                className="text-royal-blue hover:text-royal-blue/80 text-sm mt-4"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-white/80 font-medium mb-2">
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-royal-blue/50 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                  placeholder="John Smith"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-white/80 font-medium mb-2">
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-royal-blue/50 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                  placeholder="john@company.com"
                />
              </div>

              {/* Company */}
              <div>
                <label htmlFor="company" className="block text-white/80 font-medium mb-2">
                  {t.contact.form.company}
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-royal-blue/50 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                  placeholder="Your Company Ltd"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-white/80 font-medium mb-2">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 focus:border-royal-blue/50 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue/20 resize-none"
                  placeholder="Tell us about your project or inquiry..."
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-royal-blue hover:bg-royal-blue/90 disabled:bg-royal-blue/50 text-white py-4 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-royal-blue/30 flex items-center justify-center space-x-2"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{t.contact.form.submitting}</span>
                  </>
                ) : (
                  <span>{t.contact.form.submit}</span>
                )}
              </button>

              {/* Error Message */}
              {status === 'error' && (
                <div className="flex items-center space-x-2 text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg p-4">
                  <AlertCircle className="w-5 h-5" />
                  <span>{t.contact.form.error}</span>
                </div>
              )}
            </form>
          )}
        </div>

        {/* Alternative Contact */}
        <div className="mt-8 text-center">
          <p className="text-white/40 text-sm mb-4">Or schedule a call directly</p>
          <button
            onClick={() => window.open('https://calendly.com/sanskar-kimbocorp/learaboutsgwithavenue', '_blank')}
            className="text-royal-blue hover:text-royal-blue/80 font-medium transition-colors"
          >
            View Available Times →
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

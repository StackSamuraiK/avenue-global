import React, { useState } from 'react';
import { X, Download, Loader2, CheckCircle2, FileText } from 'lucide-react';

const LeadCaptureModal = ({ isOpen, onClose, resourceName, resourceUrl }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success, error

  const triggerDownload = (url) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = '';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      setStatus('success');

      console.log('Lead captured:', { ...formData, resource_downloaded: resourceName });

      // Trigger download after showing success
      setTimeout(() => {
        triggerDownload(resourceUrl);
        setTimeout(() => {
          onClose();
          setFormData({ name: '', email: '', phone: '' });
          setStatus('idle');
        }, 2000);
      }, 1000);

    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative bg-deep-black border border-white/10 rounded-2xl max-w-md w-full">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          {status === 'success' ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
              <p className="text-white/60 mb-4">
                Your download is starting...
              </p>
              <div className="flex items-center justify-center space-x-2 text-royal-blue">
                <Download className="w-5 h-5 animate-bounce" />
                <span className="text-sm">Preparing your PDF</span>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-6">
                <div className="w-16 h-16 bg-royal-blue/20 rounded-xl flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-royal-blue" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Download: {resourceName}
                </h2>
                <p className="text-white/60 text-sm">
                  Enter your details to receive instant access to this exclusive resource
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-white/80 font-medium mb-2 text-sm">
                    Full Name *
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
                  <label htmlFor="email" className="block text-white/80 font-medium mb-2 text-sm">
                    Email Address *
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

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-white/80 font-medium mb-2 text-sm">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-royal-blue/50 rounded-lg px-4 py-3 text-white placeholder-white/30 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full bg-royal-blue hover:bg-royal-blue/90 disabled:bg-royal-blue/50 text-white py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-royal-blue/30 flex items-center justify-center space-x-2"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5" />
                      <span>Get Instant Access</span>
                    </>
                  )}
                </button>

                {/* Error Message */}
                {status === 'error' && (
                  <div className="text-red-400 text-sm text-center bg-red-400/10 border border-red-400/20 rounded-lg p-3">
                    Something went wrong. Please try again.
                  </div>
                )}

                {/* Privacy Note */}
                <p className="text-white/40 text-xs text-center">
                  We respect your privacy. Your information will never be shared.
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadCaptureModal;


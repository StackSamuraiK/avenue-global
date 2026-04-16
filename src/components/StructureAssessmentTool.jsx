import React, { useState } from 'react';
import { X, ArrowRight, AlertCircle, CheckCircle2, TrendingUp } from 'lucide-react';

const StructureAssessmentTool = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 'revenue',
      question: 'What is your annual business revenue?',
      options: [
        { value: 10, label: 'Under $500K', impact: 'low' },
        { value: 30, label: '$500K - $2M', impact: 'medium' },
        { value: 50, label: '$2M - $10M', impact: 'high' },
        { value: 70, label: 'Over $10M', impact: 'critical' }
      ]
    },
    {
      id: 'jurisdictions',
      question: 'How many countries do you operate in?',
      options: [
        { value: 0, label: 'Single country only', impact: 'low' },
        { value: 20, label: '2-3 countries', impact: 'medium' },
        { value: 40, label: '4-6 countries', impact: 'high' },
        { value: 60, label: '7+ countries', impact: 'critical' }
      ]
    },
    {
      id: 'tax_rate',
      question: 'What is your current effective corporate tax rate?',
      options: [
        { value: 0, label: 'Under 15%', impact: 'low' },
        { value: 20, label: '15-20%', impact: 'medium' },
        { value: 40, label: '20-30%', impact: 'high' },
        { value: 60, label: 'Over 30%', impact: 'critical' }
      ]
    },
    {
      id: 'payment_friction',
      question: 'How would you rate your cross-border payment efficiency?',
      options: [
        { value: 0, label: 'Seamless, no issues', impact: 'low' },
        { value: 15, label: 'Minor delays occasionally', impact: 'medium' },
        { value: 35, label: 'Frequent conversion costs', impact: 'high' },
        { value: 50, label: 'Major bottleneck for growth', impact: 'critical' }
      ]
    },
    {
      id: 'expansion',
      question: 'Are you planning to expand to new markets?',
      options: [
        { value: 0, label: 'No plans currently', impact: 'low' },
        { value: 20, label: 'Considering within 2 years', impact: 'medium' },
        { value: 40, label: 'Planning within 12 months', impact: 'high' },
        { value: 60, label: 'Actively expanding now', impact: 'critical' }
      ]
    }
  ];

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
    
    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setTimeout(() => setShowResults(true), 300);
    }
  };

  const calculateScore = () => {
    const total = Object.values(answers).reduce((sum, val) => sum + val, 0);
    const maxScore = questions.reduce((sum, q) => sum + Math.max(...q.options.map(o => o.value)), 0);
    return Math.round((total / maxScore) * 100);
  };

  const getRecommendation = (score) => {
    if (score >= 70) {
      return {
        level: 'CRITICAL',
        color: 'text-red-400',
        bgColor: 'bg-red-400/10',
        borderColor: 'border-red-400/30',
        title: 'Urgent Structural Inefficiency Detected',
        description: 'Your current structure is significantly limiting your growth potential and profitability. You\'re likely losing 25-40% of potential value to structural inefficiencies.',
        recommendation: 'Immediate restructuring could save you hundreds of thousands annually. A Singapore holding structure would address all identified pain points.',
        action: 'Book a Priority Consultation'
      };
    } else if (score >= 40) {
      return {
        level: 'HIGH',
        color: 'text-orange-400',
        bgColor: 'bg-orange-400/10',
        borderColor: 'border-orange-400/30',
        title: 'Significant Optimization Opportunity',
        description: 'Your business has clear structural inefficiencies that are costing you growth and capital retention. You\'re leaving substantial value on the table.',
        recommendation: 'A properly designed holding structure could reduce tax exposure by 15-25% and unlock trapped capital for reinvestment.',
        action: 'Schedule Strategic Review'
      };
    } else if (score >= 20) {
      return {
        level: 'MODERATE',
        color: 'text-yellow-400',
        bgColor: 'bg-yellow-400/10',
        borderColor: 'border-yellow-400/30',
        title: 'Room for Strategic Improvement',
        description: 'While your current setup is functional, there are opportunities to optimize for future growth and efficiency.',
        recommendation: 'As you scale, proactive structuring will prevent costly restructuring later. Singapore offers a strategic advantage for expansion.',
        action: 'Explore Your Options'
      };
    } else {
      return {
        level: 'LOW',
        color: 'text-green-400',
        bgColor: 'bg-green-400/10',
        borderColor: 'border-green-400/30',
        title: 'Well-Positioned Structure',
        description: 'Your current structure appears relatively efficient. However, as markets evolve, staying ahead is crucial.',
        recommendation: 'Consider a consultation to future-proof your structure and explore expansion opportunities with Singapore\'s advantages.',
        action: 'Learn About Singapore Benefits'
      };
    }
  };

  const resetAssessment = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResults(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative bg-deep-black border border-white/10 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {!showResults ? (
          <div className="p-8 lg:p-12">
            {/* Header */}
            <div className="mb-8">
              <div className="inline-block bg-royal-blue/20 text-royal-blue px-4 py-1 rounded-full text-sm font-medium mb-4">
                Question {currentStep + 1} of {questions.length}
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                Structure Assessment
              </h2>
              <p className="text-white/60">
                Discover your capital inefficiency score
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8 h-2 bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-royal-blue to-blue-400 transition-all duration-500"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              ></div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-white mb-6">
                {questions[currentStep].question}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {questions[currentStep].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(questions[currentStep].id, option.value)}
                    className={`w-full text-left p-5 rounded-lg border transition-all duration-300 ${
                      answers[questions[currentStep].id] === option.value
                        ? 'bg-royal-blue/20 border-royal-blue text-white'
                        : 'bg-white/[0.02] border-white/10 hover:border-royal-blue/50 hover:bg-white/[0.05] text-white/90'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{option.label}</span>
                      {answers[questions[currentStep].id] === option.value && (
                        <CheckCircle2 className="w-5 h-5 text-royal-blue" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Navigation */}
            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-white/60 hover:text-white transition-colors text-sm"
              >
                ← Previous Question
              </button>
            )}
          </div>
        ) : (
          <div className="p-8 lg:p-12">
            {/* Results */}
            {(() => {
              const score = calculateScore();
              const rec = getRecommendation(score);
              
              return (
                <>
                  {/* Score Display */}
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-royal-blue/20 to-royal-blue/5 border-4 border-royal-blue/30 mb-6">
                      <div>
                        <div className="text-5xl font-bold text-white">{score}</div>
                        <div className="text-sm text-white/60">/ 100</div>
                      </div>
                    </div>
                    <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3">
                      Your Inefficiency Score
                    </h2>
                    <div className={`inline-block px-4 py-2 rounded-full ${rec.bgColor} ${rec.color} font-semibold mb-4`}>
                      {rec.level} PRIORITY
                    </div>
                  </div>

                  {/* Recommendation Card */}
                  <div className={`border ${rec.borderColor} ${rec.bgColor} rounded-xl p-6 mb-8`}>
                    <div className="flex items-start space-x-3 mb-4">
                      <AlertCircle className={`w-6 h-6 ${rec.color} flex-shrink-0 mt-1`} />
                      <div>
                        <h3 className="text-xl font-bold text-white mb-2">{rec.title}</h3>
                        <p className="text-white/80 mb-4">{rec.description}</p>
                        <div className="bg-white/5 border border-white/10 rounded-lg p-4">
                          <div className="flex items-start space-x-2">
                            <TrendingUp className="w-5 h-5 text-royal-blue flex-shrink-0 mt-0.5" />
                            <p className="text-white/90 text-sm">{rec.recommendation}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="space-y-3">
                    <button
                      onClick={() => window.open('https://calendly.com/sanskar-kimbocorp/learaboutsgwithavenue', '_blank')}
                      className="w-full bg-royal-blue hover:bg-royal-blue/90 text-white py-4 px-6 rounded-lg font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-royal-blue/30 flex items-center justify-center space-x-2"
                    >
                      <span>{rec.action}</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                    
                    <button
                      onClick={() => {
                        onClose();
                        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/20 py-4 px-6 rounded-lg font-medium transition-all duration-300"
                    >
                      Send My Results via Email
                    </button>

                    <button
                      onClick={resetAssessment}
                      className="w-full text-white/60 hover:text-white py-2 text-sm transition-colors"
                    >
                      Retake Assessment
                    </button>
                  </div>

                  {/* Disclaimer */}
                  <p className="text-white/40 text-xs text-center mt-6">
                    This assessment provides general insights. Book a consultation for personalized analysis.
                  </p>
                </>
              );
            })()}
          </div>
        )}
      </div>
    </div>

);
};

export default StructureAssessmentTool;


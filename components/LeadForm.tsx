
import React, { useState } from 'react';
import { FormStep } from '../types';

export const LeadForm: React.FC = () => {
  const [step, setStep] = useState<FormStep>(FormStep.GOAL);
  const [formData, setFormData] = useState({
    goal: '',
    score: '',
    name: '',
    email: '',
    phone: '',
    consent: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    // Simulate API network request for better UX (1.5s delay)
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    nextStep();
    
    // Trigger success toast
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  const renderStep = () => {
    switch (step) {
      case FormStep.GOAL:
        return (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 text-slate-900">What is your primary goal?</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Home Purchase', 'Auto Loan', 'Better Interest Rates'].map((g) => (
                <button
                  key={g}
                  onClick={() => { setFormData({...formData, goal: g}); nextStep(); }}
                  className={`p-6 rounded-2xl border transition-all duration-300 text-left shadow-sm group ${
                    formData.goal === g 
                      ? 'border-blue-500 bg-blue-500/10 text-blue-500 shadow-[inset_0_0_20px_rgba(59,130,246,0.15)]' 
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-600 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-[0_10px_20px_-5px_rgba(59,130,246,0.15),inset_0_0_20px_rgba(59,130,246,0.08)]'
                  }`}
                  aria-label={`Select goal: ${g}`}
                >
                  <div className={`font-bold transition-colors ${formData.goal === g ? 'text-blue-500' : 'group-hover:text-blue-600'}`}>{g}</div>
                </button>
              ))}
            </div>
            <p className="text-sm mt-6 text-center text-slate-500">Choosing a goal helps us tailor your free analysis.</p>
          </div>
        );

      case FormStep.SCORE:
        return (
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold mb-4 text-slate-900">What is your estimated score?</h3>
            <p className="text-sm mb-8 text-slate-500">A ballpark figure is fine. If you aren't sure, select "I don't know."</p>
            <div className="grid grid-cols-2 gap-4">
              {['300-500', '501-600', '601-700', 'I don\'t know'].map((s) => (
                <button
                  key={s}
                  onClick={() => { setFormData({...formData, score: s}); nextStep(); }}
                  className="p-6 rounded-2xl border transition-all duration-300 font-bold shadow-sm border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-blue-700 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-[0_10px_20px_-5px_rgba(59,130,246,0.15),inset_0_0_20px_rgba(59,130,246,0.08)]"
                  aria-label={`Select score range: ${s}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button onClick={prevStep} className="mt-8 text-slate-400 hover:text-slate-500 transition-colors text-sm font-medium">← Back to previous step</button>
          </div>
        );

      case FormStep.CONTACT:
        return (
          <form onSubmit={handleSubmit} className="animate-fade-in space-y-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2 text-slate-900">Final Step: Contact Information</h3>
              <p className="text-sm mb-6 text-slate-500">Enter your details to receive your personalized credit blueprint.</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-700">Full Name</label>
                <input 
                  type="text" 
                  required
                  autoComplete="name"
                  placeholder="e.g. John Doe"
                  className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition-all bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-100 text-base"
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-700">Email Address</label>
                  <input 
                    type="email" 
                    required
                    autoComplete="email"
                    inputMode="email"
                    placeholder="john@example.com"
                    className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition-all bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-100 text-base"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 text-slate-700">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    autoComplete="tel"
                    inputMode="numeric"
                    placeholder="(555) 000-0000"
                    className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 transition-all bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:ring-blue-100 text-base"
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-3 cursor-pointer group p-2 -ml-2 rounded-lg hover:bg-slate-50/5 transition-colors">
                <input 
                  type="checkbox" 
                  required
                  className="mt-1 w-4 h-4 rounded border-slate-300 bg-white checked:bg-blue-600 focus:ring-blue-500"
                  onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                />
                <span className="text-[10px] leading-relaxed text-slate-500">
                  By clicking "Get My Analysis", I provide my electronic signature and express written consent to receive recurring automated marketing calls and text messages (e.g., SMS/MMS) from UCHVA Global and its partners to the phone number provided, even if it is on a state or national Do Not Call list. Consent is not a condition of purchase. Message and data rates may apply. SMS frequency varies. Reply STOP to opt-out.
                </span>
              </label>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-xl font-bold shadow-xl transform transition-all duration-300 ${
                isSubmitting 
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed scale-100 shadow-none' 
                  : 'bg-[#0090ff] hover:bg-blue-700 text-white shadow-blue-500/20 hover:scale-[1.02]'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-slate-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                'Get My Free Analysis'
              )}
            </button>
            <button 
              onClick={prevStep} 
              type="button" 
              disabled={isSubmitting}
              className="block w-full text-center text-slate-400 hover:text-slate-500 transition-colors text-sm font-medium disabled:opacity-50"
            >
              ← Back
            </button>
          </form>
        );

      case FormStep.SUCCESS:
        return (
          <div className="text-center py-10 animate-fade-in">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg bg-green-100 text-green-600 shadow-sm">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold mb-4 text-slate-900">Analysis Requested!</h3>
            <p className="text-lg mb-8 text-slate-600">
              Thank you, {formData.name.split(' ')[0]}. A credit specialist will review your information and reach out via {formData.phone} within 24 business hours.
            </p>
            <div className="p-6 rounded-2xl border text-left bg-slate-50 border-slate-200">
              <h4 className="font-bold mb-3 uppercase text-xs tracking-widest text-slate-800">Next Steps:</h4>
              <ul className="text-sm space-y-3 text-slate-600">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                  Check your email for a confirmation receipt.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                  Keep your phone nearby for our introductory call.
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                  Access your secure client portal (link sent to email).
                </li>
              </ul>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <div className="p-8 md:p-12 rounded-[32px] shadow-2xl relative overflow-hidden transition-all duration-700 border glass-panel bg-white border-white/60">
        {/* Top Gradient Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] hidden"></div>

        {/* Progress Bar */}
        {step < FormStep.SUCCESS && (
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-100">
            <div 
              className="h-full transition-all duration-500 bg-[#0090ff]"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}
        {renderStep()}
      </div>

      {/* Toast Notification */}
      <div className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 transform ${showToast ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'}`}>
        <div className="bg-slate-900/90 backdrop-blur-md text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-slate-700/50">
          <div className="bg-green-500/20 p-2 rounded-full">
            <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-sm">Request Sent</h4>
            <p className="text-xs text-slate-400">We'll be in touch shortly.</p>
          </div>
          <button 
            onClick={() => setShowToast(false)} 
            className="ml-2 text-slate-500 hover:text-white transition-colors"
            aria-label="Close notification"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};

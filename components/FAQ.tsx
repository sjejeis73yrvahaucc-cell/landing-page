
import React, { useState } from 'react';
import { FAQItem } from '../types';

const FAQS: FAQItem[] = [
  {
    question: "How long does credit repair take?",
    answer: "Most clients see significant progress within 45 to 90 days. However, complex cases involving multiple major inaccuracies may take 6 months or longer to fully resolve."
  },
  {
    question: "Can you guarantee a specific credit score increase?",
    answer: "No. Federal law prohibits credit repair organizations from guaranteeing results. We focus on the legal removal of inaccurate or unverifiable items, which often results in a score increase."
  },
  {
    question: "Is credit repair legal?",
    answer: "Yes, it is 100% legal under the Fair Credit Reporting Act (FCRA). You have the legal right to challenge any information on your credit report that is inaccurate, untimely, or unverifiable."
  },
  {
    question: "What items can you remove?",
    answer: "We dispute late payments, charge-offs, collections, bankruptcies, foreclosures, and any other inaccurate data points reported by lenders or collection agencies."
  },
  {
    question: "Do I have to pay upfront?",
    answer: "No. Under the Credit Repair Organizations Act (CROA), we do not charge any upfront fees before services are rendered. Your initial analysis is completely free."
  },
  {
    question: "Can I do credit repair myself?",
    answer: "Yes, you have the right to dispute items for free with credit bureaus directly. Our clients hire us for our expertise in consumer law and to handle the time-consuming administrative work."
  },
  {
    question: "How much does it cost?",
    answer: "After your free analysis, we provide a transparent flat-fee or monthly structure based on the complexity of your report. There are no hidden costs or surprise charges."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 md:px-12 bg-transparent relative z-10">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold mb-12 text-center tracking-tight text-slate-900">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div 
              key={idx} 
              className={`rounded-2xl border transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] overflow-hidden ${
                openIndex === idx 
                  ? 'border-blue-400/50 bg-blue-50/10 backdrop-blur-sm shadow-[inset_0_0_20px_rgba(59,130,246,0.1)]'
                  : 'border-slate-200 bg-white/80 backdrop-blur-sm hover:border-blue-300 hover:scale-[1.01] hover:shadow-[0_4px_20px_-5px_rgba(59,130,246,0.1),inset_0_0_15px_rgba(59,130,246,0.05)]'
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 text-left flex justify-between items-center gap-4 focus:outline-none group"
              >
                <span className={`font-bold text-lg transition-colors duration-300 ${
                  openIndex === idx 
                    ? 'text-[#0090ff]' 
                    : 'text-slate-800 group-hover:text-slate-900'
                }`}>
                  {faq.question}
                </span>
                
                {/* Icon Wrapper */}
                <div className={`relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                  openIndex === idx ? 'bg-blue-100 rotate-45' : 'bg-transparent group-hover:bg-slate-100'
                }`}>
                  <span className={`text-2xl leading-none transition-colors duration-300 ${
                    openIndex === idx ? 'text-[#0090ff]' : 'text-slate-400 group-hover:text-slate-600'
                  }`}>+</span>
                </div>
              </button>
              
              {/* Smooth Grid Animation */}
              <div 
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1.0)] ${
                  openIndex === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 leading-relaxed text-slate-600">
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

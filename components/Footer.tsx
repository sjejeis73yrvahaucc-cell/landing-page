
import React from 'react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="pt-20 pb-10 px-6 md:px-12 bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-white/5 rounded-lg p-3 backdrop-blur-sm border border-white/5 inline-block">
                 {/* Footer Logo - Slightly smaller to fit UI */}
                 <Logo className="h-10 w-auto" />
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              UCHVA GLOBAL | 123 Financial Way, Suite 400, Wilmington, DE 19801 | (800) 555-0199
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-widest text-slate-500">Legal</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-[#0090ff] transition-colors" aria-label="View Privacy Policy">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#0090ff] transition-colors" aria-label="View Refund Policy">Refund Policy</a></li>
              <li><a href="#" className="hover:text-[#0090ff] transition-colors" aria-label="View Terms of Service">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#0090ff] transition-colors" aria-label="View Do Not Call Policy">Do Not Call Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-sm uppercase tracking-widest text-slate-500">Portal</h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              All active clients receive access to our 256-bit encrypted secure client portal for 24/7 recordkeeping and progress tracking.
            </p>
            <a href="#" className="text-sm font-bold text-[#0090ff] hover:text-blue-400 transition-colors">Client Login →</a>
          </div>

          <div className="flex flex-col gap-4 items-start md:items-end">
             <div className="p-3 border border-slate-700 rounded-xl bg-slate-800 flex items-center gap-3">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-bold text-slate-300">SYSTEM STATUS: OPERATIONAL</span>
             </div>
          </div>
        </div>

        <div className="p-8 bg-slate-800 rounded-3xl border border-slate-700">
          <p className="text-[11px] text-slate-400 leading-relaxed text-center">
            <strong>Legal Disclaimer:</strong> UCHVA Global is a credit repair organization. We do not provide legal or tax advice. We do not guarantee specific credit score increases or the removal of accurate, timely, and verifiable information. Consumers have a legal right to dispute inaccurate, incomplete, or unverifiable items on their credit reports for free by contacting credit bureaus directly. All results shown are for illustrative purposes and vary based on individual circumstances. We operate in full compliance with the Credit Repair Organizations Act (CROA).
          </p>
        </div>
        
        <div className="mt-10 pt-10 border-t border-slate-800 text-center text-[10px] text-slate-500">
          © {new Date().getFullYear()} UCHVA GLOBAL. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

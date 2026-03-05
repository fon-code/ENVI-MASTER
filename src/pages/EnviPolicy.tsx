import React from 'react';
import { CheckCircle, Download, Printer } from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';

export default function EnviPolicy() {
  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full p-8 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto w-full animate-slide-up pb-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#15191E] tracking-tight font-brand">ENVIRONMENTAL POLICY</h1>
            <p className="text-[#5C7962] text-sm mt-1">ISO 14001:2015 Compliant</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/60 border border-white/80 rounded-lg text-sm font-bold text-[#5C7962] hover:text-[#15191E] hover:bg-white transition-all shadow-sm">
              <Printer size={16} /> Print
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#728C14] text-white rounded-lg text-sm font-bold hover:bg-[#47622B] transition-all shadow-md">
              <Download size={16} /> Download PDF
            </button>
          </div>
        </div>

        <GlassyCard className="p-10 bg-white/80 relative">
          <div className="absolute top-0 left-0 w-2 h-full bg-[#728C14]"></div>
          
          <div className="text-center mb-10 border-b border-[#80917D]/20 pb-8">
            <h2 className="text-2xl font-serif font-bold text-[#15191E] mb-2">SUGAR MILL CORPORATION</h2>
            <h3 className="text-lg font-bold text-[#728C14] tracking-widest uppercase">Environmental Policy Statement</h3>
          </div>

          <div className="space-y-6 text-[#2e402a] leading-relaxed">
            <p>
              Sugar Mill Corporation is committed to conducting its operations in an environmentally responsible and sustainable manner. We recognize that protecting the environment is integral to our business success and our responsibility to the community.
            </p>
            
            <p className="font-bold text-[#15191E]">To fulfill this commitment, we shall:</p>

            <ul className="space-y-4 pl-2">
              {[
                "Comply with all applicable environmental laws, regulations, and other requirements to which the company subscribes.",
                "Continuously improve our Environmental Management System (EMS) to enhance environmental performance.",
                "Prevent pollution by minimizing waste generation, reducing emissions, and optimizing the use of natural resources such as water and energy.",
                "Promote the reuse and recycling of materials, particularly utilizing bagasse for renewable energy generation.",
                "Set and review environmental objectives and targets regularly to ensure alignment with our strategic direction.",
                "Educate, train, and motivate employees to carry out tasks in an environmentally responsible manner.",
                "Communicate this policy to all persons working for or on behalf of the organization and make it available to the public."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle className="text-[#E89528] shrink-0 mt-1" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-12 pt-8 border-t border-[#80917D]/20 flex justify-between items-end">
              <div>
                <p className="text-sm font-bold text-[#15191E]">Effective Date: January 1, 2026</p>
                <p className="text-xs text-[#5C7962]">Revision: 03</p>
              </div>
              <div className="text-center">
                <div className="w-40 h-16 border-b border-[#15191E] mb-2 flex items-end justify-center pb-1">
                  <span className="font-serif italic text-2xl text-[#15191E]/60">Somchai M.</span>
                </div>
                <p className="text-sm font-bold text-[#15191E]">Mr. Somchai Managing</p>
                <p className="text-xs text-[#5C7962]">Chief Executive Officer</p>
              </div>
            </div>
          </div>
        </GlassyCard>
      </div>
    </div>
  );
}

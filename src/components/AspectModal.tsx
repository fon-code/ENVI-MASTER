import React, { useState, useEffect } from 'react';
import { Leaf } from 'lucide-react';
import { BaseModal } from './BaseModal';

export interface AspectData {
  id?: string;
  factory?: string;
  dept: string;
  area: string;
  activity: string;
  type: string;
  aspect: string;
  impact: string;
  condition: string;
  lo: number;
  ld: number;
  sc: number;
  sensitivity: number;
  sf: number;
  lr: string;
  cr: string;
  score: number;
  level: string;
  control: string;
  significant: string;
  year: number;
}

interface AspectModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: AspectData | null;
  onSave: (data: AspectData) => void;
  departments?: string[];
}

const getLevelColor = (level: string) => {
  switch (level) {
    case 'Very High': return 'bg-[#791424] text-white';
    case 'High': return 'bg-[#9c2f11] text-white';
    case 'Moderate': return 'bg-[#CA763B] text-white';
    case 'Low': return 'bg-[#728C14] text-white';
    case 'Very Low': return 'bg-[#80917D] text-white';
    default: return 'bg-gray-400 text-white';
  }
};

export function AspectModal({ isOpen, onClose, data, onSave, departments = ['Cane Handling', 'Processing', 'Utility', 'Warehouse', 'Maintenance', 'QA/QC'] }: AspectModalProps) {
  const [form, setForm] = useState<AspectData>({
    dept: 'Cane Handling', area: '', activity: '', type: 'Output', aspect: '', impact: '', condition: 'Normal',
    lo: 1, ld: 1, sc: 2, sensitivity: 0, sf: 0, lr: 'No', cr: 'No',
    score: 4, level: 'Very Low', control: '', significant: 'No', year: 2026
  });

  useEffect(() => {
    if (data) {
      setForm({ ...data, sensitivity: data.sensitivity || 0, sf: data.sf || 0 });
    } else {
      setForm({
        dept: 'Cane Handling', area: '', activity: '', type: 'Output', aspect: '', impact: '', condition: 'Normal',
        lo: 1, ld: 1, sc: 2, sensitivity: 0, sf: 0, lr: 'No', cr: 'No',
        score: 4, level: 'Very Low', control: '', significant: 'No', year: 2026
      });
    }
  }, [data, isOpen]);

  useEffect(() => {
    const lo = Number(form.lo) || 1;
    const ld = Number(form.ld) || 1;
    const sc = Number(form.sc) || 2;
    const sen = Number(form.sensitivity) || 0;
    const sf = Number(form.sf) || 0;
    const adjustedSc = sc + sen + sf;
    const lrScore = form.lr === 'Yes' ? 20 : 0;
    const crScore = form.cr === 'Yes' ? 20 : 0;
    const score = ((lo + ld) * adjustedSc) + (lrScore + crScore);
    
    let level = 'Very Low';
    if (score >= 100) level = 'Very High';
    else if (score > 80) level = 'High';
    else if (score > 60) level = 'Moderate';
    else if (score > 30) level = 'Low';

    let significant = 'No';
    if (level === 'High' || level === 'Very High' || form.lr === 'Yes' || form.cr === 'Yes') {
      significant = 'Yes';
    }

    setForm(prev => ({ ...prev, score, level, significant }));
  }, [form.lo, form.ld, form.sc, form.sensitivity, form.sf, form.lr, form.cr]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <BaseModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={<><Leaf size={20}/> Environmental Aspect Details</>}
      maxWidth="max-w-4xl"
      footer={
        <>
          <button onClick={onClose} className="px-4 py-2 text-xs font-bold text-[#80917D] hover:bg-slate-100 rounded-lg transition-colors">Cancel</button>
          <button onClick={() => onSave(form)} className="px-6 py-2 bg-[#728C14] text-white text-xs font-bold rounded-lg shadow-lg hover:bg-[#47622B] transition-all">Save Data</button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Year</label>
            <input type="number" name="year" value={form.year} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Department</label>
            <select name="dept" value={form.dept} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
              {departments.filter(d => d !== 'ALL').map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Area / Location</label>
            <input type="text" name="area" value={form.area} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Activity</label>
            <input type="text" name="activity" value={form.activity} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Type</label>
            <select name="type" value={form.type} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
              <option>Input (Resource)</option><option>Output (Waste/Pollution)</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Aspect</label>
            <input type="text" name="aspect" value={form.aspect} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
          </div>
          <div>
            <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Impact</label>
            <input type="text" name="impact" value={form.impact} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
          </div>
        </div>
        
        <div className="bg-white/60 p-4 rounded-xl border border-white shadow-sm">
          <label className="text-[10px] font-bold text-[#728C14] uppercase mb-2 block border-b border-[#728C14]/20 pb-1">Risk Scoring</label>
          
          <div className="grid grid-cols-2 gap-4 mb-3">
            {/* Likelihood & Detection */}
            <div className="bg-[#CED9A7]/20 p-3 rounded-lg border border-[#CED9A7]/50">
              <div className="text-[10px] font-bold text-[#2e402a] uppercase mb-2 text-center">Likelihood & Detection</div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">LO (1-5)</label>
                  <input type="number" name="lo" min="1" max="5" value={form.lo} onChange={handleChange} className="w-full p-1.5 rounded text-sm text-center font-bold bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">LD (1-5)</label>
                  <input type="number" name="ld" min="1" max="5" value={form.ld} onChange={handleChange} className="w-full p-1.5 rounded text-sm text-center font-bold bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none"/>
                </div>
              </div>
            </div>

            {/* Adjusted Severity */}
            <div className="bg-[#f1cd84]/20 p-3 rounded-lg border border-[#f1cd84]/50 relative">
              <div className="text-[10px] font-bold text-[#854D0E] uppercase mb-2 text-center">Adj.Severity = SC + ES + SF</div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">SC (2-10)</label>
                  <select name="sc" value={form.sc} onChange={handleChange} className="w-full p-1.5 rounded text-[10px] text-center font-bold bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
                    <option value="2">2</option><option value="4">4</option><option value="6">6</option><option value="8">8</option><option value="10">10</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">ES (0-3)</label>
                  <select name="sensitivity" value={form.sensitivity} onChange={handleChange} className="w-full p-1.5 rounded text-[10px] text-center font-bold bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
                    <option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">SF (0-3)</label>
                  <select name="sf" value={form.sf} onChange={handleChange} className="w-full p-1.5 rounded text-[10px] text-center font-bold bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
                    <option value="0">0</option><option value="1">1</option><option value="2">2</option><option value="3">3</option>
                  </select>
                </div>
              </div>
              <div className="absolute -top-2 -right-2 bg-[#CA763B] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                {Number(form.sc) + Number(form.sensitivity) + Number(form.sf)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-3">
            {/* Special Requirements */}
            <div className="bg-[#fff1f2]/50 p-3 rounded-lg border border-[#ffe4e6]">
              <div className="text-[10px] font-bold text-[#e11d48] uppercase mb-2 text-center">Special Req (+20)</div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">Legal (LR)</label>
                  <select name="lr" value={form.lr} onChange={handleChange} className="w-full p-1.5 rounded text-xs text-center bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
                    <option value="No">No</option><option value="Yes">Yes</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-bold text-[#5C7962] uppercase mb-1 block text-center">Customer (CR)</label>
                  <select name="cr" value={form.cr} onChange={handleChange} className="w-full p-1.5 rounded text-xs text-center bg-white/80 border border-[#80917D]/30 focus:border-[#728C14] outline-none">
                    <option value="No">No</option><option value="Yes">Yes</option>
                  </select>
                </div>
              </div>
            </div>
            
            {/* Total Score */}
            <div className="bg-[#15191E] p-3 rounded-lg text-white shadow-lg flex flex-col justify-center items-center relative">
              <div className="text-[8px] text-[#80917D] absolute top-2 left-2 font-mono">Risk Score = (LO+LD) × Adj.Severity + (LR+CR)</div>
              <div className="flex items-end gap-3 mt-3">
                <div className="text-center">
                  <span className="text-3xl font-bold font-mono text-[#E89528] leading-none">{form.score}</span>
                </div>
                <div className="pb-1">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded text-white border border-white/20 uppercase tracking-wider ${getLevelColor(form.level)}`}>{form.level}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <label className="text-[10px] font-bold text-[#5C7962] uppercase mb-1 block">Current Control</label>
          <textarea name="control" rows={2} value={form.control} onChange={handleChange} className="w-full p-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none"></textarea>
        </div>
      </div>
    </BaseModal>
  );
}

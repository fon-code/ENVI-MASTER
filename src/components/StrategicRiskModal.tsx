import React, { useState, useEffect } from 'react';
import { Leaf, X } from 'lucide-react';
import { BaseModal } from './BaseModal';

export interface StrategicRiskData {
  id?: number;
  contextType: string;
  context: string;
  party: string;
  needs: string;
  process: string;
  aspect: string;
  legal: string;
  condition: string;
  riskType: string;
  desc: string;
  impact: string;
  lo: number;
  ld: number;
  sc: number;
  es: number;
  sf: number;
  lr: string;
  cr: string;
  score: number;
  level: string;
  objective: string;
  action: string;
  opportunity: string;
}

interface StrategicRiskModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: StrategicRiskData | null;
  onSave: (data: StrategicRiskData) => void;
}

export function StrategicRiskModal({ isOpen, onClose, data, onSave }: StrategicRiskModalProps) {
  const [form, setForm] = useState<StrategicRiskData>({
    contextType: 'External', context: '', party: '', needs: '', process: '', aspect: '', legal: '', condition: 'N', riskType: 'R', desc: '', impact: 'Pollution level', lo: 1, ld: 1, sc: 1, es: 0, sf: 0, lr: 'No', cr: 'No', score: 0, level: 'Low', objective: '', action: '', opportunity: ''
  });

  const [activeTab, setActiveTab] = useState(1);

  useEffect(() => {
    if (data) {
      setForm(data);
    } else {
      setForm({
        contextType: 'External', context: '', party: '', needs: '', process: '', aspect: '', legal: '', condition: 'N', riskType: 'R', desc: '', impact: 'Pollution level', lo: 1, ld: 1, sc: 1, es: 0, sf: 0, lr: 'No', cr: 'No', score: 0, level: 'Low', objective: '', action: '', opportunity: ''
      });
    }
  }, [data, isOpen]);

  // Auto-calculate score and riskType
  useEffect(() => {
    const lo = Number(form.lo) || 0;
    const ld = Number(form.ld) || 0;
    const sc = Number(form.sc) || 0;
    const es = Number(form.es) || 0;
    const sf = Number(form.sf) || 0;
    const lrScore = form.lr === 'Yes' ? 20 : 0;
    const crScore = form.cr === 'Yes' ? 20 : 0;
    
    const adjSeverity = sc + es + sf;
    const calculatedScore = ((lo + ld) * adjSeverity) + lrScore + crScore;
    
    let calculatedLevel = 'Low';
    if (calculatedScore > 150) calculatedLevel = 'Critical';
    else if (calculatedScore > 120) calculatedLevel = 'Very High';
    else if (calculatedScore > 90) calculatedLevel = 'High';
    else if (calculatedScore > 50) calculatedLevel = 'Medium';

    let calculatedRiskType = 'R';
    if (form.desc && form.opportunity) calculatedRiskType = 'R/O';
    else if (form.opportunity && !form.desc) calculatedRiskType = 'O';
    else calculatedRiskType = 'R';

    setForm(prev => {
      if (prev.score !== calculatedScore || prev.level !== calculatedLevel || prev.riskType !== calculatedRiskType) {
        return { ...prev, score: calculatedScore, level: calculatedLevel, riskType: calculatedRiskType };
      }
      return prev;
    });
  }, [form.lo, form.ld, form.sc, form.es, form.sf, form.lr, form.cr, form.desc, form.opportunity]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <BaseModal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={<><Leaf size={20}/> Strategic Risk Details</>}
      maxWidth="max-w-5xl"
      footer={
        <>
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-bold text-[#5C7962] hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
          <button type="submit" form="strategic-risk-form" className="px-6 py-2 bg-[#728C14] text-white text-sm font-bold rounded-lg shadow hover:bg-[#47622B] transition-colors">Save Changes</button>
        </>
      }
    >
      <div className="flex flex-col md:flex-row gap-6 h-full min-h-[500px]">
        {/* Sidebar Navigation */}
        <div className="md:w-1/4 shrink-0 border-r border-[#80917D]/20 pr-4 space-y-2">
          <button 
            type="button"
            onClick={() => setActiveTab(1)} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-colors flex items-center gap-3 ${activeTab === 1 ? 'bg-[#CED9A7]/40 text-[#2e402a]' : 'text-[#5C7962] hover:bg-gray-50'}`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${activeTab === 1 ? 'bg-[#CED9A7] text-[#2e402a]' : 'bg-gray-200 text-gray-500'}`}>1</span>
            Context & Stakeholder
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab(2)} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-colors flex items-center gap-3 ${activeTab === 2 ? 'bg-[#CED9A7]/40 text-[#2e402a]' : 'text-[#5C7962] hover:bg-gray-50'}`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${activeTab === 2 ? 'bg-[#CED9A7] text-[#2e402a]' : 'bg-gray-200 text-gray-500'}`}>2</span>
            Process & Aspect
          </button>
          <button 
            type="button"
            onClick={() => setActiveTab(3)} 
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold transition-colors flex items-center gap-3 ${activeTab === 3 ? 'bg-[#CED9A7]/40 text-[#2e402a]' : 'text-[#5C7962] hover:bg-gray-50'}`}
          >
            <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${activeTab === 3 ? 'bg-[#CED9A7] text-[#2e402a]' : 'bg-gray-200 text-gray-500'}`}>3</span>
            Risk Assessment
          </button>
        </div>

        {/* Content Area */}
        <div className="md:w-3/4">
          <form id="strategic-risk-form" onSubmit={handleSubmit} className="h-full">
            
            {/* Section 1 */}
            {activeTab === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="font-bold text-[#15191E] text-lg">Context & Stakeholder</h3>
                  <p className="text-xs text-[#5C7962] mt-1">ระบุบริบทองค์กรและความคาดหวังของผู้มีส่วนได้ส่วนเสีย</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-[#80917D]/20 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">Type</label>
                      <select name="contextType" value={form.contextType} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none">
                        <option value="Internal">Internal</option>
                        <option value="External">External</option>
                      </select>
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">4.1 Context Issue</label>
                      <input type="text" name="context" value={form.context} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" placeholder="เช่น นโยบายลดการปล่อยก๊าซเรือนกระจก" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">4.2 Interested Party</label>
                      <input type="text" name="party" value={form.party} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" placeholder="เช่น ลูกค้า, ชุมชนรอบข้าง, กรมโรงงานฯ" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">Needs / Requirement</label>
                      <textarea name="needs" value={form.needs} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" rows={3} placeholder="เช่น ต้องการสินค้าคาร์บอนต่ำ&#10;ลดผลกระทบทางเสียงและฝุ่น" required />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Section 2 */}
            {activeTab === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="font-bold text-[#15191E] text-lg">Process & Aspect</h3>
                  <p className="text-xs text-[#5C7962] mt-1">ระบุกระบวนการ ประเด็นปัญหาสิ่งแวดล้อม และกฎหมายที่เกี่ยวข้อง</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-[#80917D]/20 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">Process / Activity</label>
                      <input type="text" name="process" value={form.process} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" placeholder="เช่น กระบวนการผลิต, การขนส่งสินค้า" required />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">Environmental Aspect</label>
                      <textarea name="aspect" value={form.aspect} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" rows={3} placeholder="เช่น การใช้พลังงานไฟฟ้า&#10;การเกิดของเสียอันตราย" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">Legal / Obligation</label>
                      <textarea name="legal" value={form.legal} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" rows={3} placeholder="เช่น พ.ร.บ. โรงงาน&#10;มาตรฐาน ISO 14001" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#5C7962] mb-1">Condition (N/A/E)</label>
                      <select name="condition" value={form.condition} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none">
                        <option value="N">Normal (N)</option>
                        <option value="A">Abnormal (A)</option>
                        <option value="E">Emergency (E)</option>
                        <option value="N / A">N / A</option>
                        <option value="A / E">A / E</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Section 3 */}
            {activeTab === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
                <div>
                  <h3 className="font-bold text-[#15191E] text-lg">Risk Assessment & Action</h3>
                  <p className="text-xs text-[#5C7962] mt-1">ประเมินความเสี่ยง โอกาส และกำหนดมาตรการควบคุมเชิงกลยุทธ์</p>
                </div>
                <div className="bg-white p-5 rounded-xl shadow-sm border border-[#80917D]/20 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[#791424] mb-1">Risk (R) Description</label>
                        <textarea name="desc" value={form.desc} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#791424] outline-none" rows={3} placeholder="เช่น ต้นทุนการผลิตเพิ่มขึ้นจากภาษีคาร์บอน" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#728C14] mb-1">Opportunity (O) Description</label>
                        <textarea name="opportunity" value={form.opportunity} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" rows={3} placeholder="เช่น โอกาสในการขาย Carbon Credit" />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-[#5C7962] mb-1">Impact Theme</label>
                        <select name="impact" value={form.impact} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" required>
                          <option value="Pollution level">Pollution level</option>
                          <option value="Availability of Natural resources">Availability of Natural resources</option>
                          <option value="Climate change">Climate change</option>
                          <option value="Biological diversity">Biological diversity</option>
                          <option value="Ecosystem health">Ecosystem health</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#5C7962] mb-1">Objective / Target</label>
                        <textarea name="objective" value={form.objective} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" rows={3} placeholder="เช่น ลดการใช้พลังงาน 5% ภายในปีนี้" required />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#5C7962] mb-1">Key Action / Control</label>
                        <textarea name="action" value={form.action} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none" rows={3} placeholder="เช่น ติดตั้ง Solar Roof&#10;เปลี่ยนหลอดไฟเป็น LED" required />
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-[#80917D]/10">
                    <label className="block text-xs font-bold text-[#5C7962] mb-3">Score Details & Evaluation</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="grid grid-cols-5 gap-2">
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">OCC</label>
                            <input type="number" name="lo" value={form.lo} onChange={handleChange} min="1" max="5" className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center" />
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">DET</label>
                            <input type="number" name="ld" value={form.ld} onChange={handleChange} min="1" max="5" className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center" />
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">SC</label>
                            <input type="number" name="sc" value={form.sc} onChange={handleChange} min="2" max="10" className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center" />
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">ES</label>
                            <input type="number" name="es" value={form.es} onChange={handleChange} min="0" max="3" className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center" />
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">SF</label>
                            <input type="number" name="sf" value={form.sf} onChange={handleChange} min="0" max="3" className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center" />
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">Adj.SEV</label>
                            <div className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm bg-gray-50 text-center font-bold text-[#15191E]">
                              {Number(form.sc) + Number(form.es) + Number(form.sf)}
                            </div>
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">Legal (+20)</label>
                            <select name="lr" value={form.lr} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center">
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] text-[#80917D] mb-1 text-center">Cust (+20)</label>
                            <select name="cr" value={form.cr} onChange={handleChange} className="w-full p-2 border border-[#80917D]/30 rounded-lg text-sm focus:border-[#728C14] outline-none text-center">
                              <option value="Yes">Yes</option>
                              <option value="No">No</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col justify-center bg-gray-50 p-4 rounded-xl border border-[#80917D]/20">
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-xs font-bold text-[#5C7962]">Total Score</label>
                          <label className="block text-xs font-bold text-[#5C7962]">Risk Level</label>
                        </div>
                        <div className="flex gap-4">
                          <input type="number" name="score" value={form.score} readOnly className="w-1/2 p-3 border border-[#80917D]/30 rounded-lg text-center focus:border-[#728C14] outline-none bg-white font-bold text-2xl text-[#15191E]" />
                          <select name="level" value={form.level} disabled className="w-1/2 p-3 border border-[#80917D]/30 rounded-lg text-center focus:border-[#728C14] outline-none bg-white font-bold text-[#15191E] appearance-none">
                            <option value="Critical">Critical</option>
                            <option value="Very High">Very High</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </BaseModal>
  );
}

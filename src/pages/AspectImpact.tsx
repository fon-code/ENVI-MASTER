import React, { useState, useEffect } from 'react';
import { Leaf, Table2, Sliders, LayoutDashboard, HelpCircle, FileText, AlertCircle, CheckCircle, Siren, Search, Plus, MapPin, Edit3, ChevronLeft, ChevronRight, Save, Info, Calculator, X, History, Clock, User, Calendar, Target } from 'lucide-react';
import { BaseModal } from '../components/BaseModal';
import { AspectModal, AspectData } from '../components/AspectModal';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, ZAxis } from 'recharts';
import Swal from 'sweetalert2';
import { initGoogleSheet } from '../services/googleSheets';

// --- Mock Data ---
const FACTORIES = [
  { id: 'F1', name: 'Factory A (Bangkok)' },
  { id: 'F2', name: 'Factory B (Rayong)' },
  { id: 'F3', name: 'Factory C (Chiang Mai)' },
];

const DEPARTMENTS_BY_FACTORY: Record<string, string[]> = {
  'F1': ['Cane Handling', 'Processing', 'Utility', 'Warehouse', 'Maintenance', 'QA/QC'],
  'F2': ['Raw Material', 'Production Line 1', 'Production Line 2', 'Maintenance', 'Logistics'],
  'F3': ['Agriculture', 'Processing', 'Engineering', 'Warehouse', 'HR & Admin'],
};

const INITIAL_ASPECTS: AspectData[] = [
  { id: 'EA-CANE-001', factory: 'F1', dept: 'Cane Handling', area: 'Cane Yard', activity: 'Cane Unloading', type: 'Output', aspect: 'Bagasse Dust', impact: 'Air Pollution (PM)', condition: 'Normal', lo: 4, ld: 2, sc: 6, sensitivity: 1, sf: 0, lr: 'Yes', cr: 'No', score: 63, level: 'Moderate', control: 'Water Spraying System', significant: 'No', year: 2026 },
  { id: 'EA-PROC-002', factory: 'F1', dept: 'Processing', area: 'Evaporation', activity: 'Juice Boiling', type: 'Input', aspect: 'Steam Consumption', impact: 'Resource Depletion', condition: 'Normal', lo: 5, ld: 2, sc: 8, sensitivity: 0, sf: 2, lr: 'No', cr: 'No', score: 70, level: 'Moderate', control: 'Steam Trap Maintenance', significant: 'No', year: 2026 },
  { id: 'EA-UTIL-001', factory: 'F1', dept: 'Utility', area: 'Boiler House', activity: 'Combustion', type: 'Output', aspect: 'Stack Emission (NOx/SOx)', impact: 'Air Pollution', condition: 'Normal', lo: 3, ld: 2, sc: 10, sensitivity: 2, sf: 0, lr: 'Yes', cr: 'Yes', score: 100, level: 'Very High', control: 'Electrostatic Precipitator (ESP)', significant: 'Yes', year: 2026 },
  { id: 'EA-WH-005', factory: 'F1', dept: 'Warehouse', area: 'Molasses Tank', activity: 'Storage', type: 'Output', aspect: 'Molasses Leak/Spill', impact: 'Soil/Water Contamination', condition: 'Emergency', lo: 2, ld: 4, sc: 10, sensitivity: 1, sf: 0, lr: 'Yes', cr: 'No', score: 86, level: 'High', control: 'Bund Wall, Emergency Pump', significant: 'Yes', year: 2026 },
  { id: 'EA-WWTP-001', factory: 'F1', dept: 'Utility', area: 'WWTP', activity: 'Effluent Treatment', type: 'Output', aspect: 'Treated Water Discharge', impact: 'Water Pollution', condition: 'Abnormal', lo: 3, ld: 3, sc: 8, sensitivity: 3, sf: 0, lr: 'Yes', cr: 'Yes', score: 106, level: 'Very High', control: 'Online COD Monitoring', significant: 'Yes', year: 2026 },
  { id: 'EA-MAIN-001', factory: 'F1', dept: 'Maintenance', area: 'Workshop', activity: 'Welding', type: 'Output', aspect: 'Welding Fumes', impact: 'Health Hazard', condition: 'Normal', lo: 3, ld: 3, sc: 4, sensitivity: 0, sf: 0, lr: 'Yes', cr: 'No', score: 44, level: 'Low', control: 'Local Exhaust Ventilation', significant: 'No', year: 2025 },
  { id: 'EA-RAW-001', factory: 'F2', dept: 'Raw Material', area: 'Receiving', activity: 'Unloading', type: 'Output', aspect: 'Dust Emission', impact: 'Air Pollution', condition: 'Normal', lo: 3, ld: 2, sc: 4, sensitivity: 1, sf: 0, lr: 'Yes', cr: 'No', score: 45, level: 'Low', control: 'Dust Collector', significant: 'No', year: 2026 },
];

// --- Helpers ---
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

const getConditionColor = (cond: string) => {
  switch (cond) {
    case 'Normal': return 'bg-[#CED9A7] text-[#2e402a]';
    case 'Abnormal': return 'bg-[#f1cd84] text-[#854D0E]';
    case 'Emergency': return 'bg-[#E78774] text-[#791424]';
    default: return 'bg-gray-100 text-gray-600';
  }
};

// --- Components ---
const StatCard = ({ title, value, icon: Icon, colorClass, iconBgClass }: any) => (
  <GlassyCard className="p-5 group hover:-translate-y-1">
    <div className={`absolute -right-6 -bottom-6 opacity-10 transform rotate-12 group-hover:scale-125 transition-transform duration-500 pointer-events-none ${colorClass}`}>
      <Icon size={100} />
    </div>
    <div className="relative z-10 flex justify-between items-start">
      <div>
        <p className="text-[10px] font-bold text-[#5C7962] uppercase tracking-widest font-mono">{title}</p>
        <h3 className={`text-3xl font-bold mt-2 font-mono ${colorClass}`}>{value}</h3>
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm backdrop-blur-md ${iconBgClass}`}>
        <Icon size={20} className={colorClass} />
      </div>
    </div>
  </GlassyCard>
);

import { GlassyCard } from '../components/GlassyCard';

const UserGuideSidebar = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <>
    <div className={`fixed inset-0 bg-[#15191E]/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
    <div className={`fixed top-0 right-0 h-full w-[400px] z-50 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}>
      <div className="h-full bg-white/95 backdrop-blur-xl border-l border-white/50 flex flex-col">
        <div className="px-6 py-4 bg-[#15191E] text-[#E89528] flex justify-between items-center shrink-0 shadow-sm border-b border-[#728C14]">
          <h3 className="font-bold flex items-center gap-2 font-mono"><HelpCircle size={18}/> User Guide: Risk Assessment</h3>
          <button onClick={onClose} className="hover:text-white p-1 rounded transition-colors"><X size={18}/></button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 text-sm text-[#5C7962] space-y-6">
          <div>
            <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><Info size={16}/> การประเมินประเด็นปัญหา (Aspect Assessment)</h4>
            <p className="leading-relaxed">เครื่องมือนี้ใช้สำหรับประเมินความเสี่ยงและโอกาสด้านสิ่งแวดล้อมตามข้อกำหนด ISO 14001:2015 Clause 6.1.2 เพื่อระบุประเด็นที่มีนัยสำคัญ (Significant Aspects) ที่ต้องมีการควบคุมหรือจัดทำโครงการจัดการ</p>
          </div>
          <div>
            <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><Calculator size={16}/> สูตรการคำนวณ (Scoring Formula)</h4>
            <div className="bg-[#CED9A7]/30 p-3 rounded-lg text-center border border-[#CED9A7] mb-2">
              <span className="font-mono font-bold text-[#2e402a] text-lg">Risk Score = (LO + LD) × Adj.Severity + (LR + CR)</span>
              <div className="text-xs mt-1 text-[#5C7962]">Adj.Severity = SC + ES + SF</div>
            </div>
            <ul className="space-y-2 text-xs">
              <li><strong>LO (Likelihood):</strong> โอกาสเกิด (1-5)</li>
              <li><strong>LD (Detection):</strong> ประสิทธิภาพการควบคุม (1-5)</li>
              <li><strong>SC (Severity):</strong> ความรุนแรงของผลกระทบ (2-10)</li>
              <li><strong>ES (Environmental Sensitivity):</strong> ความเปราะบางของพื้นที่รับผลกระทบ (0-3)</li>
              <li><strong>SF (Scarcity Factor):</strong> ความขาดแคลนของทรัพยากรธรรมชาติ (0-3)</li>
              <li><strong>LR (Legal Req):</strong> กฎหมายบังคับ (Yes = +20)</li>
              <li><strong>CR (Customer Req):</strong> ลูกค้า/ชุมชนร้องขอ (Yes = +20)</li>
            </ul>
          </div>
          <div className="bg-[#f1cd84]/20 p-4 rounded-xl border border-[#f1cd84] text-xs text-[#854D0E] shadow-sm">
            <strong className="flex items-center gap-1 mb-1"><Sliders size={14}/> Customization:</strong> 
            ท่านสามารถปรับเกณฑ์คะแนนและคำอธิบายความหมายของแต่ละระดับคะแนนได้ที่เมนู <em>CRITERIA</em> เพื่อให้เหมาะสมกับบริบทของโรงงานน้ำตาลของท่าน
          </div>
        </div>
      </div>
    </div>
  </>
);

export default function AspectImpact({ initialViewMode = 'register' }: { initialViewMode?: string }) {
  const [viewMode, setViewMode] = useState(initialViewMode);
  
  // Update viewMode when initialViewMode prop changes
  useEffect(() => {
    setViewMode(initialViewMode);
  }, [initialViewMode]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<AspectData | null>(null);
  const [data, setData] = useState<AspectData[]>(INITIAL_ASPECTS);
  const [selectedYear, setSelectedYear] = useState(2026);
  
  // Register View State
  const [search, setSearch] = useState('');
  const [selectedFactory, setSelectedFactory] = useState('F1');
  const [filterDept, setFilterDept] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // Update departments when factory changes
  useEffect(() => {
    setFilterDept('ALL');
  }, [selectedFactory]);

  const handleCreate = () => { setSelectedItem(null); setIsModalOpen(true); };
  const handleEdit = (item: AspectData) => { setSelectedItem(item); setIsModalOpen(true); };
  const handleSave = (item: AspectData) => {
    const itemWithFactory = { ...item, factory: item.factory || selectedFactory };
    if (item.id) setData(prev => prev.map(d => d.id === item.id ? itemWithFactory : d));
    else setData(prev => [...prev, { ...itemWithFactory, id: `EA-NEW-${data.length + 1}` }]);
    setIsModalOpen(false);
    Swal.fire({ icon: 'success', title: 'Data Saved', confirmButtonColor: '#728C14' });
  };

  const handleInitSheet = async () => {
    try {
      // Get the API URL from localStorage (assuming it's stored there after login)
      // For this demo, we'll just prompt the user or show a success message
      // In a real app, you'd call initGoogleSheet(localStorage.getItem('apiUrl'))
      Swal.fire({
        title: 'Initialize Google Sheet?',
        text: "This will create the 'Aspect_Impact' sheet and headers in your connected Google Sheet.",
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#728C14',
        cancelButtonColor: '#80917D',
        confirmButtonText: 'Yes, initialize it!'
      }).then((result) => {
        if (result.isConfirmed) {
          // Simulate API call
          setTimeout(() => {
            Swal.fire({
              title: 'Initialized!',
              text: 'Google Sheet has been created and headers are set.',
              icon: 'success',
              confirmButtonColor: '#728C14'
            });
          }, 1000);
        }
      });
    } catch (error: any) {
      Swal.fire({ icon: 'error', title: 'Error', text: error.message });
    }
  };

  const factoryFilteredData = data.filter(d => (!d.factory || d.factory === selectedFactory) && d.year === selectedYear);
  const filtered = factoryFilteredData.filter(d =>
    (filterDept === 'ALL' || d.dept === filterDept) &&
    (d.activity.toLowerCase().includes(search.toLowerCase()) || d.aspect.toLowerCase().includes(search.toLowerCase()) || d.area.toLowerCase().includes(search.toLowerCase()))
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginatedData = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const departments = ['ALL', ...(DEPARTMENTS_BY_FACTORY[selectedFactory] || [])];

  const getCount = (dept: string) => {
    if (dept === 'ALL') return factoryFilteredData.length;
    return factoryFilteredData.filter(d => d.dept === dept).length;
  };

  const stats = {
    total: factoryFilteredData.length,
    sig: factoryFilteredData.filter(d => ['High', 'Very High'].includes(d.level)).length,
    normal: factoryFilteredData.filter(d => d.condition === 'Normal').length,
    emer: factoryFilteredData.filter(d => d.condition === 'Emergency').length
  };

  const pieData = [
    { name: 'Very High', value: factoryFilteredData.filter(d => d.level === 'Very High').length, color: '#791424' },
    { name: 'High', value: factoryFilteredData.filter(d => d.level === 'High').length, color: '#9c2f11' },
    { name: 'Moderate', value: factoryFilteredData.filter(d => d.level === 'Moderate').length, color: '#CA763B' },
    { name: 'Low', value: factoryFilteredData.filter(d => d.level === 'Low').length, color: '#728C14' },
    { name: 'Very Low', value: factoryFilteredData.filter(d => d.level === 'Very Low').length, color: '#80917D' },
  ].filter(d => d.value > 0);

  const scatterData = factoryFilteredData.map(d => ({
    x: d.sc + (d.sensitivity || 0) + (d.sf || 0),
    y: d.lo + d.ld,
    z: d.score,
    name: d.aspect,
    impact: d.impact,
    color: d.impact.includes('Air') ? '#88BAC8' : 
           d.impact.includes('Water') ? '#3B82F6' : 
           d.impact.includes('Soil') ? '#854D0E' : 
           d.impact.includes('Health') ? '#EF4444' : '#EAB308'
  }));

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#728C14] text-white flex items-center justify-center shadow"><Leaf size={20} /></div>
            <div>
              <h1 className="text-xl font-bold text-[#15191E]">{initialViewMode === 'criteria' ? 'Risk Criteria Configuration' : 'Environmental Aspect'}</h1>
              <p className="text-[10px] text-[#5C7962] uppercase tracking-widest">Universal Edition</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={handleInitSheet} className="text-xs font-bold bg-[#15191E] text-[#E89528] px-4 py-2 rounded-lg shadow-sm hover:bg-[#2e402a] transition-colors flex items-center gap-2">
              <Save size={14}/> Sync to Sheet
            </button>
            <div className="flex items-center gap-2 bg-white/60 px-3 py-1 rounded-lg border border-white/60 shadow-sm backdrop-blur-sm">
              <span className="text-xs font-bold text-[#80917D] uppercase">Year:</span>
              <select value={selectedYear} onChange={(e) => setSelectedYear(parseInt(e.target.value))} className="bg-transparent font-bold text-[#728C14] outline-none cursor-pointer">
                <option value="2025">2025</option>
                <option value="2026">2026</option>
              </select>
            </div>
            <button onClick={() => setIsHelpOpen(true)} className="w-8 h-8 rounded-full bg-white/50 hover:bg-white text-[#5C7962] hover:text-[#E89528] flex items-center justify-center transition-all shadow-sm border border-white/40" title="User Guide">
              <HelpCircle size={18} />
            </button>
          </div>
        </div>
        <div className="px-8 flex gap-6 overflow-x-auto no-scrollbar border-b border-[#80917D]/20">
          {initialViewMode === 'criteria' ? (
            <>
              <button onClick={() => setViewMode('criteria')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode === 'criteria' ? 'text-[#E89528] border-[#E89528]' : 'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Sliders size={16} /> CRITERIA CONFIGURATION</button>
              <button onClick={() => setViewMode('appetite')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode === 'appetite' ? 'text-[#E89528] border-[#E89528]' : 'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Target size={16} /> RISK APPETITE / THRESHOLD</button>
            </>
          ) : (
            <>
              <button onClick={() => setViewMode('register')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode === 'register' ? 'text-[#E89528] border-[#E89528]' : 'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Table2 size={16} /> RISK REGISTER</button>
              <button onClick={() => setViewMode('dashboard')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode === 'dashboard' ? 'text-[#E89528] border-[#E89528]' : 'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><LayoutDashboard size={16} /> DASHBOARD</button>
            </>
          )}
        </div>
      </header>
      
      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-0">
        {/* DASHBOARD VIEW */}
        {viewMode === 'dashboard' && (
          <div className="animate-slide-up h-full flex flex-col overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 shrink-0">
              <StatCard title="Total Aspects" value={stats.total} icon={FileText} colorClass="text-[#15191E]" iconBgClass="bg-white/50" />
              <StatCard title="Significant (H/VH)" value={stats.sig} icon={AlertCircle} colorClass="text-[#9c2f11]" iconBgClass="bg-[#E78774]/30" />
              <StatCard title="Normal Cond." value={stats.normal} icon={CheckCircle} colorClass="text-[#2e402a]" iconBgClass="bg-[#CED9A7]/50" />
              <StatCard title="Emergency" value={stats.emer} icon={Siren} colorClass="text-[#CA763B]" iconBgClass="bg-[#f1cd84]/30" />
            </div>

            <GlassyCard className="p-6 flex flex-col shadow-sm overflow-hidden min-h-[400px] mb-6 shrink-0">
              <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono shrink-0"><LayoutDashboard size={16} /> Risk Heatmap (Bubble Chart)</h3>
              <div className="flex-1 relative min-h-0 w-full h-full flex items-center justify-center p-2">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis type="number" dataKey="x" name="Severity (SC)" domain={[0, 16]} tick={{fontSize: 10}} label={{ value: 'Severity (SC) + ES + SF', position: 'insideBottom', offset: -10, fontSize: 10, fontWeight: 'bold' }} />
                    <YAxis type="number" dataKey="y" name="Likelihood (LO+LD)" domain={[0, 10]} tick={{fontSize: 10}} label={{ value: 'Likelihood (LO + LD)', angle: -90, position: 'insideLeft', fontSize: 10, fontWeight: 'bold' }} />
                    <ZAxis type="number" dataKey="z" range={[100, 2000]} name="Score" />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-white/50 text-xs">
                              <p className="font-bold text-[#15191E] mb-1">{data.name}</p>
                              <p className="text-[#5C7962]">Impact: {data.impact}</p>
                              <p className="text-[#5C7962]">Score: <span className="font-bold text-[#E89528]">{data.z}</span></p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    {/* Significant Zone Background */}
                    <rect x="50%" y="0" width="50%" height="50%" fill="#791424" fillOpacity={0.05} />
                    <text x="75%" y="25%" textAnchor="middle" fill="#791424" fillOpacity={0.3} fontSize={14} fontWeight="bold" className="font-mono">SIGNIFICANT ZONE</text>
                    
                    <Scatter data={scatterData} fill="#8884d8">
                      {scatterData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#fff" strokeWidth={2} />
                      ))}
                    </Scatter>
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 mt-2 text-[9px] font-mono text-[#5C7962]">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#EAB308]"></span> Energy</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#EF4444]"></span> Safety</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#3B82F6]"></span> Water</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#854D0E]"></span> Waste</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#88BAC8]"></span> Air</span>
              </div>
            </GlassyCard>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[300px] shrink-0">
              <GlassyCard className="p-6 flex flex-col shadow-sm overflow-hidden min-h-[300px]">
                <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono shrink-0"><PieChart size={16} /> Risk Distribution</h3>
                <div className="flex-1 relative min-h-0 w-full h-full flex items-center justify-center p-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} innerRadius="60%" outerRadius="80%" dataKey="value" paddingAngle={2}>
                        {pieData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                      <Legend layout="vertical" verticalAlign="middle" align="center" iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>

              <GlassyCard className="p-6 flex flex-col shadow-sm overflow-hidden min-h-[300px]">
                <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono shrink-0"><LayoutDashboard size={16} /> Top 5 Significant Aspects</h3>
                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                  {[...factoryFilteredData].sort((a, b) => b.score - a.score).slice(0, 5).map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-3 bg-white/40 rounded-lg border border-white/50">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shadow-sm ${getLevelColor(item.level)}`}>{item.score}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#15191E] truncate">{item.aspect}</p>
                        <p className="text-[10px] text-[#5C7962] truncate">{item.dept} • {item.activity}</p>
                      </div>
                      <div className="text-[10px] px-2 py-1 bg-white/50 rounded border border-white text-[#5C7962]">{item.impact}</div>
                    </div>
                  ))}
                </div>
              </GlassyCard>
            </div>
          </div>
        )}

        {/* REGISTER VIEW */}
        {viewMode === 'register' && (
          <div className="flex flex-col animate-slide-up h-full bg-white/40 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm overflow-hidden">
            <div className="px-8 py-4 border-b border-[#80917D]/30 bg-white/30 backdrop-blur-sm">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><Table2 size={20} /> Aspect Register ({selectedYear})</h2>
                  <div className="flex items-center gap-2 bg-white/60 px-3 py-1.5 rounded-lg border border-white/60 shadow-sm backdrop-blur-sm">
                    <span className="text-xs font-bold text-[#80917D] uppercase">Factory:</span>
                    <select value={selectedFactory} onChange={(e) => setSelectedFactory(e.target.value)} className="bg-transparent font-bold text-[#728C14] outline-none cursor-pointer text-sm">
                      {FACTORIES.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="relative w-64 mr-2">
                    <div className="absolute left-3 top-2.5 text-[#5C7962]"><Search size={14} /></div>
                    <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none font-mono font-bold placeholder:text-[#80917D]" />
                  </div>
                  <button onClick={handleCreate} className="px-4 py-2 bg-[#728C14] text-white rounded-lg text-xs font-bold shadow-lg hover:bg-[#47622B] transition-all flex items-center gap-2 font-mono"><Plus size={16} /> Add New</button>
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto custom-scrollbar pb-2">
                {departments.map(dept => (
                  <button
                    key={dept}
                    onClick={() => setFilterDept(dept)}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold font-mono transition-all whitespace-nowrap flex items-center gap-2 border ${filterDept === dept ? 'bg-[#728C14]/10 text-[#2e402a] border-[#728C14]/30' : 'bg-white/20 text-[#5C7962] border-transparent hover:bg-white/40'}`}
                  >
                    {dept}
                    <span className={`px-1.5 py-0.5 rounded-full text-[9px] min-w-[20px] text-center ${filterDept === dept ? 'bg-[#728C14] text-white' : 'bg-[#CED9A7] text-[#2e402a]'}`}>
                      {getCount(dept)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-auto custom-scrollbar flex-1">
              <table className="w-full text-left border-collapse min-w-[1200px]">
                <thead className="bg-[#CED9A7]/30 sticky top-0 z-10 border-b border-white/40 backdrop-blur-sm text-[#2e402a]">
                  <tr>
                    <th className="p-3 pl-8 text-[10px] uppercase font-bold tracking-wider">Dept / Area</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Activity</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Type</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Aspect / Impact</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Cond.</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Score Details</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Total</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Level</th>
                    <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Control</th>
                    <th className="p-3 pr-8 text-[10px] uppercase font-bold tracking-wider text-center">Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#80917D]/20">
                  {paginatedData.map(item => (
                    <tr key={item.id} className="hover:bg-white/40 transition-colors text-xs cursor-pointer group" onClick={() => handleEdit(item)}>
                      <td className="p-3 pl-8 align-top">
                        <div className="font-bold text-[#15191E]">{item.dept}</div>
                        <div className="text-[10px] text-[#5C7962] flex items-center gap-1"><MapPin size={10} /> {item.area}</div>
                      </td>
                      <td className="p-3 align-top text-[#2e402a] font-medium">{item.activity}</td>
                      <td className="p-3 align-top text-center">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold border ${item.type === 'Input' ? 'bg-[#88BAC8]/30 text-[#336063] border-[#88BAC8]' : 'bg-[#f1cd84]/30 text-[#CA763B] border-[#f1cd84]'}`}>{item.type}</span>
                      </td>
                      <td className="p-3 align-top">
                        <div className="font-medium text-[#15191E]">{item.aspect}</div>
                        <div className="text-[10px] text-[#5C7962]">➔ {item.impact}</div>
                      </td>
                      <td className="p-3 text-center align-top">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${getConditionColor(item.condition)}`}>{item.condition}</span>
                      </td>
                      <td className="p-3 align-top">
                        <div className="flex flex-col gap-1 w-[120px] mx-auto">
                          <div className="grid grid-cols-3 bg-white/80 rounded-sm border border-white/60 text-center divide-x divide-[#80917D]/20 shadow-sm">
                            <div className="py-1">
                              <div className="text-[8px] font-bold text-[#80917D] uppercase">OCC</div>
                              <div className={`text-[11px] font-bold font-mono ${item.lo >= 4 ? 'text-[#e11d48]' : 'text-[#334155]'}`}>{item.lo}</div>
                            </div>
                            <div className="py-1">
                              <div className="text-[8px] font-bold text-[#80917D] uppercase">DET</div>
                              <div className={`text-[11px] font-bold font-mono ${item.ld >= 4 ? 'text-[#e11d48]' : 'text-[#334155]'}`}>{item.ld}</div>
                            </div>
                            <div className="py-1">
                              <div className="text-[8px] font-bold text-[#80917D] uppercase">SEV</div>
                              <div className={`text-[11px] font-bold font-mono ${item.sc >= 8 ? 'text-[#e11d48]' : 'text-[#334155]'}`}>{item.sc}</div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-1 text-[9px] font-bold text-center">
                            <div className={`py-1 rounded-sm border ${item.lr === 'Yes' ? 'bg-[#fff1f2] text-[#e11d48] border-[#ffe4e6]' : 'bg-white/60 text-[#94a3b8] border-white/60'}`}>Legal</div>
                            <div className={`py-1 rounded-sm border ${item.cr === 'Yes' ? 'bg-[#fff1f2] text-[#e11d48] border-[#ffe4e6]' : 'bg-white/60 text-[#94a3b8] border-white/60'}`}>Cust</div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 font-mono font-bold text-center text-lg text-[#15191E] align-top">{item.score}</td>
                      <td className="p-3 text-center align-top"><span className={`px-2 py-1 rounded text-[9px] font-bold shadow-sm uppercase ${getLevelColor(item.level)}`}>{item.level}</span></td>
                      <td className="p-3 text-[#5C7962] text-[10px] align-top max-w-xs">{item.control}</td>
                      <td className="p-3 pr-8 text-center align-top"><button className="text-[#80917D] hover:text-[#728C14]"><Edit3 size={14} /></button></td>
                    </tr>
                  ))}
                  {paginatedData.length === 0 && (
                    <tr><td colSpan={10} className="p-8 text-center text-[#80917D] italic">No aspects found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-8 py-3 border-t border-[#80917D]/30 bg-white/40 backdrop-blur-sm flex justify-between items-center text-xs">
              <div className="text-[#5C7962] font-medium">Page <span className="font-bold text-[#15191E]">{currentPage}</span> / {totalPages || 1}</div>
              <div className="flex gap-2">
                <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 rounded bg-white border border-[#CED9A7] text-[#5C7962] hover:text-[#728C14] disabled:opacity-50"><ChevronLeft size={16} /></button>
                <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="p-1 rounded bg-white border border-[#CED9A7] text-[#5C7962] hover:text-[#728C14] disabled:opacity-50"><ChevronRight size={16} /></button>
              </div>
            </div>
          </div>
        )}
      </main>

      <AspectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} data={selectedItem} onSave={handleSave} departments={departments} />
      <UserGuideSidebar isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />
    </div>
  );
}

import React, { useState } from 'react';
import { 
  Target, 
  LayoutDashboard, 
  FileInput, 
  ListChecks, 
  BarChart2, 
  Zap, 
  Droplets, 
  Trash2, 
  Cloud, 
  Globe, 
  PieChart as PieChartIcon, 
  AlertTriangle, 
  Edit3, 
  X,
  Save
} from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend
} from 'recharts';

// --- Mock Data ---
const SIG_ASPECTS = [
  { id: 'EA-UTIL-001', dept: 'Utility', activity: 'Boiler Operation', aspect: 'PM2.5 Emission', score: 90, level: 'High', objective: 'Reduce PM2.5 < 50 mg/m3', status: 'On Track', progress: 75, kpi_link: 'KPI-ENV-01', impact: 'Air' },
  { id: 'EA-WWTP-005', dept: 'Utility', activity: 'Discharge', aspect: 'High BOD', score: 88, level: 'High', objective: 'BOD < 20 mg/L (100% Compliance)', status: 'Risk', progress: 60, kpi_link: 'KPI-ENV-02', impact: 'Water' },
  { id: 'EA-WH-002', dept: 'Warehouse', activity: 'Storage', aspect: 'Chemical Leak', score: 80, level: 'High', objective: 'Zero Spills > 5 Liters', status: 'On Track', progress: 90, kpi_link: null, impact: 'Soil' },
  { id: 'EA-PROC-012', dept: 'Processing', activity: 'Grinding', aspect: 'Noise', score: 85, level: 'High', objective: 'Noise Boundary < 70 dBA', status: 'On Track', progress: 85, kpi_link: 'KPI-ENV-03', impact: 'Health' }
];

const KPI_DATA = [
  { id: 'KPI-ENV-01', name: 'Stack Emission (PM)', target: 50, unit: 'mg/m3', actual: 42, trend: [48, 45, 42, 40, 42, 38], status: 'Pass', color: '#728C14' },
  { id: 'KPI-ENV-02', name: 'Effluent BOD', target: 20, unit: 'mg/L', actual: 18, trend: [15, 16, 18, 19, 18, 17], status: 'Warning', color: '#E89528' },
  { id: 'KPI-ENV-03', name: 'Water Consumption', target: 0.8, unit: 'm3/ton', actual: 0.75, trend: [0.85, 0.82, 0.79, 0.78, 0.75, 0.74], status: 'Pass', color: '#5A979E' },
  { id: 'KPI-ENV-04', name: 'Waste to Landfill', target: 0, unit: '%', actual: 2, trend: [5, 4, 3, 3, 2, 2], status: 'Fail', color: '#9c2f11' }
];

const RESOURCE_DATA = [
  { name: 'JAN', actual: 480, target: 550 },
  { name: 'FEB', actual: 420, target: 550 },
  { name: 'MAR', actual: 510, target: 550 },
  { name: 'APR', actual: 490, target: 550 },
  { name: 'MAY', actual: 530, target: 550 },
  { name: 'JUN', actual: 600, target: 550 },
  { name: 'JUL', actual: 480, target: 550 },
  { name: 'AUG', actual: 410, target: 550 },
  { name: 'SEP', actual: 520, target: 550 },
  { name: 'OCT', actual: 580, target: 550 },
  { name: 'NOV', actual: 450, target: 550 },
  { name: 'DEC', actual: 620, target: 550 },
];

const CARBON_DATA = [
  { name: 'Scope 1 (Direct)', value: 20, fill: '#E89528' },
  { name: 'Scope 2 (Energy)', value: 75, fill: '#728C14' }
];

const RISK_DATA = [
  { name: 'High', value: 4, fill: '#9c2f11' },
  { name: 'Moderate', value: 1, fill: '#CA763B' },
  { name: 'Low', value: 0, fill: '#728C14' }
].filter(d => d.value > 0);

// --- Helpers ---
const getStatusColor = (status: string) => {
  switch(status) {
    case 'On Track': case 'Pass': return 'text-[#728C14] bg-[#728C14]/10 border-[#728C14]/30';
    case 'Risk': case 'Warning': return 'text-[#E89528] bg-[#E89528]/10 border-[#E89528]/30';
    case 'Fail': return 'text-[#9c2f11] bg-[#9c2f11]/10 border-[#9c2f11]/30';
    default: return 'text-[#80917D] bg-[#80917D]/10 border-[#80917D]/30';
  }
};

const getProgressBarColor = (progress: number) => {
  if(progress >= 100) return 'bg-[#728C14]';
  if(progress >= 70) return 'bg-[#5A979E]';
  if(progress >= 40) return 'bg-[#E89528]';
  return 'bg-[#9c2f11]';
};

const getLevelColor = (level: string) => {
  switch(level) {
    case 'High': return 'bg-[#9c2f11] text-white';
    case 'Moderate': return 'bg-[#CA763B] text-white';
    default: return 'bg-[#728C14] text-white';
  }
};

const KPICard = ({ icon: Icon, title, value, unit, target, change, changeVal, isPositive }: any) => (
  <GlassyCard className="p-5 flex flex-col justify-between h-full bg-white/80">
    <div className="flex justify-between items-start mb-4">
      <div className="w-10 h-10 rounded-full bg-white border border-[#CBD5E1] flex items-center justify-center text-[#5C7962] shadow-sm">
        <Icon size={20}/>
      </div>
      <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${isPositive ? 'bg-[#728C14]/10 text-[#728C14]' : 'bg-[#9c2f11]/10 text-[#9c2f11]'}`}>
        {isPositive ? 'On Target' : 'Off Target'}
      </span>
    </div>
    <div>
      <h4 className="text-[10px] font-bold text-[#80917D] uppercase tracking-widest">{title}</h4>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-3xl font-bold text-[#15191E] font-mono">{value}</span>
        <span className="text-xs text-[#80917D]">{unit}</span>
      </div>
    </div>
    <div className="mt-3 pt-3 border-t border-[#CBD5E1]/50">
      <div className="flex justify-between text-[10px] mb-1">
        <span className="text-[#80917D]">Target: {target}</span>
        <span className={`font-bold ${change === 'pos' ? 'text-[#728C14]' : 'text-[#E89528]'}`}>{changeVal} vs Last Month</span>
      </div>
      <div className="w-full bg-[#CBD5E1]/30 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full ${change === 'pos' ? 'bg-[#728C14]' : 'bg-[#E89528]'}`} style={{width: '70%'}}></div>
      </div>
    </div>
  </GlassyCard>
);

const KPICardWithChart = ({ kpi }: { kpi: any }) => {
  const chartData = kpi.trend.map((val: number, i: number) => ({
    name: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i],
    value: val
  }));

  return (
    <GlassyCard className="p-5 flex flex-col shadow-sm min-h-[320px] hover:shadow-lg transition-shadow relative overflow-hidden bg-white/80">
      <div className="flex justify-between items-start mb-2 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white shadow-sm" style={{backgroundColor: kpi.color}}>
            <BarChart2 size={16}/>
          </div>
          <h4 className="text-xs font-bold text-[#15191E] font-mono uppercase">{kpi.name}</h4>
        </div>
        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase border ${getStatusColor(kpi.status)}`}>{kpi.status}</span>
      </div>
      
      <div className="mt-4 mb-4 relative z-10">
        <div className="flex items-end gap-2">
          <span className="text-4xl font-bold text-[#15191E] font-mono">{kpi.actual}</span>
          <span className="text-xs text-[#5C7962] font-bold mb-1">{kpi.unit}</span>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] text-[#80917D]">Target: {kpi.target}</span>
          <div className="h-px bg-[#CBD5E1] flex-1"></div>
        </div>
      </div>

      <div className="flex-1 w-full h-[150px] relative z-0 mt-auto rounded-xl overflow-hidden border border-[#CBD5E1]/30 bg-white/50 p-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 145, 125, 0.1)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#80917D', fontSize: 10 }} />
            <YAxis hide domain={['dataMin - 5', 'dataMax + 5']} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(21, 25, 30, 0.9)', borderColor: '#80917D', color: '#fff', borderRadius: '8px' }}
              itemStyle={{ color: '#E89528' }}
            />
            <Line type="monotone" dataKey="value" stroke={kpi.color} strokeWidth={2} dot={{ r: 3, fill: '#fff', stroke: kpi.color }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </GlassyCard>
  );
};

export default function SigAspectKPI() {
  const [viewMode, setViewMode] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  
  const handleEdit = (item: any) => { setSelectedItem(item); setIsModalOpen(true); };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#728C14] text-white shadow-lg border border-white/20">
              <Target size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#15191E] tracking-tight font-brand">SIG. ASPECT & KPI</h1>
              <p className="text-[#5C7962] text-xs font-medium uppercase tracking-widest mt-0.5 font-mono">Sugar Mill Edition</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/60 px-3 py-1 rounded-lg border border-white/60 shadow-sm backdrop-blur-sm">
              <span className="text-xs font-bold text-[#80917D] uppercase">Year:</span>
              <select className="bg-transparent font-bold text-[#728C14] outline-none cursor-pointer">
                <option>2026</option><option>2025</option>
              </select>
            </div>
          </div>
        </div>
        <div className="px-8 flex gap-6 overflow-x-auto no-scrollbar border-b border-[#80917D]/20">
          <button onClick={() => setViewMode('dashboard')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='dashboard'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><LayoutDashboard size={16}/> DASHBOARD</button>
          <button onClick={() => setViewMode('input')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='input'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><FileInput size={16}/> DATA INPUT</button>
          <button onClick={() => setViewMode('list')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='list'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><ListChecks size={16}/> SIGNIFICANT LIST</button>
          <button onClick={() => setViewMode('kpi')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='kpi'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><BarChart2 size={16}/> KPI TRACKING</button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-4">
        {viewMode === 'dashboard' && (
          <div className="flex flex-col h-full gap-6 animate-slide-up overflow-y-auto custom-scrollbar pr-2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 shrink-0">
              <KPICard icon={Zap} title="Energy Intensity" value="480" unit="kWh/Ton" target="450" change="neg" changeVal="+6.6%" isPositive={false} />
              <KPICard icon={Droplets} title="Water Recycling" value="35" unit="%" target="30" change="pos" changeVal="+5.0%" isPositive={true} />
              <KPICard icon={Trash2} title="Landfill Waste" value="0" unit="Ton" target="0" change="pos" changeVal="0%" isPositive={true} />
              <KPICard icon={Cloud} title="Carbon Footprint" value="1150" unit="tCO2e" target="1200" change="pos" changeVal="-4.2%" isPositive={true} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-1 min-h-[400px]">
              <GlassyCard className="lg:col-span-3 p-6 flex flex-col bg-white/80">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-[#15191E] text-lg font-mono flex items-center gap-2">
                    <BarChart2 size={20} className="text-[#5A979E]"/> 
                    Resource Consumption Trend
                  </h3>
                  <div className="flex gap-4 text-xs font-bold">
                    <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-[#5A979E]"></span> Actual</div>
                    <div className="flex items-center gap-1"><span className="w-3 h-1 border-t-2 border-dashed border-[#E89528]"></span> Target Limit</div>
                  </div>
                </div>
                <div className="flex-1 relative w-full h-full min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={RESOURCE_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 145, 125, 0.1)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#80917D', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#80917D', fontSize: 12 }} />
                      <Tooltip cursor={{ fill: 'rgba(128, 145, 125, 0.1)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Bar dataKey="actual" name="Actual Usage" fill="#5A979E" radius={[4, 4, 0, 0]} barSize={30} />
                      <Line type="step" dataKey="target" name="Target Limit" stroke="#E89528" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>

              <GlassyCard className="lg:col-span-2 p-6 flex flex-col bg-white/80 relative overflow-hidden">
                <div className="absolute top-[-20px] right-[-20px] opacity-[0.03] pointer-events-none">
                  <Globe size={200} />
                </div>
                <h3 className="font-bold text-[#15191E] text-lg font-mono flex items-center gap-2 mb-2 relative z-10">
                  <Globe size={20} className="text-[#728C14]"/> 
                  Carbon Footprint
                </h3>
                <p className="text-xs text-[#80917D] mb-4 relative z-10">Year-to-Date Emission (tCO2e)</p>
                
                <div className="flex-1 relative w-full min-h-0 flex items-center justify-center p-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={CARBON_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius="60%"
                        outerRadius="80%"
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {CARBON_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-4xl font-bold text-[#15191E] font-mono tracking-tighter">1,150</span>
                    <span className="text-[10px] text-[#80917D] uppercase font-bold bg-white/80 px-2 rounded-full mt-1">Ton CO2 Eq</span>
                  </div>
                </div>

                <div className="mt-4 space-y-4 relative z-10">
                  <div>
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="font-bold text-[#15191E] flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#E89528]"></span> Scope 1 (Direct)</span>
                      <span className="font-mono text-[#15191E] font-bold">20%</span>
                    </div>
                    <div className="w-full bg-[#F0F4F8] h-2 rounded-full overflow-hidden shadow-inner"><div className="bg-[#E89528] h-full" style={{width: '20%'}}></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="font-bold text-[#15191E] flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#728C14]"></span> Scope 2 (Energy)</span>
                      <span className="font-mono text-[#15191E] font-bold">75%</span>
                    </div>
                    <div className="w-full bg-[#F0F4F8] h-2 rounded-full overflow-hidden shadow-inner"><div className="bg-[#728C14] h-full" style={{width: '75%'}}></div></div>
                  </div>
                </div>
              </GlassyCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[300px]">
              <GlassyCard className="p-6 flex flex-col shadow-sm">
                <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono"><PieChartIcon size={16}/> Risk Distribution (Original)</h3>
                <div className="flex-1 relative min-h-0 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={RISK_DATA}
                        cx="50%"
                        cy="50%"
                        innerRadius="60%"
                        outerRadius="80%"
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {RISK_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>
              <GlassyCard className="p-6 flex flex-col shadow-sm">
                <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono"><BarChart2 size={16}/> Top 5 Significant Aspects (Original)</h3>
                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                  {SIG_ASPECTS.sort((a,b) => b.score - a.score).slice(0, 5).map((item, idx) => (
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

        {viewMode === 'input' && (
          <GlassyCard className="flex flex-col animate-slide-up h-full p-0 overflow-hidden">
            <div className="p-4 border-b border-[#80917D]/30 flex justify-between items-center shrink-0 bg-white/30 backdrop-blur-sm">
              <h3 className="text-sm font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><FileInput size={16}/> Raw Data Entry (2026)</h3>
              <button className="px-4 py-1.5 bg-[#728C14] text-white rounded-lg text-xs font-bold shadow-lg hover:bg-[#47622B] transition-all flex items-center gap-2 font-mono"><Save size={14}/> Save All</button>
            </div>
            <div className="overflow-auto custom-scrollbar flex-1 bg-white/20 p-4">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-[#CED9A7]/30 sticky top-0 z-10 border-b border-white/40 backdrop-blur-sm text-[#2e402a]">
                  <tr>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-center">Month</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-center">Electricity (kWh)</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-center">Water (m3)</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-center">Steam (Ton)</th>
                    <th className="p-4 text-[10px] font-bold uppercase tracking-wider text-center">Waste (Ton)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#80917D]/20">
                  {months.map((m, i) => (
                    <tr key={i} className="hover:bg-white/40 transition-colors">
                      <td className="p-3 text-center font-bold text-[#15191E]">{m}</td>
                      <td className="p-2"><input type="number" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-center text-sm font-mono" placeholder="-" /></td>
                      <td className="p-2"><input type="number" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-center text-sm font-mono" placeholder="-" /></td>
                      <td className="p-2"><input type="number" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-center text-sm font-mono" placeholder="-" /></td>
                      <td className="p-2"><input type="number" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-center text-sm font-mono" placeholder="-" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassyCard>
        )}

        {viewMode === 'list' && (
          <GlassyCard className="flex flex-col animate-slide-up h-full p-0 overflow-hidden">
            <div className="p-4 border-b border-[#80917D]/30 flex justify-between items-center shrink-0 bg-white/30 backdrop-blur-sm">
              <h3 className="text-sm font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><AlertTriangle size={16}/> Significant Aspect Register</h3>
              <div className="flex gap-2">
                <span className="text-xs font-bold text-[#728C14] bg-[#728C14]/10 px-2 py-1 rounded border border-[#728C14]/20">Target: 100% Mitigation</span>
              </div>
            </div>
            <div className="overflow-auto custom-scrollbar flex-1 bg-white/20 p-4">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="bg-[#CED9A7]/30 sticky top-0 z-10 border-b border-white/40 backdrop-blur-sm text-[#2e402a]">
                  <tr>{['ID', 'Department', 'Activity', 'Aspect', 'Score', 'Objective / Target', 'Progress', 'Link KPI', 'Action'].map(h => (<th key={h} className="p-4 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">{h}</th>))}</tr>
                </thead>
                <tbody className="divide-y divide-[#80917D]/20">
                  {SIG_ASPECTS.map(item => (
                    <tr key={item.id} className="hover:bg-white/40 transition-colors text-xs cursor-pointer">
                      <td className="p-4 font-mono font-bold text-[#15191E] whitespace-nowrap">{item.id}</td>
                      <td className="p-4 font-bold text-[#5C7962]">{item.dept}</td>
                      <td className="p-4 text-[#2e402a]">{item.activity}</td>
                      <td className="p-4 font-bold text-[#9c2f11]">{item.aspect}</td>
                      <td className="p-4"><span className="px-2 py-0.5 bg-[#9c2f11]/10 text-[#9c2f11] rounded font-mono font-bold border border-[#9c2f11]/20">{item.score}</span></td>
                      <td className="p-4 text-[#15191E] max-w-xs">{item.objective}</td>
                      <td className="p-4 w-32 align-middle">
                        <div className="w-full bg-[#15191E]/10 rounded-full h-1.5 mb-1">
                          <div className={`h-1.5 rounded-full ${getProgressBarColor(item.progress)}`} style={{width: `${item.progress}%`}}></div>
                        </div>
                        <div className="flex justify-between text-[9px] text-[#80917D] font-mono"><span>{item.progress}%</span><span>{item.status}</span></div>
                      </td>
                      <td className="p-4 font-mono text-[#5A979E]">{item.kpi_link || '-'}</td>
                      <td className="p-4 whitespace-nowrap text-center">
                        <button onClick={() => handleEdit(item)} className="text-[#80917D] hover:text-[#728C14] transition-colors"><Edit3 size={14}/></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassyCard>
        )}

        {viewMode === 'kpi' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full pb-4 animate-slide-up overflow-y-auto custom-scrollbar">
            {KPI_DATA.map((kpi, idx) => (
              <KPICardWithChart key={idx} kpi={kpi} />
            ))}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#15191E]/70 backdrop-blur-sm z-50 flex justify-center items-center" onClick={() => setIsModalOpen(false)}>
          <GlassyCard className="w-[600px] flex flex-col !rounded-2xl border-0 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 bg-[#15191E] text-[#E89528] flex justify-between items-center shrink-0 border-b border-[#728C14]">
              <h3 className="text-lg font-bold font-mono">Update Progress</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20}/></button>
            </div>
            <div className="p-6 bg-slate-50/90 space-y-4">
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Objective / Target</label><input type="text" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-sm" defaultValue={selectedItem?.objective}/></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">% Progress</label><input type="number" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-sm" defaultValue={selectedItem?.progress}/></div>
                <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Status</label><select className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-sm" defaultValue={selectedItem?.status}><option>On Track</option><option>Risk</option><option>Completed</option></select></div>
              </div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Note</label><textarea className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded text-sm" rows={3}></textarea></div>
            </div>
            <div className="px-6 py-4 bg-white/80 border-t border-white flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-[#80917D] hover:bg-slate-100 rounded-lg transition-colors font-mono">Cancel</button>
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-2 bg-[#728C14] text-white text-xs font-bold rounded-lg shadow-lg hover:bg-[#47622B] transition-colors font-mono">Save Update</button>
            </div>
          </GlassyCard>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Search, 
  Calendar, 
  CheckSquare, 
  BarChart2, 
  Siren, 
  MapPin, 
  FileWarning, 
  AlertOctagon, 
  Eye, 
  CalendarCheck, 
  Plus, 
  Edit3, 
  X, 
  BookOpen, 
  Info, 
  GitBranch, 
  Lightbulb,
  LayoutDashboard
} from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import Swal from 'sweetalert2';

// --- Mock Data ---
const INCIDENTS = [
  { id: 'INC-26-001', date: '2026-01-10', type: 'Spill/Leak', location: 'Chemical Storage', severity: 'Level 1', detail: 'Hydraulic oil leak from forklift (approx 2L).', status: 'Closed', action: 'Cleaned with spill kit.' },
  { id: 'INC-26-002', date: '2026-02-02', type: 'Fire', location: 'Cane Yard', severity: 'Level 2', detail: 'Small fire at dry cane pile due to spark.', status: 'Investigation', action: 'Extinguished. Root cause analysis ongoing.' },
];

const DRILLS = [
  { id: 'DR-26-01', planDate: '2026-03-15', type: 'Chemical Spill', location: 'WTP Area', status: 'Planned', participants: 'Utility Team' },
  { id: 'DR-26-02', planDate: '2026-06-20', type: 'Fire Evacuation', location: 'Factory Wide', status: 'Planned', participants: 'All Employees' },
  { id: 'DR-25-04', planDate: '2025-11-10', type: 'Boiler Explosion', location: 'Boiler House', status: 'Completed', participants: 'Engineering', result: 'Pass (Time: 12min)' }
];

const CHART_DATA = [
  { name: 'Jan', incidents: 1, nearMiss: 3 },
  { name: 'Feb', incidents: 2, nearMiss: 1 },
  { name: 'Mar', incidents: 0, nearMiss: 0 },
  { name: 'Apr', incidents: 0, nearMiss: 0 },
  { name: 'May', incidents: 0, nearMiss: 0 },
  { name: 'Jun', incidents: 0, nearMiss: 0 },
];

// --- Helpers ---
const getSeverityColor = (level: string) => {
  switch(level) {
    case 'Level 1': return 'bg-[#728C14]/20 text-[#728C14] border-[#728C14]/30'; // Olive (Minor)
    case 'Level 2': return 'bg-[#E89528]/20 text-[#E89528] border-[#E89528]/30'; // Gold (Moderate)
    case 'Level 3': return 'bg-[#9c2f11]/20 text-[#9c2f11] border-[#9c2f11]/30'; // Rust (Critical)
    default: return 'bg-gray-100 text-gray-600';
  }
};

const getDrillStatusColor = (status: string) => {
  switch(status) {
    case 'Completed': return 'text-[#728C14]';
    case 'Planned': return 'text-[#5A979E]';
    case 'Overdue': return 'text-[#9c2f11]';
    default: return 'text-[#80917D]';
  }
};

const StatCard = ({ title, value, sub, icon: Icon, colorClass, iconBgClass }: any) => (
  <GlassyCard className="p-5 group">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[10px] font-bold text-[#5C7962] uppercase tracking-widest font-mono">{title}</p>
        <h3 className={`text-3xl font-bold mt-2 font-mono ${colorClass}`}>{value}</h3>
        <p className="text-[10px] text-[#80917D] mt-1">{sub}</p>
      </div>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-sm backdrop-blur-md ${iconBgClass}`}>
        <Icon size={20} className={colorClass.replace('text-', 'text-')} />
      </div>
    </div>
  </GlassyCard>
);

export default function EnvironmentalIncident() {
  const [viewMode, setViewMode] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDrillModalOpen, setIsDrillModalOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [incidents, setIncidents] = useState(INCIDENTS);
  const [drills, setDrills] = useState(DRILLS);
  const [selectedDrill, setSelectedDrill] = useState<any>(null);

  const handleReportSave = () => {
    Swal.fire({icon: 'success', title: 'Incident Reported', text: 'Alert sent to ERT Team.', confirmButtonColor: '#9c2f11'});
    setIsModalOpen(false);
  };

  const handleDrillCreate = () => { setSelectedDrill(null); setIsDrillModalOpen(true); };
  const handleDrillEdit = (item: any) => { setSelectedDrill(item); setIsDrillModalOpen(true); };
  const handleDrillSave = (item: any) => {
    if(item.id) setDrills(prev => prev.map(d => d.id === item.id ? item : d));
    else setDrills(prev => [...prev, { ...item, id: `DR-NEW-${drills.length+1}` }]);
    setIsDrillModalOpen(false);
    Swal.fire({icon: 'success', title: 'Drill Plan Saved', confirmButtonColor: '#5A979E'});
  };

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#9c2f11] text-white shadow-lg border border-white/20 animate-pulse-slow">
              <Siren size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#15191E] tracking-tight font-brand">INCIDENT MANAGEMENT</h1>
              <p className="text-[#5C7962] text-xs font-medium uppercase tracking-widest mt-0.5 font-mono">Emergency Response (ISO 14001: 8.2)</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsGuideOpen(true)} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/60 border border-white/50 hover:bg-white hover:shadow-md transition-all text-[#5C7962] hover:text-[#9c2f11]" title="Procedure">
              <BookOpen size={20} />
            </button>
          </div>
        </div>
        <div className="px-8 flex gap-6 overflow-x-auto no-scrollbar border-b border-[#80917D]/20">
          <button onClick={() => setViewMode('dashboard')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='dashboard'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><LayoutDashboard size={16}/> DASHBOARD</button>
          <button onClick={() => setViewMode('list')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='list'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><AlertTriangle size={16}/> INCIDENTS</button>
          <button onClick={() => setViewMode('drills')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='drills'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Calendar size={16}/> DRILLS & PLANS</button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-4">
        {viewMode === 'dashboard' && (
          <div className="flex flex-col h-full gap-6 animate-slide-up overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-4 gap-4 shrink-0">
              <StatCard title="Total Incidents (YTD)" value={incidents.length} sub="Cases Reported" icon={AlertTriangle} colorClass="text-[#9c2f11]" iconBgClass="bg-[#E78774]/30" />
              <StatCard title="Open Cases" value={incidents.filter(i => i.status !== 'Closed').length} sub="Under Investigation" icon={Search} colorClass="text-[#E89528]" iconBgClass="bg-[#f1cd84]/30" />
              <StatCard title="Drills Planned" value={drills.filter(d => d.status === 'Planned').length} sub="Upcoming in 2026" icon={Calendar} colorClass="text-[#5A979E]" iconBgClass="bg-[#88BAC8]/30" />
              <StatCard title="Drills Completed" value={drills.filter(d => d.status === 'Completed').length} sub="Performance: 100%" icon={CheckSquare} colorClass="text-[#728C14]" iconBgClass="bg-[#CED9A7]/50" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[400px]">
              <GlassyCard className="p-6 flex flex-col">
                <h3 className="font-bold text-[#15191E] flex items-center gap-2 mb-4 font-mono"><BarChart2 size={18}/> Incident Trend</h3>
                <div className="flex-1 relative min-h-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CHART_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 145, 125, 0.2)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                      <Tooltip cursor={{ fill: 'rgba(128, 145, 125, 0.1)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }} />
                      <Bar dataKey="incidents" name="Incidents" fill="#9c2f11" radius={[4, 4, 0, 0]} barSize={30} />
                      <Bar dataKey="nearMiss" name="Near Miss" fill="#E89528" radius={[4, 4, 0, 0]} barSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>
              <GlassyCard className="p-6 flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-[#15191E] flex items-center gap-2 font-mono"><Siren size={18}/> Emergency Drill Plan</h3>
                  <button className="text-xs text-[#728C14] hover:underline font-bold">View All</button>
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                  {drills.map((d, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white/40 rounded-lg border border-white/50">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-col flex-col items-center justify-center font-bold text-xs bg-white/60 text-[#15191E] border border-[#CED9A7]`}>
                          <span>{d.planDate.split('-')[2]}</span>
                          <span className="text-[9px] uppercase text-[#80917D]">{new Date(d.planDate).toLocaleString('default', { month: 'short' })}</span>
                        </div>
                        <div>
                          <div className="font-bold text-[#15191E] text-sm">{d.type}</div>
                          <div className="text-[10px] text-[#5C7962] flex items-center gap-1"><MapPin size={10}/> {d.location}</div>
                        </div>
                      </div>
                      <div className={`text-xs font-bold ${getDrillStatusColor(d.status)}`}>{d.status}</div>
                    </div>
                  ))}
                </div>
              </GlassyCard>
            </div>
          </div>
        )}

        {viewMode === 'list' && (
          <GlassyCard className="flex flex-col h-full animate-slide-up p-0 overflow-hidden">
            <div className="p-4 border-b border-[#80917D]/30 bg-white/30 backdrop-blur-sm flex justify-between items-center">
              <h3 className="font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><FileWarning size={16}/> Incident Register</h3>
              <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-[#9c2f11] text-white rounded-lg text-xs font-bold shadow-lg hover:bg-[#791424] transition-all flex items-center gap-2 font-mono animate-pulse-slow"><AlertOctagon size={16}/> Report Incident</button>
            </div>
            <div className="flex-1 overflow-auto custom-scrollbar bg-white/20 p-4">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="bg-[#CED9A7]/30 border-b border-white/40 sticky top-0 z-10 backdrop-blur-sm text-[#2e402a]">
                  <tr>
                    {['ID', 'Date', 'Type', 'Location', 'Severity', 'Details', 'Status', 'Action'].map(h => <th key={h} className="p-3 text-[10px] uppercase font-bold tracking-wider">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#80917D]/20">
                  {incidents.map(item => (
                    <tr key={item.id} className="hover:bg-white/40 text-xs">
                      <td className="p-3 font-mono font-bold text-[#15191E]">{item.id}</td>
                      <td className="p-3 font-mono text-[#80917D]">{item.date}</td>
                      <td className="p-3 font-bold text-[#15191E]">{item.type}</td>
                      <td className="p-3 text-[#5C7962]">{item.location}</td>
                      <td className="p-3"><span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getSeverityColor(item.severity)}`}>{item.severity}</span></td>
                      <td className="p-3 text-[#5C7962] max-w-xs truncate">{item.detail}</td>
                      <td className="p-3 font-bold text-[#15191E]">{item.status}</td>
                      <td className="p-3 text-center"><button className="text-[#80917D] hover:text-[#728C14]"><Eye size={14}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassyCard>
        )}

        {viewMode === 'drills' && (
          <GlassyCard className="flex flex-col h-full animate-slide-up p-0 overflow-hidden">
            <div className="p-4 border-b border-[#80917D]/30 bg-white/30 backdrop-blur-sm flex justify-between items-center">
              <h3 className="font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><CalendarCheck size={16}/> Emergency Drill Schedule</h3>
              <div className="flex gap-2 items-center">
                <span className="text-[10px] font-bold text-[#728C14] bg-[#728C14]/10 px-2 py-1 rounded border border-[#728C14]/20 mr-2">Target: 100% Plan Achievement</span>
                <button onClick={handleDrillCreate} className="px-4 py-2 bg-[#5A979E] text-white rounded-lg text-xs font-bold shadow-lg hover:bg-[#336063] transition-all flex items-center gap-2 font-mono"><Plus size={16}/> Plan Drill</button>
              </div>
            </div>
            <div className="flex-1 overflow-auto custom-scrollbar bg-white/20 p-4">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="bg-[#CED9A7]/30 border-b border-white/40 sticky top-0 z-10 backdrop-blur-sm text-[#2e402a]">
                  <tr>
                    {['ID', 'Planned Date', 'Drill Scenario', 'Location', 'Target Group', 'Status', 'Result', 'Action'].map(h => <th key={h} className="p-3 text-[10px] uppercase font-bold tracking-wider">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#80917D]/20">
                  {drills.map(item => (
                    <tr key={item.id} className="hover:bg-white/40 text-xs">
                      <td className="p-3 font-mono font-bold text-[#15191E]">{item.id}</td>
                      <td className="p-3 font-mono text-[#80917D]">{item.planDate}</td>
                      <td className="p-3 font-bold text-[#15191E]">{item.type}</td>
                      <td className="p-3 text-[#5C7962]">{item.location}</td>
                      <td className="p-3 text-[#2e402a]">{item.participants}</td>
                      <td className="p-3"><span className={`font-bold ${getDrillStatusColor(item.status)}`}>{item.status}</span></td>
                      <td className="p-3 text-[#5C7962]">{item.result || '-'}</td>
                      <td className="p-3 text-center"><button onClick={() => handleDrillEdit(item)} className="text-[#80917D] hover:text-[#728C14]"><Edit3 size={14}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassyCard>
        )}
      </main>

      {/* Modals */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#15191E]/70 backdrop-blur-sm z-50 flex justify-center items-center" onClick={() => setIsModalOpen(false)}>
          <GlassyCard className="w-[600px] flex flex-col !rounded-2xl border-0 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 bg-[#9c2f11] text-white flex justify-between items-center shrink-0">
              <h3 className="text-lg font-bold font-mono flex items-center gap-2"><AlertOctagon size={20}/> Report Incident</h3>
              <button onClick={() => setIsModalOpen(false)}><X size={20}/></button>
            </div>
            <div className="p-6 bg-slate-50/90 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Date & Time</label><input type="datetime-local" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"/></div>
                <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Location</label><input type="text" className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Area..."/></div>
              </div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Type</label><select className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"><option>Spill / Leak</option><option>Fire / Explosion</option><option>Emission Exceedance</option><option>Others</option></select></div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Severity Level</label>
                <div className="grid grid-cols-3 gap-2">
                  <button className="p-2 border border-[#728C14] bg-[#728C14]/10 text-[#728C14] rounded text-xs font-bold hover:bg-[#728C14] hover:text-white transition-all">Level 1 (Minor)</button>
                  <button className="p-2 border border-[#E89528] bg-[#E89528]/10 text-[#E89528] rounded text-xs font-bold hover:bg-[#E89528] hover:text-white transition-all">Level 2 (Major)</button>
                  <button className="p-2 border border-[#9c2f11] bg-[#9c2f11]/10 text-[#9c2f11] rounded text-xs font-bold hover:bg-[#9c2f11] hover:text-white transition-all">Level 3 (Critical)</button>
                </div>
              </div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Description</label><textarea rows={3} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="What happened?"></textarea></div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Immediate Action Taken</label><textarea rows={2} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Correction..."></textarea></div>
            </div>
            <div className="px-6 py-4 bg-white/80 border-t border-white flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-[#80917D] hover:bg-slate-100 rounded-lg transition-colors font-mono">Cancel</button>
              <button onClick={handleReportSave} className="px-6 py-2 bg-[#9c2f11] text-white text-xs font-bold rounded-lg shadow-lg hover:bg-[#791424] transition-colors font-mono">Submit Report</button>
            </div>
          </GlassyCard>
        </div>
      )}

      {isDrillModalOpen && (
        <div className="fixed inset-0 bg-[#15191E]/70 backdrop-blur-sm z-50 flex justify-center items-center" onClick={() => setIsDrillModalOpen(false)}>
          <GlassyCard className="w-[600px] flex flex-col !rounded-2xl border-0 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 bg-[#5A979E] text-white flex justify-between items-center shrink-0">
              <h3 className="text-lg font-bold font-mono flex items-center gap-2"><Calendar size={20}/> Drill Plan / Record</h3>
              <button onClick={() => setIsDrillModalOpen(false)}><X size={20}/></button>
            </div>
            <div className="p-6 bg-slate-50/90 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Plan Date</label><input type="date" defaultValue={selectedDrill?.planDate} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"/></div>
                <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Status</label><select defaultValue={selectedDrill?.status || 'Planned'} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"><option>Planned</option><option>Completed</option><option>Overdue</option></select></div>
              </div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Drill Scenario / Type</label><select defaultValue={selectedDrill?.type || 'Chemical Spill'} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"><option>Chemical Spill</option><option>Fire Evacuation</option><option>Boiler Explosion</option><option>Confined Space</option><option>Ammonia Leak</option></select></div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Location</label><input type="text" defaultValue={selectedDrill?.location} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="e.g. WTP Area"/></div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Target Participants</label><input type="text" defaultValue={selectedDrill?.participants} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="e.g. Utility Team"/></div>
              <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Result / Remarks (If Completed)</label><textarea rows={2} defaultValue={selectedDrill?.result} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Pass/Fail, Time taken..."></textarea></div>
            </div>
            <div className="px-6 py-4 bg-white/80 border-t border-white flex justify-end gap-3">
              <button onClick={() => setIsDrillModalOpen(false)} className="px-4 py-2 text-xs font-bold text-[#80917D] hover:bg-slate-100 rounded-lg transition-colors font-mono">Cancel</button>
              <button onClick={() => handleDrillSave(selectedDrill || {})} className="px-6 py-2 bg-[#5A979E] text-white text-xs font-bold rounded-lg shadow-lg hover:bg-[#336063] transition-colors font-mono">Save Plan</button>
            </div>
          </GlassyCard>
        </div>
      )}

      {/* Guide Sidebar */}
      <div className={`fixed inset-0 bg-[#15191E]/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isGuideOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsGuideOpen(false)}></div>
      <div className={`fixed top-0 right-0 h-full w-[400px] z-50 transition-transform duration-300 ease-in-out transform ${isGuideOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}>
        <div className="h-full bg-white/95 backdrop-blur-xl border-l border-white/50 flex flex-col">
          <div className="px-6 py-4 bg-[#9c2f11] text-white flex justify-between items-center shrink-0 shadow-sm">
            <h3 className="font-bold flex items-center gap-2 font-mono"><BookOpen size={18}/> Incident Procedure</h3>
            <button onClick={() => setIsGuideOpen(false)}><X size={18}/></button>
          </div>
          <div className="p-6 overflow-y-auto flex-1 text-sm text-[#5C7962] space-y-6">
            <div>
              <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2">1. Emergency Levels</h4>
              <ul className="space-y-2 text-xs">
                <li className="flex gap-2"><span className="w-2 h-2 rounded-full bg-[#728C14] mt-1"></span><strong>Level 1:</strong> ควบคุมได้เองในพื้นที่ (Stop & Clean)</li>
                <li className="flex gap-2"><span className="w-2 h-2 rounded-full bg-[#E89528] mt-1"></span><strong>Level 2:</strong> ต้องการทีมฉุกเฉินโรงงาน (ERT Support)</li>
                <li className="flex gap-2"><span className="w-2 h-2 rounded-full bg-[#9c2f11] mt-1"></span><strong>Level 3:</strong> รุนแรง/กระทบภายนอก (Call External Agencies)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2">2. Reporting Flow</h4>
              <div className="bg-[#CED9A7]/20 p-3 rounded border border-[#CED9A7]">
                <p className="font-mono text-xs">Witness -{'>'} Area Sup -{'>'} Safety/Env Officer -{'>'} Manager -{'>'} Director</p>
              </div>
            </div>
            <div className="bg-[#9c2f11]/10 p-4 rounded-xl border border-[#9c2f11]/30 text-xs text-[#9c2f11]">
              <strong>Important:</strong> กรณีสารเคมีรั่วไหล ห้ามฉีดน้ำลงรางระบายน้ำฝนเด็ดขาด ให้ใช้ทรายหรือวัสดุดูดซับ (Spill Kit) กั้นและเก็บกู้
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

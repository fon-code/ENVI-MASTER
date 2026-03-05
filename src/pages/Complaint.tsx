import React, { useState } from 'react';
import { 
  MessageSquareWarning, 
  HelpCircle, 
  Kanban, 
  Table2, 
  LayoutDashboard, 
  Plus, 
  Search, 
  Edit3, 
  X, 
  User, 
  Info, 
  GitBranch, 
  Lightbulb,
  Inbox,
  AlertCircle,
  Users,
  CheckCircle,
  BarChart3,
  PieChart as PieChartIcon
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
  Legend
} from 'recharts';
import Swal from 'sweetalert2';

// --- Constants & Mock Data ---
const INITIAL_COMPLAINTS = [
  { id: 'SC-26-001', date: '2026-01-15', group: 'Community', contact: 'K. Somchai (Village Head)', topic: 'Black Ash Fallout', detail: 'Black ash from boiler stack accumulating on village roofs and laundry.', status: 'Investigation', owner: 'Utility Mgr', action: 'Inspect ESP efficiency and combustion control.' },
  { id: 'SC-26-002', date: '2026-01-20', group: 'Community', contact: 'Ms. Noi (Local Resident)', topic: 'Molasses Odor', detail: 'Strong fermented smell from storage tank area, especially at night.', status: 'Action Plan', owner: 'Warehouse', action: 'Repairing tank vent seal and monitoring wind direction.' },
  { id: 'SC-26-003', date: '2026-02-05', group: 'Government', contact: 'Provincial Industry Office', topic: 'Wastewater Discharge', detail: 'Inquiry about BOD levels in treated water discharge last month.', status: 'Closed', owner: 'Env Officer', action: 'Submitted lab reports confirming compliance.' },
  { id: 'SC-26-004', date: '2026-02-10', group: 'Community', contact: 'Traffic Police', topic: 'Truck Congestion', detail: 'Cane trucks blocking main road entrance during peak hours (18:00-20:00).', status: 'Pending', owner: 'Cane Dept', action: '' },
  { id: 'SC-26-005', date: '2026-02-12', group: 'Supplier', contact: 'Cane Farmer Assoc.', topic: 'Payment Queue', detail: 'Complaint about queue system for cane weighing.', status: 'Investigation', owner: 'Accounting', action: 'Reviewing queue software logs.' },
];

const STAKEHOLDER_COLORS: Record<string, string> = {
  'Community': '#728C14',
  'Supplier': '#E89528',
  'Government': '#9c2f11',
  'Shareholder': '#5A979E',
  'Customer': '#80917D',
};

const STATUS_COLORS: Record<string, string> = {
  'Pending': '#80917D',
  'Investigation': '#E89528',
  'Action Plan': '#5A979E',
  'Closed': '#728C14'
};

// --- Helpers ---
const getStatusBadge = (status: string) => {
  const styles: Record<string, any> = {
    'Pending': { bg: 'bg-[#80917D]/10', text: 'text-[#80917D]', border: 'border-[#80917D]/30' },
    'Investigation': { bg: 'bg-[#f1cd84]/30', text: 'text-[#E89528]', border: 'border-[#E89528]/30' },
    'Action Plan': { bg: 'bg-[#88BAC8]/30', text: 'text-[#336063]', border: 'border-[#336063]/30' },
    'Closed': { bg: 'bg-[#728C14]/10', text: 'text-[#728C14]', border: 'border-[#728C14]/30' }
  };
  const style = styles[status] || styles['Pending'];
  return <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${style.bg} ${style.text} ${style.border}`}>{status}</span>;
};

const getGroupColor = (group: string) => {
  switch(group) {
    case 'Community': return 'text-[#728C14]';
    case 'Supplier': return 'text-[#E89528]';
    case 'Government': return 'text-[#9c2f11]';
    case 'Shareholder': return 'text-[#5A979E]';
    default: return 'text-[#80917D]';
  }
};

const StatCard = ({ title, value, icon: Icon, colorClass, iconBgClass }: any) => (
  <GlassyCard className="p-5 group">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-[10px] font-bold text-[#5C7962] uppercase tracking-widest font-mono">{title}</p>
        <h3 className={`text-3xl font-bold mt-2 font-mono ${colorClass}`}>{value}</h3>
      </div>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm backdrop-blur-md ${iconBgClass}`}>
        <Icon size={24} className={colorClass.replace('text-', 'text-')} />
      </div>
    </div>
  </GlassyCard>
);

export default function Complaint() {
  const [viewMode, setViewMode] = useState('board');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [data, setData] = useState(INITIAL_COMPLAINTS);
  const [search, setSearch] = useState('');

  const handleCreate = () => { setSelectedItem(null); setIsModalOpen(true); };
  const handleEdit = (item: any) => { setSelectedItem(item); setIsModalOpen(true); };
  
  const handleSave = (item: any) => {
    if(item.id) setData(prev => prev.map(d => d.id === item.id ? item : d));
    else {
      const newId = `SC-${new Date().getFullYear().toString().substr(-2)}-${String(data.length+1).padStart(3, '0')}`;
      setData(prev => [...prev, { ...item, id: newId }]);
    }
    setIsModalOpen(false);
    Swal.fire({icon:'success', title:'Saved', confirmButtonColor: '#728C14'});
  };

  const stats = {
    total: data.length,
    open: data.filter(d => d.status !== 'Closed').length,
    community: data.filter(d => d.group === 'Community').length,
    closed: data.filter(d => d.status === 'Closed').length
  };

  const filteredData = data.filter(d => 
    d.id.toLowerCase().includes(search.toLowerCase()) || 
    d.topic.toLowerCase().includes(search.toLowerCase()) || 
    d.group.toLowerCase().includes(search.toLowerCase())
  );

  const barData = ['Community', 'Supplier', 'Government', 'Shareholder', 'Customer'].map(group => ({
    name: group,
    value: data.filter(d => d.group === group).length,
    fill: STAKEHOLDER_COLORS[group] || '#80917D'
  }));

  const pieData = ['Pending', 'Investigation', 'Action Plan', 'Closed'].map(status => ({
    name: status,
    value: data.filter(d => d.status === status).length,
    fill: STATUS_COLORS[status] || '#80917D'
  })).filter(d => d.value > 0);

  const columns = [
    { id: 'Pending', title: 'New Complaint', color: '#80917D' },
    { id: 'Investigation', title: 'Investigation', color: '#E89528' },
    { id: 'Action Plan', title: 'Corrective Action', color: '#5A979E' },
    { id: 'Closed', title: 'Closed', color: '#728C14' }
  ];

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#728C14] text-white shadow-lg border border-white/20">
              <MessageSquareWarning size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#15191E] tracking-tight font-brand">STAKEHOLDER COMPLAINT</h1>
              <p className="text-[#5C7962] text-xs font-medium uppercase tracking-widest mt-0.5 font-mono">Sugar Mill Edition</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsHelpOpen(true)} className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/60 border border-white/50 hover:bg-white hover:shadow-md transition-all text-[#5C7962] hover:text-[#728C14]" title="User Guide">
              <HelpCircle size={20} />
            </button>
          </div>
        </div>
        <div className="px-8 flex gap-6 overflow-x-auto no-scrollbar border-b border-[#80917D]/20">
          <button onClick={() => setViewMode('board')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='board'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Kanban size={16}/> BOARD</button>
          <button onClick={() => setViewMode('list')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='list'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Table2 size={16}/> REGISTER</button>
          <button onClick={() => setViewMode('dashboard')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='dashboard'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><LayoutDashboard size={16}/> DASHBOARD</button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-4">
        {viewMode === 'dashboard' && (
          <div className="animate-slide-up flex flex-col h-full overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 shrink-0">
              <StatCard title="Total Complaints" value={stats.total} icon={Inbox} colorClass="text-[#15191E]" iconBgClass="bg-white/50" />
              <StatCard title="Open Cases" value={stats.open} icon={AlertCircle} colorClass="text-[#9c2f11]" iconBgClass="bg-[#E78774]/30" />
              <StatCard title="Community" value={stats.community} icon={Users} colorClass="text-[#E89528]" iconBgClass="bg-[#f1cd84]/30" />
              <StatCard title="Closed" value={stats.closed} icon={CheckCircle} colorClass="text-[#728C14]" iconBgClass="bg-[#CED9A7]/50" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1 min-h-[400px]">
              <GlassyCard className="p-6 flex flex-col shadow-sm">
                <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono"><BarChart3 size={16}/> Complaints by Stakeholder</h3>
                <div className="flex-1 relative min-h-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 145, 125, 0.2)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                      <Tooltip cursor={{ fill: 'rgba(128, 145, 125, 0.1)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                        {barData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>
              <GlassyCard className="p-6 flex flex-col shadow-sm">
                <h3 className="text-sm font-bold text-[#15191E] mb-4 flex items-center gap-2 font-mono"><PieChartIcon size={16}/> Status Overview</h3>
                <div className="flex-1 relative min-h-0 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius="60%"
                        outerRadius="80%"
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Legend verticalAlign="middle" align="right" layout="vertical" iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>
            </div>
          </div>
        )}

        {viewMode === 'board' && (
          <div className="h-full flex flex-col animate-slide-up">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 className="text-xl font-bold text-[#15191E] font-mono uppercase">Complaint Workflow</h2>
              <button onClick={handleCreate} className="px-4 py-2 bg-[#728C14] text-white rounded-xl text-xs font-bold shadow-lg hover:bg-[#47622B] transition-all flex items-center gap-2 font-mono"><Plus size={16}/> New Complaint</button>
            </div>
            <div className="flex-1 min-h-0 overflow-x-auto custom-scrollbar pb-4">
              <div className="flex gap-6 h-full min-w-max">
                {columns.map(col => {
                  const items = data.filter(d => d.status === col.id);
                  return (
                    <GlassyCard key={col.id} className="w-[320px] flex flex-col !rounded-xl border border-white/60">
                      <div className="p-4 border-b border-white/40 flex justify-between items-center" style={{ borderTop: `4px solid ${col.color}`}}>
                        <span className="font-bold text-sm text-[#15191E] font-mono">{col.title}</span>
                        <span className="text-xs bg-white/60 px-2 py-0.5 rounded-full font-bold font-mono text-[#5C7962] shadow-sm">{items.length}</span>
                      </div>
                      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar bg-white/20">
                        {items.map(item => (
                          <div key={item.id} onClick={() => handleEdit(item)} className="bg-white/80 p-4 rounded-xl border border-white shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-[10px] font-mono font-bold text-[#80917D]">{item.id}</span>
                            </div>
                            <h4 className="text-sm font-bold text-[#15191E] mb-1 leading-snug group-hover:text-[#728C14] transition-colors">{item.group}</h4>
                            <p className="text-[10px] text-[#5C7962] font-bold mb-2 uppercase">{item.topic}</p>
                            <p className="text-[10px] text-[#80917D] mb-3 line-clamp-2 leading-relaxed bg-[#F0F4F8] p-2 rounded border border-[#CBD5E1]">{item.detail}</p>
                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] text-[#80917D] truncate font-medium flex items-center gap-1"><User size={10}/> {item.owner}</span>
                              </div>
                              <span className="text-[10px] text-[#80917D] font-mono">{item.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </GlassyCard>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {viewMode === 'list' && (
          <div className="flex flex-col animate-slide-up h-full">
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 className="text-xl font-bold text-[#15191E] font-mono uppercase">Grievance and Issue Handling</h2>
              <button onClick={handleCreate} className="px-4 py-2 bg-[#728C14] text-white rounded-xl text-xs font-bold shadow-lg hover:bg-[#47622B] transition-all flex items-center gap-2 font-mono"><Plus size={16}/> Log Issue</button>
            </div>
            <GlassyCard className="flex flex-col animate-slide-up h-full overflow-hidden">
              <div className="p-4 border-b border-[#80917D]/30 flex justify-between items-center shrink-0 bg-white/30 backdrop-blur-sm">
                <h3 className="text-sm font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><Table2 size={16}/> Grievance Register</h3>
                <div className="relative w-64">
                  <div className="absolute left-3 top-2.5 text-[#5C7962]"><Search size={14}/></div>
                  <input type="text" placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none pl-9 pr-4 py-2 rounded-lg text-sm font-mono font-bold placeholder:text-[#80917D]"/>
                </div>
              </div>
              <div className="overflow-auto custom-scrollbar flex-1 bg-white/20">
                <table className="w-full text-left border-collapse min-w-[1000px]">
                  <thead className="bg-[#CED9A7]/30 sticky top-0 z-10 border-b border-white/40 backdrop-blur-sm text-[#2e402a]">
                    <tr>{['ID', 'Date', 'Stakeholder', 'Contact', 'Topic', 'Details', 'Status', 'Action'].map(h => (<th key={h} className="p-4 text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">{h}</th>))}</tr>
                  </thead>
                  <tbody className="divide-y divide-[#80917D]/20">
                    {filteredData.map(item => (
                      <tr key={item.id} className="hover:bg-white/40 transition-colors text-xs cursor-pointer" onClick={() => handleEdit(item)}>
                        <td className="p-4 font-mono font-bold text-[#15191E] whitespace-nowrap">{item.id}</td>
                        <td className="p-4 font-mono text-[#5C7962] whitespace-nowrap">{item.date}</td>
                        <td className="p-4"><span className={`font-bold ${getGroupColor(item.group)}`}>{item.group}</span></td>
                        <td className="p-4 text-[#2e402a]">{item.contact}</td>
                        <td className="p-4 font-bold text-[#15191E]">{item.topic}</td>
                        <td className="p-4 text-[#5C7962] max-w-xs truncate" title={item.detail}>{item.detail}</td>
                        <td className="p-4 whitespace-nowrap">{getStatusBadge(item.status)}</td>
                        <td className="p-4 whitespace-nowrap text-center">
                          <button className="text-[#80917D] hover:text-[#728C14] transition-colors"><Edit3 size={14}/></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassyCard>
          </div>
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#15191E]/70 backdrop-blur-sm z-50 flex justify-center items-center" onClick={() => setIsModalOpen(false)}>
          <GlassyCard className="w-[95%] max-w-4xl max-h-[90vh] flex flex-col !rounded-2xl border-0 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="px-6 py-4 bg-[#15191E] text-[#E89528] flex justify-between items-center shrink-0 border-b border-[#728C14]">
              <h3 className="text-lg font-bold font-mono flex items-center gap-2"><MessageSquareWarning size={20}/> Stakeholder Complaint</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-white/60 hover:text-white transition-colors"><X size={20}/></button>
            </div>
            <div className="p-6 bg-slate-50/90 flex-1 overflow-y-auto custom-scrollbar">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Stakeholder Group</label><select defaultValue={selectedItem?.group || 'Community'} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"><option>Community</option><option>Supplier</option><option>Government</option><option>Shareholder</option><option>Employee</option><option>Customer</option><option>Other</option></select></div>
                  <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Receive Date</label><input type="date" defaultValue={selectedItem?.date || new Date().toISOString().split('T')[0]} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"/></div>
                  <div className="md:col-span-2"><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Contact Person / Organization</label><input type="text" defaultValue={selectedItem?.contact} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Who reported?"/></div>
                </div>
                
                <div className="bg-white/50 p-4 rounded-xl border border-white">
                  <h4 className="text-xs font-bold text-[#5C7962] uppercase mb-2 border-b border-[#CED9A7] pb-1">Complaint Details</h4>
                  <div className="space-y-3">
                    <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Topic</label><input type="text" defaultValue={selectedItem?.topic} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Subject..."/></div>
                    <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Description</label><textarea rows={3} defaultValue={selectedItem?.detail} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Full details..."></textarea></div>
                  </div>
                </div>

                <div className="bg-[#88BAC8]/20 p-4 rounded-xl border border-[#88BAC8]/40">
                  <h4 className="text-xs font-bold text-[#336063] uppercase mb-2 border-b border-[#88BAC8] pb-1">Investigation & Response</h4>
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Responsible Person</label><input type="text" defaultValue={selectedItem?.owner} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Name"/></div>
                      <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Status</label><select defaultValue={selectedItem?.status || 'Pending'} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm"><option>Pending</option><option>Investigation</option><option>Action Plan</option><option>Closed</option></select></div>
                    </div>
                    <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Investigation Result / Root Cause</label><textarea rows={2} defaultValue={selectedItem?.investigation} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Findings..."></textarea></div>
                    <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Corrective Action Taken</label><textarea rows={2} defaultValue={selectedItem?.action} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Action taken..."></textarea></div>
                    <div><label className="text-[10px] font-bold uppercase text-[#5C7962] mb-1 block">Response to Stakeholder</label><textarea rows={2} defaultValue={selectedItem?.response} className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none p-2 rounded-lg text-sm" placeholder="Communication back..."></textarea></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-white/80 border-t border-white flex justify-end gap-3 shrink-0">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-[#80917D] hover:bg-slate-100 rounded-lg transition-colors font-mono">Cancel</button>
              <button onClick={() => handleSave(selectedItem || {})} className="px-6 py-2 bg-[#728C14] text-white text-xs font-bold rounded-lg shadow-lg hover:bg-[#47622B] transition-colors font-mono">Save Record</button>
            </div>
          </GlassyCard>
        </div>
      )}

      {/* Guide Sidebar */}
      <div className={`fixed inset-0 bg-[#15191E]/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isHelpOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsHelpOpen(false)}></div>
      <div className={`fixed top-0 right-0 h-full w-[400px] z-50 transition-transform duration-300 ease-in-out transform ${isHelpOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}>
        <div className="h-full bg-white/95 backdrop-blur-xl border-l border-white/50 flex flex-col">
          <div className="px-6 py-4 bg-[#15191E] text-[#E89528] flex justify-between items-center shrink-0 shadow-sm border-b border-[#728C14]">
            <h3 className="font-bold flex items-center gap-2 font-mono"><HelpCircle size={18}/> User Guide: Complaints</h3>
            <button onClick={() => setIsHelpOpen(false)} className="hover:text-white p-1 rounded transition-colors"><X size={18}/></button>
          </div>
          <div className="p-6 overflow-y-auto flex-1 text-sm text-[#5C7962] space-y-6">
            <div>
              <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><Info size={16}/> ภาพรวม (Overview)</h4>
              <p className="leading-relaxed">ระบบนี้ออกแบบมาเพื่อติดตามและแก้ไขปัญหาร้องเรียนจากผู้มีส่วนได้เสีย (Stakeholders) เช่น ชุมชน, รัฐบาล หรือลูกค้า เพื่อให้เป็นไปตามมาตรฐาน ISO 14001 และ ISO 9001 อย่างโปร่งใส</p>
            </div>
            
            <div>
              <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><GitBranch size={16}/> สถานะการดำเนินงาน (Workflow)</h4>
              <ul className="space-y-3">
                <li className="flex gap-2 items-start">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#80917D] mt-1.5 shrink-0"></span>
                  <div><strong>Pending:</strong> ข้อร้องเรียนใหม่ที่เพิ่งได้รับเข้ามาและยังไม่ได้มอบหมายผู้รับผิดชอบ</div>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E89528] mt-1.5 shrink-0"></span>
                  <div><strong>Investigation:</strong> อยู่ระหว่างการตรวจสอบข้อเท็จจริง หาสาเหตุ (Root Cause) และประเมินผลกระทบ</div>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5A979E] mt-1.5 shrink-0"></span>
                  <div><strong>Action Plan:</strong> ได้ข้อสรุปสาเหตุแล้ว และกำลังดำเนินการตามมาตรการแก้ไข (Corrective Action)</div>
                </li>
                <li className="flex gap-2 items-start">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#728C14] mt-1.5 shrink-0"></span>
                  <div><strong>Closed:</strong> การแก้ไขเสร็จสิ้น ได้แจ้งผลกลับไปยังผู้ร้องเรียนและปิดเคสเรียบร้อยแล้ว</div>
                </li>
              </ul>
            </div>

            <div className="bg-[#88BAC8]/20 p-4 rounded-xl border border-[#88BAC8] text-xs text-[#336063] shadow-sm">
              <strong className="flex items-center gap-1 mb-1"><Lightbulb size={14}/> Tips:</strong> 
              ท่านสามารถลากและวางการ์ด (Drag & Drop) ในหน้า <em>BOARD</em> เพื่อเปลี่ยนสถานะงานได้ทันที (ฟีเจอร์นี้จะเปิดใช้งานในเวอร์ชันเต็ม) หรือคลิกที่การ์ดเพื่อดูรายละเอียดและบันทึกผลการสอบสวน
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

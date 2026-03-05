import React, { useState } from 'react';
import { Trash2, Recycle, Factory, Truck, Plus, Search, BarChart3, LayoutDashboard, Table2 } from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const WASTE_DATA = [
  { id: 'WM-26-001', date: '2026-03-01', type: 'Filter Cake', category: 'Non-Hazardous', amount: 120, unit: 'Ton', method: 'Fertilizer', contractor: 'Local Farmers', cost: 0 },
  { id: 'WM-26-002', date: '2026-03-02', type: 'Used Oil', category: 'Hazardous', amount: 500, unit: 'Liter', method: 'Recycle', contractor: 'EcoOil Co.,Ltd', cost: 2500 },
  { id: 'WM-26-003', date: '2026-03-05', type: 'Bagasse Ash', category: 'Non-Hazardous', amount: 45, unit: 'Ton', method: 'Landfill', contractor: 'Municipal', cost: 4500 },
  { id: 'WM-26-004', date: '2026-03-08', type: 'Chemical Containers', category: 'Hazardous', amount: 150, unit: 'kg', method: 'Incineration', contractor: 'SafeDispose Inc.', cost: 3000 },
];

const PIE_DATA = [
  { name: 'Non-Hazardous', value: 85, color: '#728C14' },
  { name: 'Hazardous', value: 15, color: '#9c2f11' }
];

const BAR_DATA = [
  { name: 'Jan', nonHaz: 400, haz: 50 },
  { name: 'Feb', nonHaz: 380, haz: 45 },
  { name: 'Mar', nonHaz: 420, haz: 60 },
];

export default function WasteManagement() {
  const [viewMode, setViewMode] = useState('dashboard');

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#CA763B] text-white shadow-lg border border-white/20">
              <Trash2 size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#15191E] tracking-tight font-brand">WASTE MANAGEMENT</h1>
              <p className="text-[#5C7962] text-xs font-medium uppercase tracking-widest mt-0.5 font-mono">Zero Waste to Landfill Initiative</p>
            </div>
          </div>
        </div>
        <div className="px-8 flex gap-6 overflow-x-auto no-scrollbar border-b border-[#80917D]/20">
          <button onClick={() => setViewMode('dashboard')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='dashboard'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><LayoutDashboard size={16}/> DASHBOARD</button>
          <button onClick={() => setViewMode('register')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${viewMode==='register'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Table2 size={16}/> WASTE MANIFEST</button>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-4">
        {viewMode === 'dashboard' && (
          <div className="flex flex-col h-full gap-6 animate-slide-up overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 shrink-0">
              <GlassyCard className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#728C14]/20 text-[#728C14] flex items-center justify-center"><Recycle size={24}/></div>
                <div><p className="text-[10px] font-bold text-[#5C7962] uppercase">Recycling Rate</p><h3 className="text-2xl font-bold text-[#15191E] font-mono">82%</h3></div>
              </GlassyCard>
              <GlassyCard className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#9c2f11]/20 text-[#9c2f11] flex items-center justify-center"><Trash2 size={24}/></div>
                <div><p className="text-[10px] font-bold text-[#5C7962] uppercase">Hazardous Waste</p><h3 className="text-2xl font-bold text-[#15191E] font-mono">155 Ton</h3></div>
              </GlassyCard>
              <GlassyCard className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#E89528]/20 text-[#E89528] flex items-center justify-center"><Factory size={24}/></div>
                <div><p className="text-[10px] font-bold text-[#5C7962] uppercase">By-Products</p><h3 className="text-2xl font-bold text-[#15191E] font-mono">1,200 Ton</h3></div>
              </GlassyCard>
              <GlassyCard className="p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#5A979E]/20 text-[#5A979E] flex items-center justify-center"><Truck size={24}/></div>
                <div><p className="text-[10px] font-bold text-[#5C7962] uppercase">Disposal Cost</p><h3 className="text-2xl font-bold text-[#15191E] font-mono">฿45k</h3></div>
              </GlassyCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-[400px]">
              <GlassyCard className="lg:col-span-2 p-6 flex flex-col">
                <h3 className="font-bold text-[#15191E] flex items-center gap-2 mb-4 font-mono"><BarChart3 size={18}/> Waste Generation Trend</h3>
                <div className="flex-1 relative min-h-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BAR_DATA} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 145, 125, 0.2)" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                      <Tooltip cursor={{ fill: 'rgba(128, 145, 125, 0.1)' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Legend iconType="circle" />
                      <Bar dataKey="nonHaz" name="Non-Hazardous (Ton)" stackId="a" fill="#728C14" radius={[0, 0, 4, 4]} />
                      <Bar dataKey="haz" name="Hazardous (Ton)" stackId="a" fill="#9c2f11" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>
              <GlassyCard className="p-6 flex flex-col">
                <h3 className="font-bold text-[#15191E] flex items-center gap-2 mb-4 font-mono"><PieChartIcon size={18}/> Waste Composition</h3>
                <div className="flex-1 relative min-h-0 w-full flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius="60%" outerRadius="80%" paddingAngle={2} dataKey="value">
                        {PIE_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </GlassyCard>
            </div>
          </div>
        )}

        {viewMode === 'register' && (
          <GlassyCard className="flex flex-col h-full animate-slide-up p-0 overflow-hidden">
            <div className="p-4 border-b border-[#80917D]/30 bg-white/30 backdrop-blur-sm flex justify-between items-center">
              <h3 className="font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><Table2 size={16}/> Waste Manifest Log</h3>
              <div className="flex gap-2">
                <div className="relative w-64">
                  <div className="absolute left-3 top-2.5 text-[#5C7962]"><Search size={14}/></div>
                  <input type="text" placeholder="Search waste..." className="w-full bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none pl-9 pr-4 py-2 rounded-lg text-sm font-mono font-bold placeholder:text-[#80917D]"/>
                </div>
                <button className="px-4 py-2 bg-[#CA763B] text-white rounded-lg text-xs font-bold shadow-lg hover:bg-[#A85B2A] transition-all flex items-center gap-2 font-mono"><Plus size={16}/> Add Record</button>
              </div>
            </div>
            <div className="flex-1 overflow-auto custom-scrollbar bg-white/20 p-4">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead className="bg-[#CED9A7]/30 border-b border-white/40 sticky top-0 z-10 backdrop-blur-sm text-[#2e402a]">
                  <tr>
                    {['Manifest ID', 'Date', 'Waste Type', 'Category', 'Amount', 'Disposal Method', 'Contractor', 'Cost (THB)'].map(h => <th key={h} className="p-3 text-[10px] uppercase font-bold tracking-wider">{h}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#80917D]/20">
                  {WASTE_DATA.map(item => (
                    <tr key={item.id} className="hover:bg-white/40 text-xs">
                      <td className="p-3 font-mono font-bold text-[#15191E]">{item.id}</td>
                      <td className="p-3 font-mono text-[#80917D]">{item.date}</td>
                      <td className="p-3 font-bold text-[#15191E]">{item.type}</td>
                      <td className="p-3"><span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${item.category === 'Hazardous' ? 'bg-[#9c2f11]/10 text-[#9c2f11] border-[#9c2f11]/30' : 'bg-[#728C14]/10 text-[#728C14] border-[#728C14]/30'}`}>{item.category}</span></td>
                      <td className="p-3 font-mono">{item.amount} {item.unit}</td>
                      <td className="p-3 text-[#5C7962]">{item.method}</td>
                      <td className="p-3 text-[#2e402a]">{item.contractor}</td>
                      <td className="p-3 font-mono text-right">{item.cost.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassyCard>
        )}
      </main>
    </div>
  );
}

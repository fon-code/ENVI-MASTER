import React, { useState } from 'react';
import { Settings, Users, Database, Bell, Save } from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';

export default function Configuration({ type }: { type: 'user_perm' | 'gen_setting' }) {
  const [activeTab, setActiveTab] = useState(type);

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#15191E] text-[#E89528] shadow-lg border border-white/20">
              <Settings size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#15191E] tracking-tight font-brand uppercase">System Configuration</h1>
              <p className="text-[#5C7962] text-xs font-medium uppercase tracking-widest mt-0.5 font-mono">Admin Control Panel</p>
            </div>
          </div>
        </div>
        <div className="px-8 flex gap-6 border-b border-[#80917D]/20">
          <button onClick={() => setActiveTab('user_perm')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${activeTab==='user_perm'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Users size={16}/> USER PERMISSIONS</button>
          <button onClick={() => setActiveTab('gen_setting')} className={`pb-3 text-sm font-bold flex items-center gap-2 border-b-2 transition-all ${activeTab==='gen_setting'?'text-[#E89528] border-[#E89528]':'text-[#80917D] border-transparent hover:text-[#CA763B]'}`}><Settings size={16}/> GENERAL SETTINGS</button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto custom-scrollbar p-8">
        <div className="max-w-5xl mx-auto animate-slide-up">
          {activeTab === 'user_perm' && (
            <GlassyCard className="p-0 overflow-hidden">
              <div className="p-6 border-b border-[#80917D]/20 bg-white/30 flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-[#15191E] text-lg font-mono">Role-Based Access Control</h3>
                  <p className="text-xs text-[#5C7962]">Manage user roles and system permissions</p>
                </div>
                <button className="px-4 py-2 bg-[#728C14] text-white rounded-lg text-xs font-bold shadow-sm hover:bg-[#47622B] transition-all">Add New Role</button>
              </div>
              <div className="p-6">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#CED9A7]/30 text-[#2e402a]">
                    <tr>
                      <th className="p-3 text-xs uppercase font-bold">Role Name</th>
                      <th className="p-3 text-xs uppercase font-bold">Description</th>
                      <th className="p-3 text-xs uppercase font-bold text-center">Users</th>
                      <th className="p-3 text-xs uppercase font-bold text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#80917D]/20">
                    {[
                      { role: 'Super Admin', desc: 'Full access to all modules and settings', users: 2 },
                      { role: 'Env Manager', desc: 'Can approve aspects and edit criteria', users: 3 },
                      { role: 'Department Head', desc: 'Can add/edit aspects in their department', users: 12 },
                      { role: 'Viewer', desc: 'Read-only access to dashboards', users: 45 },
                    ].map((r, i) => (
                      <tr key={i} className="hover:bg-white/40">
                        <td className="p-3 font-bold text-[#15191E]">{r.role}</td>
                        <td className="p-3 text-sm text-[#5C7962]">{r.desc}</td>
                        <td className="p-3 text-center font-mono">{r.users}</td>
                        <td className="p-3 text-center"><button className="text-[#80917D] hover:text-[#728C14] font-bold text-xs">Edit</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </GlassyCard>
          )}

          {activeTab === 'gen_setting' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassyCard className="p-6">
                <h3 className="font-bold text-[#15191E] mb-4 font-mono flex items-center gap-2"><Database size={18}/> System Data</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-[#5C7962] uppercase block mb-1">Current Active Year</label>
                    <select className="w-full bg-white/50 border border-[#80917D]/30 p-2 rounded-lg text-sm font-bold text-[#15191E] outline-none focus:border-[#728C14]">
                      <option>2026</option>
                      <option>2025</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#5C7962] uppercase block mb-1">Company Name</label>
                    <input type="text" defaultValue="Sugar Mill Corporation" className="w-full bg-white/50 border border-[#80917D]/30 p-2 rounded-lg text-sm font-bold text-[#15191E] outline-none focus:border-[#728C14]" />
                  </div>
                </div>
              </GlassyCard>

              <GlassyCard className="p-6">
                <h3 className="font-bold text-[#15191E] mb-4 font-mono flex items-center gap-2"><Bell size={18}/> Notifications</h3>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#728C14]" />
                    <span className="text-sm text-[#15191E] font-medium">Email alerts for new Incidents</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#728C14]" />
                    <span className="text-sm text-[#15191E] font-medium">Email alerts for new Complaints</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 accent-[#728C14]" />
                    <span className="text-sm text-[#15191E] font-medium">Weekly summary report</span>
                  </label>
                </div>
              </GlassyCard>

              <div className="md:col-span-2 flex justify-end">
                <button className="px-6 py-2 bg-[#15191E] text-[#E89528] rounded-lg text-sm font-bold shadow-lg hover:bg-[#2e402a] transition-all flex items-center gap-2">
                  <Save size={16}/> Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import {
  LayoutGrid,
  Leaf,
  Target,
  Trash2,
  Droplets,
  MessageSquareWarning,
  Siren,
  Settings,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Home,
  AlertCircle,
  ShieldCheck,
  AlertTriangle,
  Flame,
  Activity,
  Clock,
  Bell,
  Construction,
  Quote,
  Eye,
} from 'lucide-react';
import { GlassyCard } from './components/GlassyCard';
import { InfinityLogo } from './components/InfinityLogo';
import { TrendChart } from './components/TrendChart';
import AspectImpact from './pages/AspectImpact';
import StrategicEnviRisk from './pages/StrategicEnviRisk';
import EnvironmentalIncident from './pages/EnvironmentalIncident';
import Complaint from './pages/Complaint';
import SigAspectKPI from './pages/SigAspectKPI';
import VisionMission from './pages/VisionMission';
import EnviPolicy from './pages/EnviPolicy';
import WasteManagement from './pages/WasteManagement';
import EnviMonitoring from './pages/EnviMonitoring';
import Configuration from './pages/Configuration';

// --- Types ---
type MenuItem = {
  id: string;
  label: string;
  icon: React.ElementType;
  subItems?: { id: string; label: string }[];
};

// --- Constants ---
const MENU_ITEMS: MenuItem[] = [
  { id: 'dashboard', label: 'ENVI HOME', icon: LayoutGrid },
  {
    id: 'vision_mission',
    label: 'OUR VISION & MISSION',
    icon: Eye,
    subItems: [
      { id: 'vision_mission_page', label: 'VISION & MISSION' },
      { id: 'envi_policy', label: 'ENVI POLICY' },
    ],
  },
  {
    id: 'aspect',
    label: 'Risks and opportunities',
    icon: Leaf,
    subItems: [
      { id: 'risk_criteria', label: 'Risk Criteria Config' },
      { id: 'strategic_risk', label: 'Strategic Envi Risk' },
      { id: 'aspect_prod', label: 'Production' },
      { id: 'aspect_maint', label: 'Maintenance' },
      { id: 'aspect_wh', label: 'Warehouse' },
      { id: 'aspect_util', label: 'Utility' },
      { id: 'aspect_office', label: 'Office & Admin' },
    ],
  },
  { id: 'sig_aspect', label: 'Sig. Aspect & KPI', icon: Target },
  { id: 'waste', label: 'Waste Mgmt', icon: Trash2 },
  {
    id: 'env',
    label: 'ENVI MONITORING',
    icon: Droplets,
    subItems: [
      { id: 'env_air', label: 'Air Pollution' },
      { id: 'env_water', label: 'Water Pollution' },
      { id: 'env_noise', label: 'Noise Control' },
      { id: 'env_soil', label: 'Soil & Ground' },
    ],
  },
  { id: 'complaint', label: 'ENVI Complaint', icon: MessageSquareWarning },
  { id: 'incident', label: 'Environmental Incident', icon: Siren },
  {
    id: 'config',
    label: 'Configuration',
    icon: Settings,
    subItems: [
      { id: 'user_perm', label: 'User Permissions' },
      { id: 'gen_setting', label: 'General Settings' },
    ],
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [expandedMenu, setExpandedMenu] = useState<string | null>('risk');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleMenuClick = (item: MenuItem) => {
    if (isSidebarCollapsed) {
      setIsSidebarCollapsed(false);
      if (item.subItems) {
        setExpandedMenu(item.id);
      } else {
        setActiveTab(item.id);
      }
    } else {
      if (item.subItems) {
        setExpandedMenu(expandedMenu === item.id ? null : item.id);
      } else {
        setActiveTab(item.id);
        setExpandedMenu(null);
      }
    }
  };

  const handleSubItemClick = (subId: string) => {
    setActiveTab(subId);
  };

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
    if (!isSidebarCollapsed) setExpandedMenu(null);
  };

  const renderDashboard = () => (
    <div className="flex flex-col gap-6 w-full p-8 pt-0">
      {/* Greeting Section */}
      <div className="flex justify-between items-end mb-2">
        <div>
          <h1 className="text-4xl font-bold font-mono text-[#15191E] tracking-tight mb-2">
            SAWASDEE, ENVI TEAM!
          </h1>
          <p className="text-[#5C7962] font-medium tracking-wide font-mono">
            Strategic Green Hub •{' '}
            <span className="text-[#CA763B] font-bold uppercase">
              SUSTAINABILITY ACTIVE
            </span>
          </p>
        </div>
      </div>

      {/* Quote Section */}
      <div className="mb-2">
        <div className="flex flex-col md:flex-row bg-[#0A0A0A] rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
          {/* Image Side */}
          <div className="w-full md:w-2/5 relative min-h-[200px] md:min-h-full">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-50 mix-blend-luminosity"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0A0A0A]"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent md:bg-none"></div>
          </div>
          
          {/* Content Side */}
          <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center relative z-10">
            <Quote size={120} className="absolute top-4 right-6 text-white/5" />
            
            <h3 className="text-2xl md:text-3xl font-serif text-[#EEA83B] leading-tight mb-6 relative z-20">
              "We have a single mission: to protect and hand on the planet to the next generation."
            </h3>
            
            <p className="text-white/80 font-light text-sm md:text-base leading-relaxed mb-6 max-w-xl relative z-20">
              We can’t handover a planet that is inhabitable to the next generation. It might seem improbable but it is our responsibility to preserve it for generations to come.
            </p>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6 relative z-20">
              <div className="font-mono text-white/60 text-sm uppercase tracking-widest">
                — Francois Hollande
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10 font-mono text-[#EEA83B] text-sm font-bold shadow-inner">
                <Leaf size={14} /> CO₂ — O₂ = No to life
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          {
            title: 'Safety Score',
            val: '98%',
            icon: ShieldCheck,
            color: '#728C14',
            bg: '#CED9A7',
          },
          {
            title: 'Aspect Impact',
            val: '12',
            icon: Leaf,
            color: '#2e402a',
            bg: '#80917D',
          },
          {
            title: 'Pending CA',
            val: '5',
            icon: AlertTriangle,
            color: '#EEA83B',
            bg: '#f1cd84',
          },
          {
            title: 'Critical Risk',
            val: '2',
            icon: Flame,
            color: '#9c2f11',
            bg: '#E78774',
          },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <GlassyCard
              key={i}
              className="p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform"
            >
              <div className="absolute right-[-10px] bottom-[-10px] opacity-10 transform rotate-12 group-hover:scale-110 transition-transform">
                <Icon size={100} color={stat.color} />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-wider mb-1"
                    style={{ color: '#5C7962' }}
                  >
                    {stat.title}
                  </p>
                  <h3
                    className="text-3xl font-bold font-mono"
                    style={{ color: stat.color }}
                  >
                    {stat.val}
                  </h3>
                </div>
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: stat.bg + '60', color: stat.color }}
                >
                  <Icon size={20} />
                </div>
              </div>
            </GlassyCard>
          );
        })}
      </div>

      {/* Charts & Tasks - FIXED HEIGHT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Chart Card: Fixed Height */}
        <GlassyCard className="lg:col-span-2 p-6 flex flex-col h-[450px]">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h3
              className="font-bold text-lg flex items-center gap-2"
              style={{ color: '#333A57' }}
            >
              <Activity size={20} color="#5A979E" />
              Performance Trend
            </h3>
            <div className="flex gap-2 items-center">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: '#728C14' }}
              ></span>{' '}
              <span className="text-xs text-gray-500">Safety</span>
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: '#CA763B' }}
              ></span>{' '}
              <span className="text-xs text-gray-500">Waste</span>
            </div>
          </div>
          <div className="flex-1 relative min-h-0 w-full">
            <TrendChart />
          </div>
        </GlassyCard>

        {/* Task List: Fixed Height */}
        <GlassyCard className="p-0 flex flex-col h-[450px]">
          <div
            className="p-5 border-b shrink-0"
            style={{ borderColor: 'rgba(128, 145, 125, 0.3)' }}
          >
            <h3 className="font-bold text-lg" style={{ color: '#0A1818' }}>
              Upcoming Tasks
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
            {[
              {
                task: 'Annual Boiler Inspection',
                date: '15 Feb',
                tag: 'Legal',
                color: '#791424',
                bg: '#CED9A7',
              },
              {
                task: 'Waste Manifest Submission',
                date: '20 Feb',
                tag: 'Env',
                color: '#336063',
                bg: '#88BAC8',
              },
              {
                task: 'Fire Drill Practice',
                date: '01 Mar',
                tag: 'Safety',
                color: '#EEA83B',
                bg: '#f1cd84',
              },
              {
                task: 'JSA Review - Production',
                date: '05 Mar',
                tag: 'Safety',
                color: '#422C47',
                bg: '#C8C0B2',
              },
              {
                task: 'ISO 14001 Internal Audit',
                date: '12 Mar',
                tag: 'Audit',
                color: '#0A1818',
                bg: '#80917D',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="flex items-center p-3 rounded-xl bg-white/40 border border-white/60 hover:bg-white/70 transition-colors cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-lg flex flex-col items-center justify-center font-bold shadow-sm"
                  style={{ backgroundColor: t.bg, color: t.color }}
                >
                  <span className="text-[10px] uppercase opacity-70">
                    {t.date.split(' ')[1]}
                  </span>
                  <span className="text-lg leading-none">
                    {t.date.split(' ')[0]}
                  </span>
                </div>
                <div className="ml-4 flex-1">
                  <h4 className="text-sm font-bold text-[#0A1818]">{t.task}</h4>
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full inline-block mt-1"
                    style={{ border: `1px solid ${t.color}`, color: t.color }}
                  >
                    {t.tag}
                  </span>
                </div>
                <ChevronRight size={16} color="#80917D" />
              </div>
            ))}
          </div>
          <div
            className="p-4 border-t text-center shrink-0"
            style={{ borderColor: 'rgba(128, 145, 125, 0.3)' }}
          >
            <button
              className="text-xs font-bold hover:underline"
              style={{ color: '#4D869B' }}
            >
              View All Tasks
            </button>
          </div>
        </GlassyCard>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full">
      {/* SIDEBAR */}
      <aside
        className={`${
          isSidebarCollapsed ? 'w-20' : 'w-64'
        } flex-shrink-0 flex flex-col transition-all duration-300 z-20 shadow-2xl font-mono relative`}
        style={{ backgroundColor: '#15191E' }}
      >
        {/* Toggle Button - Circular Floating */}
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-9 w-7 h-7 bg-[#728C14] hover:bg-[#E89528] rounded-full z-50 flex items-center justify-center transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] border-2 border-[#15191E] cursor-pointer hover:scale-110"
        >
          {isSidebarCollapsed ? (
            <ChevronRight size={14} className="text-white" />
          ) : (
            <ChevronLeft size={14} className="text-white" />
          )}
        </button>

        <div className="h-20 flex items-center justify-center relative border-b border-[#47622B]/30 shrink-0">
          <div
            className={`flex items-center gap-3 relative z-10 transition-all duration-300 ${
              isSidebarCollapsed ? 'scale-75' : 'scale-100'
            }`}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform"
              style={{ backgroundColor: '#70846A' }}
            >
              <InfinityLogo
                className="w-6 h-6"
                leafColors={['#d9a65f', '#f3e6cc', '#DEDAD4']}
                secondaryColor="#FFFFFF"
              />
            </div>
            {!isSidebarCollapsed && (
              <div className="whitespace-nowrap overflow-hidden">
                <h1
                  className="text-base font-bold font-tech tracking-wider leading-none"
                  style={{ color: '#E89528' }}
                >
                  ENVI MASTER
                </h1>
                <p
                  className="text-[9px] font-bold tracking-[0.3em] uppercase opacity-70 mt-1"
                  style={{ color: '#80917D' }}
                >
                  SUSTAINABLE
                </p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto custom-scrollbar overflow-x-hidden">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              activeTab === item.id ||
              (item.subItems && activeTab.startsWith(item.id));

            return (
              <div key={item.id}>
                <button
                  onClick={() => handleMenuClick(item)}
                  className={`
                    w-full flex items-center ${
                      isSidebarCollapsed ? 'justify-center px-0' : 'justify-between px-3'
                    } py-3 rounded-xl text-xs font-bold transition-all duration-300 nav-item group relative z-10 uppercase tracking-tight
                    ${
                      isActive || (item.subItems && expandedMenu === item.id)
                        ? 'shadow-lg backdrop-blur-sm'
                        : 'opacity-80 hover:opacity-100'
                    }
                  `}
                  style={{
                    background: isActive
                      ? 'linear-gradient(90deg, #556842 0%, #7A9663 100%)'
                      : 'transparent',
                    color: isActive ? '#FFFFFF' : '#E89528',
                  }}
                  title={isSidebarCollapsed ? item.label : ''}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = '#47622B';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <div
                    className={`flex items-center ${
                      isSidebarCollapsed ? 'justify-center w-full' : 'gap-3'
                    }`}
                  >
                    <Icon
                      size={20}
                      className={
                        isActive ? 'text-white' : 'text-[#80917D] group-hover:text-white'
                      }
                    />
                    {!isSidebarCollapsed && (
                      <span className="truncate">{item.label}</span>
                    )}
                  </div>
                  {item.subItems && !isSidebarCollapsed && (
                    expandedMenu === item.id ? (
                      <ChevronUp size={14} className="opacity-50" />
                    ) : (
                      <ChevronDown size={14} className="opacity-50" />
                    )
                  )}
                </button>

                {/* Sub Menu Rendering */}
                {item.subItems && expandedMenu === item.id && !isSidebarCollapsed && (
                  <div className="pl-10 pr-2 space-y-1 mt-1 mb-2 animate-slide-down relative">
                    {/* Line Connector */}
                    <div className="absolute left-5 top-0 bottom-2 w-px bg-[#47622B]/50"></div>

                    {item.subItems.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => handleSubItemClick(sub.id)}
                        className={`
                          w-full text-left px-3 py-2 rounded-lg text-[10px] font-mono font-medium transition-all relative z-10 uppercase tracking-tight
                          ${
                            activeTab === sub.id
                              ? 'text-white bg-[#47622B]'
                              : 'text-[#80917D] hover:text-white hover:bg-[#47622B]/30'
                          }
                        `}
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#47622B]/30 shrink-0">
          <div
            className={`flex items-center gap-3 p-2 rounded-xl transition-all ${
              isSidebarCollapsed ? 'justify-center' : ''
            }`}
          >
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center border-2 shrink-0"
              style={{
                backgroundImage:
                  "url('https://drive.google.com/thumbnail?id=1Z_fRbN9S4aA7OkHb3mlim_t60wIT4huY&sz=w400')",
                borderColor: '#70846A',
              }}
            ></div>
            {!isSidebarCollapsed && (
              <div className="overflow-hidden">
                <p className="text-[10px] font-bold truncate text-[#70846A]">
                  T All Developer
                </p>
                <p className="text-[9px] truncate text-[#80917D]">Admin Level</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden bg-cover bg-center">
        <div
          className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[100px] opacity-20 pointer-events-none"
          style={{ backgroundColor: '#5A979E' }}
        ></div>
        <div
          className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ backgroundColor: '#CA763B' }}
        ></div>

        {/* Top Header Bar */}
        {activeTab === 'dashboard' && (
          <header className="h-20 px-8 flex items-center justify-between z-10 pt-4 mb-4">
            {/* Slogan Section */}
            <div className="flex items-center gap-3 opacity-90 transition-all hover:opacity-100 group cursor-default">
              <div className="w-10 h-10 rounded-xl bg-white/60 border border-white/40 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform backdrop-blur-md">
                <Leaf size={20} className="text-[#728C14]" />
              </div>
              <div className="flex flex-col">
                <h2 className="text-base font-serif italic font-medium text-[#2e402a] tracking-wide leading-none">
                  "Think green, act green, save the environment, and become Sustainable"
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <div className="h-[1px] w-4 bg-[#E89528]"></div>
                  <p className="text-[9px] text-[#5C7962] font-bold tracking-[0.2em] uppercase font-sans">
                    Towards Net Zero
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Date/Time Widget */}
              <div className="hidden md:flex items-center gap-4 bg-white/60 rounded-2xl pl-5 pr-1.5 py-1.5 border border-white/40 backdrop-blur-md shadow-sm">
                <div className="flex flex-col items-end leading-none">
                  <span className="text-[10px] font-bold text-[#3F4859] uppercase tracking-widest">
                    {currentTime.toLocaleDateString('en-GB', { weekday: 'long' })}
                  </span>
                  <span className="text-xs font-bold text-[#17435E]">
                    {currentTime.toLocaleDateString('en-GB', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="bg-[#17435E] text-white px-4 py-2 rounded-xl text-sm font-mono font-bold flex items-center gap-2 shadow-inner">
                  <Clock size={14} className="text-[#EEA83B] animate-pulse" />
                  {currentTime.toLocaleTimeString('th-TH', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>

              {/* Notification Bell */}
              <button className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 hover:bg-white transition-all shadow-md relative">
                <Bell size={20} className="text-[#5C7962]" />
                <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
              </button>
            </div>
          </header>
        )}

        {/* Content Scrollable Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative z-10">
          {activeTab === 'dashboard' ? (
            renderDashboard()
          ) : activeTab === 'strategic_risk' ? (
            <StrategicEnviRisk />
          ) : activeTab === 'incident' ? (
            <EnvironmentalIncident />
          ) : activeTab === 'complaint' ? (
            <Complaint />
          ) : activeTab === 'sig_aspect' ? (
            <SigAspectKPI />
          ) : activeTab === 'vision_mission_page' ? (
            <VisionMission />
          ) : activeTab === 'envi_policy' ? (
            <EnviPolicy />
          ) : activeTab === 'waste' ? (
            <WasteManagement />
          ) : activeTab.startsWith('env_') ? (
            <EnviMonitoring type={activeTab.replace('env_', '') as any} />
          ) : activeTab === 'user_perm' || activeTab === 'gen_setting' ? (
            <Configuration type={activeTab as any} />
          ) : activeTab.startsWith('aspect') || activeTab === 'risk_criteria' ? (
            <AspectImpact initialViewMode={activeTab === 'risk_criteria' ? 'criteria' : 'register'} />
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500">
              <GlassyCard className="p-12">
                <Construction size={48} className="mb-4 opacity-50 mx-auto" />
                <h2 className="text-xl font-bold">Module Under Construction</h2>
              </GlassyCard>
            </div>
          )}

          {/* Footer */}
          <footer className="mt-1 pt-3 pb-3 text-center border-t border-[#47622B]/10 mx-8">
            <div className="flex flex-col items-center justify-center gap-1.5">
              <div className="flex items-center gap-2">
                <Leaf size={12} className="text-[#EEA83B]" />
                <span className="text-[10px] font-bold text-[#15191E] uppercase tracking-[0.15em]">
                  ENVI SUSTAINABLE • DRIVING GREEN FUTURE • COMMITTED TO ZERO WASTE
                  & NET ZERO
                </span>
              </div>
              <p className="text-[9px] text-[#47622B] font-mono font-medium tracking-tight">
                System by <span className="font-bold text-[#15191E]">T All Intelligence</span>{' '}
                | 📞 082-5695654 | 📧 tallintelligence.ho@gmail.com
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

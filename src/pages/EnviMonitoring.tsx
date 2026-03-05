import React from 'react';
import { Droplets, Wind, Volume2, Mountain, Activity, FileText } from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const MOCK_DATA = {
  air: {
    title: 'Air Pollution Monitoring',
    icon: Wind,
    color: '#88BAC8',
    parameters: ['PM2.5', 'PM10', 'SO2', 'NOx', 'CO'],
    chartData: [
      { time: '08:00', value: 35 }, { time: '10:00', value: 42 }, { time: '12:00', value: 48 },
      { time: '14:00', value: 55 }, { time: '16:00', value: 45 }, { time: '18:00', value: 38 }
    ],
    limit: 50,
    unit: 'µg/m³'
  },
  water: {
    title: 'Water Quality Monitoring',
    icon: Droplets,
    color: '#5A979E',
    parameters: ['BOD', 'COD', 'TSS', 'pH', 'Temperature'],
    chartData: [
      { time: 'Mon', value: 15 }, { time: 'Tue', value: 18 }, { time: 'Wed', value: 16 },
      { time: 'Thu', value: 19 }, { time: 'Fri', value: 22 }, { time: 'Sat', value: 17 }
    ],
    limit: 20,
    unit: 'mg/L'
  },
  noise: {
    title: 'Noise Control Monitoring',
    icon: Volume2,
    color: '#E89528',
    parameters: ['Leq (24h)', 'Lmax', 'L90'],
    chartData: [
      { time: '08:00', value: 65 }, { time: '10:00', value: 68 }, { time: '12:00', value: 72 },
      { time: '14:00', value: 75 }, { time: '16:00', value: 70 }, { time: '18:00', value: 66 }
    ],
    limit: 70,
    unit: 'dBA'
  },
  soil: {
    title: 'Soil & Groundwater',
    icon: Mountain,
    color: '#CA763B',
    parameters: ['Heavy Metals', 'pH', 'Conductivity'],
    chartData: [
      { time: 'Q1', value: 6.5 }, { time: 'Q2', value: 6.8 }, { time: 'Q3', value: 7.0 }, { time: 'Q4', value: 6.7 }
    ],
    limit: 8.5,
    unit: 'pH'
  }
};

export default function EnviMonitoring({ type }: { type: 'air' | 'water' | 'noise' | 'soil' }) {
  const data = MOCK_DATA[type];
  const Icon = data.icon;

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center rounded-2xl text-white shadow-lg border border-white/20" style={{ backgroundColor: data.color }}>
              <Icon size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#15191E] tracking-tight font-brand uppercase">{data.title}</h1>
              <p className="text-[#5C7962] text-xs font-medium uppercase tracking-widest mt-0.5 font-mono">Real-time & Periodic Data</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white/60 border border-white/80 rounded-lg text-sm font-bold text-[#5C7962] hover:text-[#15191E] hover:bg-white transition-all shadow-sm flex items-center gap-2">
              <FileText size={16} /> Generate Report
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full animate-slide-up">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <GlassyCard className="p-6">
              <h3 className="font-bold text-[#15191E] mb-4 font-mono flex items-center gap-2"><Activity size={18}/> Parameters</h3>
              <div className="space-y-2">
                {data.parameters.map((param, i) => (
                  <div key={i} className={`p-3 rounded-lg border ${i === 0 ? 'bg-white/80 border-[#728C14] shadow-sm' : 'bg-white/40 border-white/50 hover:bg-white/60 cursor-pointer'}`}>
                    <div className="flex justify-between items-center">
                      <span className={`font-bold ${i === 0 ? 'text-[#15191E]' : 'text-[#5C7962]'}`}>{param}</span>
                      {i === 0 && <span className="w-2 h-2 rounded-full bg-[#728C14] animate-pulse"></span>}
                    </div>
                  </div>
                ))}
              </div>
            </GlassyCard>
            <GlassyCard className="p-6 flex-1 flex flex-col justify-center items-center text-center">
              <p className="text-xs font-bold text-[#80917D] uppercase tracking-widest mb-2">Current Reading</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-[#15191E] font-mono">{data.chartData[data.chartData.length-1].value}</span>
                <span className="text-sm font-bold text-[#5C7962]">{data.unit}</span>
              </div>
              <div className={`mt-4 px-3 py-1 rounded-full text-xs font-bold ${data.chartData[data.chartData.length-1].value > data.limit ? 'bg-[#9c2f11]/10 text-[#9c2f11]' : 'bg-[#728C14]/10 text-[#728C14]'}`}>
                {data.chartData[data.chartData.length-1].value > data.limit ? 'Exceeds Limit' : 'Normal / Compliant'}
              </div>
            </GlassyCard>
          </div>

          <GlassyCard className="lg:col-span-3 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-[#15191E] text-lg font-mono">Trend Analysis: {data.parameters[0]}</h3>
              <div className="flex items-center gap-4 text-xs font-bold">
                <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full" style={{backgroundColor: data.color}}></span> Actual Reading</div>
                <div className="flex items-center gap-1"><span className="w-4 h-1 border-t-2 border-dashed border-[#9c2f11]"></span> Legal Limit ({data.limit} {data.unit})</div>
              </div>
            </div>
            <div className="flex-1 relative w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128, 145, 125, 0.2)" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: '#5C7962', fontSize: 12 }} domain={[0, data.limit * 1.5]} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                  <ReferenceLine y={data.limit} stroke="#9c2f11" strokeDasharray="5 5" strokeWidth={2} />
                  <Line type="monotone" dataKey="value" stroke={data.color} strokeWidth={3} dot={{ r: 4, fill: '#fff', stroke: data.color, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassyCard>
        </div>
      </main>
    </div>
  );
}

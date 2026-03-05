import React from 'react';
import { Eye, Target, Compass, Award } from 'lucide-react';
import { GlassyCard } from '../components/GlassyCard';

export default function VisionMission() {
  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full p-8 overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto w-full space-y-8 animate-slide-up pb-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#15191E] tracking-tight font-brand mb-4">OUR VISION & MISSION</h1>
          <p className="text-[#5C7962] text-sm max-w-2xl mx-auto">Guiding our journey towards sustainable operations and environmental excellence in the sugar milling industry.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <GlassyCard className="p-8 relative overflow-hidden group">
            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <Eye size={200} />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#728C14]/20 flex items-center justify-center text-[#728C14] mb-6">
                <Eye size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#15191E] mb-4 font-mono">VISION</h2>
              <p className="text-[#2e402a] text-lg leading-relaxed italic">
                "To be the leading sustainable sugar mill in the region, achieving net-zero emissions and zero waste to landfill by 2035, while fostering harmony with our surrounding communities."
              </p>
            </div>
          </GlassyCard>

          <GlassyCard className="p-8 relative overflow-hidden group">
            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-500">
              <Target size={200} />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-[#E89528]/20 flex items-center justify-center text-[#E89528] mb-6">
                <Target size={32} />
              </div>
              <h2 className="text-2xl font-bold text-[#15191E] mb-4 font-mono">MISSION</h2>
              <ul className="space-y-4 text-[#2e402a]">
                <li className="flex items-start gap-3">
                  <Compass className="text-[#E89528] shrink-0 mt-1" size={20} />
                  <span>Implement cutting-edge technologies to optimize resource consumption and minimize environmental footprint.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Compass className="text-[#E89528] shrink-0 mt-1" size={20} />
                  <span>Ensure strict compliance with all environmental regulations and exceed industry standards.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Compass className="text-[#E89528] shrink-0 mt-1" size={20} />
                  <span>Promote a culture of environmental awareness and responsibility among all employees and stakeholders.</span>
                </li>
              </ul>
            </div>
          </GlassyCard>
        </div>

        <GlassyCard className="p-8 mt-8 bg-white/60">
          <div className="flex items-center gap-4 mb-6">
            <Award className="text-[#CA763B]" size={32} />
            <h2 className="text-xl font-bold text-[#15191E] font-mono">CORE VALUES</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: 'Sustainability', desc: 'Long-term thinking in every decision.' },
              { title: 'Integrity', desc: 'Transparent reporting and ethical practices.' },
              { title: 'Innovation', desc: 'Continuous improvement in green tech.' },
              { title: 'Community', desc: 'Growing together with local stakeholders.' }
            ].map((val, i) => (
              <div key={i} className="bg-white/50 p-4 rounded-xl border border-white/60">
                <h3 className="font-bold text-[#728C14] mb-2 uppercase text-sm tracking-wider">{val.title}</h3>
                <p className="text-xs text-[#5C7962]">{val.desc}</p>
              </div>
            ))}
          </div>
        </GlassyCard>
      </div>
    </div>
  );
}

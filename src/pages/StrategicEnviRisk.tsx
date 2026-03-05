import React, { useState } from 'react';
import { Leaf, Table2, Search, Plus, Download, Pencil, ChevronLeft, ChevronRight, Eye, HelpCircle, X, Info, Calculator, Sliders } from 'lucide-react';
import Swal from 'sweetalert2';
import { StrategicRiskModal } from '../components/StrategicRiskModal';
import type { StrategicRiskData } from '../components/StrategicRiskModal';

const UserGuideSidebar = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <>
    <div className={`fixed inset-0 bg-[#15191E]/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
    <div className={`fixed top-0 right-0 h-full w-[400px] z-50 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} shadow-2xl`}>
      <div className="h-full bg-white/95 backdrop-blur-xl border-l border-white/50 flex flex-col">
        <div className="px-6 py-4 bg-[#15191E] text-[#E89528] flex justify-between items-center shrink-0 shadow-sm border-b border-[#728C14]">
          <h3 className="font-bold flex items-center gap-2 font-mono"><HelpCircle size={18}/> User Guide: Strategic Risk</h3>
          <button onClick={onClose} className="hover:text-white p-1 rounded transition-colors"><X size={18}/></button>
        </div>
        <div className="p-6 overflow-y-auto flex-1 text-sm text-[#5C7962] space-y-6">
          <div>
            <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><Info size={16}/> การประเมินความเสี่ยงระดับองค์กร</h4>
            <p className="leading-relaxed mb-3">เครื่องมือนี้ใช้สำหรับประเมินความเสี่ยงและโอกาสด้านสิ่งแวดล้อมในระดับกลยุทธ์ (Strategic Level) โดยพิจารณาจากบริบทองค์กร (Context) และความคาดหวังของผู้มีส่วนได้ส่วนเสีย (Interested Parties)</p>
            <div className="space-y-2 text-xs">
              <div className="flex gap-2 items-start">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 bg-[#791424]/20 text-[#791424]">R</span>
                <div><strong>Risk (ความเสี่ยง):</strong> เหตุการณ์ที่อาจส่งผลกระทบเชิงลบต่อองค์กรหรือสิ่งแวดล้อม</div>
              </div>
              <div className="flex gap-2 items-start">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 bg-[#728C14]/20 text-[#728C14]">O</span>
                <div><strong>Opportunity (โอกาส):</strong> เหตุการณ์ที่อาจส่งผลกระทบเชิงบวก หรือเป็นช่องทางในการพัฒนาปรับปรุง</div>
              </div>
              <div className="flex gap-2 items-start">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 bg-[#CA763B]/20 text-[#CA763B]">R/O</span>
                <div><strong>Risk & Opportunity:</strong> ประเด็นที่เป็นได้ทั้งความเสี่ยงและโอกาสในเวลาเดียวกัน (ต้องระบุทั้งสองอย่าง)</div>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><Calculator size={16}/> สูตรการคำนวณ (Scoring Formula)</h4>
            <div className="bg-[#CED9A7]/30 p-3 rounded-lg text-center border border-[#CED9A7] mb-2">
              <span className="font-mono font-bold text-[#2e402a] text-lg">Risk Score = (LO + LD) × Adj.SEV + (LR + CR)</span>
              <div className="text-xs mt-1 text-[#5C7962]">Adj.SEV = SC + ES + SF</div>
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
          <div>
            <h4 className="font-bold text-[#15191E] border-b border-[#CED9A7] pb-2 mb-2 flex items-center gap-2"><Leaf size={16}/> Impact Theme (กลุ่มผลกระทบ)</h4>
            <div className="space-y-4 text-xs">
              <div>
                <strong className="text-[#15191E] block mb-1">1️⃣ Pollution level (ระดับมลพิษของพื้นที่/บริบท)</strong>
                <p><strong>ความหมาย:</strong> ระดับของมลพิษที่มีอยู่แล้วในพื้นที่รอบองค์กร ไม่ว่าจะมาจากองค์กรเรา โรงงานข้างเคียง เมือง หรือการจราจร เช่น คุณภาพอากาศ (PM2.5, กลิ่น), คุณภาพน้ำผิวดิน/น้ำใต้ดิน, การปนเปื้อนในดิน, เสียงรบกวน</p>
                <p className="text-[#728C14] mt-1"><strong>ISO 14001:</strong> ใช้เป็นข้อมูลพื้นฐาน (baseline) เพื่อประเมินว่า “กิจกรรมของเราทำให้แย่ลงหรือไม่”</p>
              </div>
              <div>
                <strong className="text-[#15191E] block mb-1">2️⃣ Availability of Natural Resources (ความพร้อม/ความขาดแคลนทรัพยากรธรรมชาติ)</strong>
                <p><strong>ความหมาย:</strong> การมีอยู่ของทรัพยากรที่องค์กรพึ่งพา เช่น น้ำ พลังงาน วัตถุดิบธรรมชาติ (มีจำกัดหรือไม่ มีความผันผวนหรือไม่ แข่งขันกับชุมชนหรือไม่)</p>
                <p className="text-[#728C14] mt-1"><strong>ISO 14001:</strong> เป็น Risk & Opportunity ส่งผลต่อการวางแผนใช้ทรัพยากรอย่างมีประสิทธิภาพ เช่น ใช้น้ำบาดาลเป็นหลัก → เสี่ยงต่อข้อจำกัดกฎหมายและการขาดแคลนน้ำ</p>
              </div>
              <div>
                <strong className="text-[#15191E] block mb-1">3️⃣ Climate Change (การเปลี่ยนแปลงสภาพภูมิอากาศ)</strong>
                <p><strong>ความหมาย:</strong> การเปลี่ยนแปลงระยะยาวของอุณหภูมิ ปริมาณฝน และเหตุการณ์สภาพอากาศรุนแรง ความเสี่ยงที่เกี่ยวข้อง คือ น้ำท่วม ภัยแล้ง คลื่นความร้อน หรือ พายุ</p>
                <p className="text-[#728C14] mt-1"><strong>ISO 14001:</strong> ต้องพิจารณาเป็น Environmental risk เชื่อมกับ Emergency preparedness และการวางแผนธุรกิจ เช่น ฝนตกหนักขึ้น → ระบบบำบัดน้ำเสียอาจล้น</p>
              </div>
              <div>
                <strong className="text-[#15191E] block mb-1">4️⃣ Biological Diversity (ความหลากหลายทางชีวภาพ)</strong>
                <p><strong>ความหมาย:</strong> ความหลากหลายของพืช สัตว์ จุลินทรีย์ และแหล่งที่อยู่อาศัย (การทำลาย biodiversity = ผลกระทบสิ่งแวดล้อมระยะยาว เป็นประเด็นระดับโลก)</p>
                <p className="text-[#728C14] mt-1"><strong>ISO 14001:</strong> พิจารณาผลกระทบจากการปล่อยน้ำเสีย การใช้พื้นที่ การใช้สารเคมี เช่น โรงงานอยู่ใกล้แหล่งน้ำธรรมชาติ → ต้องควบคุมคุณภาพน้ำทิ้งอย่างเข้มงวด</p>
              </div>
              <div>
                <strong className="text-[#15191E] block mb-1">5️⃣ Ecosystem Health (สุขภาพของระบบนิเวศ)</strong>
                <p><strong>ความหมาย:</strong> ความสามารถของระบบนิเวศในการฟื้นตัวเอง รักษาสมดุล รองรับกิจกรรมมนุษย์ สัญญาณ Ecosystem สุขภาพดี/ไม่ดี คือ คุณภาพน้ำ การมีชีวิตของสัตว์น้ำ ความสมบูรณ์ของดิน หรือการลดลงของชนิดพันธุ์</p>
                <p className="text-[#728C14] mt-1"><strong>ISO 14001:</strong> เป็นผลรวมของ Pollution + Resource use + Biodiversity ใช้ประเมินผลกระทบเชิงระบบ ไม่ใช่แค่รายกิจกรรม เช่น แม่น้ำรับน้ำทิ้งหลายโรงงาน → Ecosystem เปราะบาง → ต้องเข้มงวดกว่าค่ากฎหมาย</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
);

const MOCK_DATA: StrategicRiskData[] = [
  // Old Data
  { id: 1, contextType: 'External', context: 'Climate change (ฝนหนัก)', party: 'ชุมชน', needs: 'น้ำคลองสะอาด', process: 'WWTP discharge', aspect: 'BOD สูง', legal: 'มาตรฐานน้ำทิ้ง', condition: 'A / E', riskType: 'R', desc: 'น้ำเสียล้นบ่อช่วงฝนตก', impact: 'Ecosystem Health', lo: 3, ld: 2, sc: 8, es: 2, sf: 1, lr: 'Yes', cr: 'Yes', score: 95, level: 'High', objective: 'Zero overflow', action: 'Buffer tank + Flood wall', opportunity: '' },
  { id: 2, contextType: 'External', context: 'ภัยแล้ง', party: 'ชุมชน / เกษตรกร', needs: 'ไม่แย่งน้ำ', process: 'Water intake', aspect: 'ใช้น้ำสูง', legal: 'ใบอนุญาตใช้น้ำ', condition: 'N', riskType: 'R', desc: 'ขาดน้ำผลิต / ความขัดแย้ง', impact: 'Availability of Natural resources', lo: 4, ld: 1, sc: 7, es: 1, sf: 3, lr: 'No', cr: 'Yes', score: 75, level: 'Medium', objective: 'ลดใช้น้ำ 15%', action: 'Water reuse system', opportunity: '' },
  { id: 3, contextType: 'External', context: 'ESG pressure', party: 'ลูกค้าส่งออก', needs: 'Carbon footprint', process: 'Boiler combustion', aspect: 'CO₂ emission', legal: 'Contractual req.', condition: 'N', riskType: 'R', desc: 'สูญเสียตลาดส่งออก', impact: 'Climate change', lo: 5, ld: 1, sc: 6, es: 0, sf: 0, lr: 'No', cr: 'Yes', score: 56, level: 'Medium', objective: 'ลด GHG 20%', action: 'Efficiency + RE', opportunity: '' },
  { id: 4, contextType: 'External', context: 'ความใกล้ชุมชน', party: 'ชุมชน', needs: 'ไม่มีฝุ่นรบกวน', process: 'Boiler / Yard', aspect: 'PM emission', legal: 'มาตรฐานอากาศ', condition: 'N / A', riskType: 'R', desc: 'ถูกตรวจสอบพิเศษ', impact: 'Pollution level', lo: 3, ld: 2, sc: 7, es: 3, sf: 0, lr: 'Yes', cr: 'Yes', score: 90, level: 'High', objective: 'PM < 80% limit', action: 'Upgrade bag filter', opportunity: '' },
  { id: 5, contextType: 'External', context: 'การขยายพื้นที่ปลูกอ้อย', party: 'NGO', needs: 'ไม่บุกรุกป่า', process: 'Cane sourcing', aspect: 'Land use change', legal: 'Voluntary ESG', condition: 'N', riskType: 'R', desc: 'เสียภาพลักษณ์', impact: 'Biological diversity', lo: 2, ld: 3, sc: 6, es: 2, sf: 1, lr: 'No', cr: 'Yes', score: 65, level: 'Medium', objective: '100% traceable sourcing', action: 'Supplier audit', opportunity: '' },
  { id: 6, contextType: 'Internal', context: 'เครื่องจักรเก่า', party: 'หน่วยงานรัฐ', needs: 'Compliance', process: 'Boiler operation', aspect: 'PM exceedance', legal: 'Permit condition', condition: 'A', riskType: 'R', desc: 'ฝุ่นเกินกฎหมาย', impact: 'Pollution level', lo: 4, ld: 3, sc: 8, es: 2, sf: 0, lr: 'Yes', cr: 'No', score: 90, level: 'High', objective: '100% legal compliance', action: 'Preventive maintenance', opportunity: '' },
  { id: 7, contextType: 'External', context: 'ราคาพลังงานผันผวน', party: 'นักลงทุน', needs: 'ลดต้นทุนพลังงาน', process: 'Energy use', aspect: 'ใช้ไฟฟ้าสูง', legal: 'ESG target', condition: 'N', riskType: 'O', desc: 'โอกาสในการลงทุนพลังงานหมุนเวียน', impact: 'Climate change', lo: 4, ld: 1, sc: 5, es: 0, sf: 2, lr: 'No', cr: 'No', score: 35, level: 'Low', objective: 'ลด Energy intensity 10%', action: 'Cogeneration optimize', opportunity: '' },
  { id: 8, contextType: 'External', context: 'น้ำท่วม', party: 'พนักงาน / ชุมชน', needs: 'ความปลอดภัย', process: 'Chemical storage', aspect: 'Chemical spill', legal: 'กฎหมายวัตถุอันตราย', condition: 'E', riskType: 'R', desc: 'สารเคมีรั่วลงคลอง', impact: 'Ecosystem health', lo: 2, ld: 2, sc: 9, es: 3, sf: 0, lr: 'Yes', cr: 'Yes', score: 88, level: 'Medium', objective: 'Zero spill incident', action: 'Secondary containment', opportunity: '' },
  { id: 9, contextType: 'External', context: 'ระบบนิเวศคลองเสื่อม', party: 'เกษตรกร', needs: 'น้ำชลประทานดี', process: 'WWTP nutrient', aspect: 'TN discharge', legal: 'Water standard', condition: 'N', riskType: 'R', desc: 'Eutrophication', impact: 'Ecosystem health', lo: 3, ld: 2, sc: 6, es: 2, sf: 1, lr: 'Yes', cr: 'Yes', score: 85, level: 'Medium', objective: 'ลด TN 25%', action: 'Improve nutrient removal', opportunity: '' },
  { id: 10, contextType: 'Internal', context: 'กองชานอ้อยสะสม', party: 'ชุมชน', needs: 'ไม่มีกลิ่น / ควัน', process: 'Bagasse yard', aspect: 'กลิ่น / Fire risk', legal: 'Environmental law', condition: 'A / E', riskType: 'R', desc: 'ไฟไหม้กองชาน', impact: 'Pollution level', lo: 3, ld: 3, sc: 8, es: 3, sf: 0, lr: 'Yes', cr: 'Yes', score: 106, level: 'High', objective: 'Zero fire incident', action: 'Fire detection + rotation plan', opportunity: '' },
  { id: 11, contextType: 'Internal', context: 'การใช้พลังงาน Fossil', party: 'นักลงทุน', needs: 'Renewable energy', process: 'Boiler fuel mix', aspect: 'Fossil fuel use', legal: 'ESG commitment', condition: 'N', riskType: 'O', desc: 'ขาย Carbon Credit จากชีวมวล', impact: 'Climate change', lo: 5, ld: 1, sc: 5, es: 0, sf: 0, lr: 'No', cr: 'No', score: 30, level: 'Low', objective: 'RE ≥ 30%', action: 'Biomass optimization', opportunity: '' },
  { id: 12, contextType: 'Internal', context: 'การซ่อมบำรุงใหญ่', party: 'หน่วยงานรัฐ', needs: 'ควบคุมของเสีย', process: 'Maintenance', aspect: 'Oil leakage', legal: 'Waste regulation', condition: 'A', riskType: 'R', desc: 'ปนเปื้อนดิน', impact: 'Ecosystem health', lo: 3, ld: 2, sc: 5, es: 1, sf: 0, lr: 'Yes', cr: 'No', score: 50, level: 'Low', objective: 'Zero soil contamination', action: 'Spill control kit', opportunity: '' },
  
  // New Data
  { id: 13, contextType: 'External', context: 'พื้นที่มลพิษน้ำสูง', party: 'ชุมชน', needs: 'น้ำคลองสะอาด', process: 'หีบอ้อย / หมัก', aspect: 'น้ำเสีย BOD/COD สูง', legal: 'มาตรฐานน้ำทิ้ง', condition: 'N', riskType: 'R', desc: 'คุณภาพแหล่งน้ำเสื่อม', impact: 'Ecosystem health', lo: 3, ld: 2, sc: 7, es: 2, sf: 1, lr: 'Yes', cr: 'Yes', score: 90, level: 'Medium', objective: 'ระบบบำบัด + EQ tank', action: 'เพิ่ม online monitoring', opportunity: 'พัฒนาเป็น Zero Liquid Discharge (ZLD) site / ESG water leader' },
  { id: 14, contextType: 'Internal', context: 'ฤดูผลิต peak', party: 'หน่วยงานรัฐ', needs: 'Compliance', process: 'ระบบบำบัด', aspect: 'Hydraulic overload', legal: 'กฎหมายสิ่งแวดล้อม', condition: 'A', riskType: 'R', desc: 'น้ำเสียเกินมาตรฐาน', impact: 'Pollution level', lo: 4, ld: 2, sc: 6, es: 2, sf: 0, lr: 'Yes', cr: 'No', score: 68, level: 'Medium', objective: 'SOP คุม flow', action: 'เพิ่ม capacity / buffer', opportunity: 'Optimize production scheduling เพื่อลด peak load' },
  { id: 15, contextType: 'External', context: 'ชุมชนใกล้โรงงาน', party: 'ชุมชน', needs: 'ไม่มีกลิ่นรบกวน', process: 'Fermentation', aspect: 'กลิ่น', legal: 'เหตุรำคาญ', condition: 'N', riskType: 'R', desc: 'ข้อร้องเรียน', impact: 'Pollution level', lo: 3, ld: 2, sc: 5, es: 3, sf: 0, lr: 'No', cr: 'Yes', score: 60, level: 'Low', objective: 'Biofilter', action: 'ปรับ SOP เปิดถัง', opportunity: 'สร้าง Community trust program / real-time odor dashboard' },
  { id: 16, contextType: 'Internal', context: 'ใช้ biomass', party: 'ชุมชน', needs: 'อากาศสะอาด', process: 'Boiler', aspect: 'ฝุ่น/เขม่า', legal: 'มาตรฐานอากาศ', condition: 'N', riskType: 'R', desc: 'PM เกินมาตรฐาน', impact: 'Pollution level', lo: 2, ld: 2, sc: 6, es: 2, sf: 0, lr: 'Yes', cr: 'No', score: 52, level: 'Low', objective: 'ESP / Cyclone', action: 'เพิ่ม PM CEMS', opportunity: 'แสดงภาพเป็น Low-carbon biomass plant ใน ESG report' },
  { id: 17, contextType: 'External', context: 'ขาดแคลนน้ำ', party: 'ชุมชน', needs: 'มีน้ำใช้เพียงพอ', process: 'Utility', aspect: 'ใช้น้ำมาก', legal: 'ใบอนุญาตใช้น้ำ', condition: 'N', riskType: 'R', desc: 'แย่งน้ำชุมชน', impact: 'Availability of Natural resources', lo: 4, ld: 2, sc: 7, es: 1, sf: 3, lr: 'No', cr: 'Yes', score: 86, level: 'Medium', objective: 'Water KPI', action: 'เพิ่ม reuse', opportunity: 'พัฒนา Water stewardship / ลด Water footprint' },
  { id: 18, contextType: 'External', context: 'Climate change', party: 'พนักงาน / ชุมชน', needs: 'ความปลอดภัย', process: 'พื้นที่ผลิต', aspect: 'น้ำท่วม', legal: 'กฎหมายวัตถุอันตราย', condition: 'E', riskType: 'R', desc: 'สารเคมีรั่ว', impact: 'Climate change', lo: 2, ld: 3, sc: 9, es: 3, sf: 0, lr: 'Yes', cr: 'Yes', score: 100, level: 'Medium', objective: 'Flood barrier', action: 'ปรับ elevation', opportunity: 'Climate-resilient infrastructure / ลด downtime' },
  { id: 19, contextType: 'External', context: 'ใกล้แหล่งน้ำธรรมชาติ', party: 'NGO / ชุมชน', needs: 'รักษาระบบนิเวศ', process: 'Final discharge', aspect: 'น้ำทิ้ง', legal: 'มาตรฐานน้ำทิ้ง', condition: 'N', riskType: 'R', desc: 'กระทบสัตว์น้ำ', impact: 'Biological diversity', lo: 2, ld: 2, sc: 6, es: 3, sf: 1, lr: 'No', cr: 'Yes', score: 60, level: 'Low', objective: 'คุม DO / Temp', action: 'Tight internal limit', opportunity: 'พัฒนา Biodiversity offset / nature-positive initiative' },
  { id: 20, contextType: 'External', context: 'เกษตรเชิงเดี่ยว', party: 'ลูกค้า', needs: 'Sustainable sourcing', process: 'รับอ้อย', aspect: 'สารเคมีตกค้าง', legal: 'Voluntary ESG', condition: 'N', riskType: 'R', desc: 'Biodiversity loss', impact: 'Biological diversity', lo: 3, ld: 3, sc: 6, es: 2, sf: 1, lr: 'No', cr: 'Yes', score: 74, level: 'Medium', objective: 'Supplier guideline', action: 'Sustainable farming', opportunity: 'สร้าง Low-carbon cane program / regenerative agriculture' },
  { id: 21, contextType: 'Internal', context: 'ของเสียอินทรีย์สูง', party: 'ชุมชน', needs: 'ไม่มีมลพิษ', process: 'Waste handling', aspect: 'Vinasse / Filter cake', legal: 'กฎหมายจัดการกาก', condition: 'N', riskType: 'R', desc: 'กลิ่น/ปนเปื้อนดิน', impact: 'Pollution level', lo: 2, ld: 2, sc: 5, es: 2, sf: 0, lr: 'Yes', cr: 'No', score: 48, level: 'Low', objective: 'Controlled reuse', action: 'Monitoring ดิน', opportunity: 'ผลิต Biofertilizer / Circular economy model' },
  { id: 22, contextType: 'Internal', context: 'พลังงานชีวมวล', party: 'นักลงทุน', needs: 'ลด Carbon footprint', process: 'Energy plant', aspect: 'GHG emission', legal: 'ESG target', condition: 'N', riskType: 'R', desc: 'Climate impact', impact: 'Climate change', lo: 3, ld: 2, sc: 5, es: 0, sf: 0, lr: 'No', cr: 'Yes', score: 45, level: 'Low', objective: 'Energy efficiency', action: 'Carbon KPI', opportunity: 'ขยาย Renewable energy credit / Net-zero pathway' },
];

const getLevelColor = (level: string) => {
  if (level.includes('High')) return 'bg-[#791424] text-white';
  if (level.includes('Medium')) return 'bg-[#CA763B] text-white';
  return 'bg-[#728C14] text-white';
};

export default function StrategicEnviRisk() {
  const [data, setData] = useState<StrategicRiskData[]>(MOCK_DATA);
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<StrategicRiskData | null>(null);
  const itemsPerPage = 10;

  const filteredData = data.filter(d => 
    d.context.toLowerCase().includes(search.toLowerCase()) ||
    d.party.toLowerCase().includes(search.toLowerCase()) ||
    d.desc.toLowerCase().includes(search.toLowerCase()) ||
    d.aspect.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleCreate = () => {
    setSelectedItem(null);
    setIsModalOpen(true);
  };

  const handleEdit = (item: StrategicRiskData) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleSave = (savedData: StrategicRiskData) => {
    if (savedData.id) {
      setData(data.map(d => d.id === savedData.id ? savedData : d));
    } else {
      const newId = Math.max(...data.map(d => d.id || 0)) + 1;
      setData([...data, { ...savedData, id: newId }]);
    }
    setIsModalOpen(false);
    Swal.fire({
      title: 'Success!',
      text: 'Strategic risk has been saved.',
      icon: 'success',
      confirmButtonColor: '#728C14'
    });
  };

  return (
    <div className="flex flex-col h-full font-sans text-[#0A1818] w-full">
      <header className="pt-4 pb-0 z-20 shrink-0">
        <div className="px-8 pb-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#728C14] text-white flex items-center justify-center shadow"><Leaf size={20} /></div>
            <div>
              <h1 className="text-xl font-bold text-[#15191E]">Strategic Envi Risk</h1>
              <p className="text-[10px] text-[#5C7962] uppercase tracking-widest">Context & Stakeholder Analysis</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsGuideOpen(true)} className="text-xs font-bold bg-white/60 text-[#5C7962] px-4 py-2 rounded-lg shadow-sm hover:bg-white transition-colors flex items-center gap-2 border border-white/40">
              <HelpCircle size={14}/> Guide
            </button>
            <button className="text-xs font-bold bg-white/60 text-[#5C7962] px-4 py-2 rounded-lg shadow-sm hover:bg-white transition-colors flex items-center gap-2 border border-white/40">
              <Download size={14}/> Export
            </button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 overflow-hidden flex flex-col px-8 pb-8 pt-0">
        <div className="flex flex-col animate-slide-up h-full bg-white/40 backdrop-blur-md border border-white/40 shadow-sm overflow-hidden">
          <div className="px-8 py-4 border-b border-[#80917D]/30 bg-white/30 backdrop-blur-sm flex justify-between items-center shrink-0">
            <h2 className="text-xl font-bold text-[#15191E] font-mono uppercase flex items-center gap-2"><Table2 size={20} /> Strategic Risk Register</h2>
            <div className="flex gap-2 items-center">
              <div className="relative w-64 mr-2">
                <div className="absolute left-3 top-2.5 text-[#5C7962]"><Search size={14} /></div>
                <input type="text" placeholder="Search risks..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2 rounded-lg text-sm bg-white/50 border border-[#80917D]/30 focus:border-[#728C14] outline-none font-mono font-bold placeholder:text-[#80917D]" />
              </div>
              <button onClick={handleCreate} className="px-4 py-2 bg-[#728C14] text-white rounded-lg text-xs font-bold shadow-lg hover:bg-[#47622B] transition-all flex items-center gap-2 font-mono"><Plus size={16} /> Add Risk</button>
            </div>
          </div>
          
          <div className="overflow-auto custom-scrollbar flex-1">
            <table className="w-full text-left border-collapse min-w-[1500px]">
              <thead className="bg-[#CED9A7]/30 sticky top-0 z-10 border-b border-white/40 backdrop-blur-sm text-[#2e402a]">
                <tr>
                  <th className="p-3 pl-8 text-[10px] uppercase font-bold tracking-wider text-center">No</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Context Issue</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Interested Party</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Process / Activity</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Environmental Aspect</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Cond.</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Risk / Opportunity Description</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Score Details</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider text-center">Risk Level</th>
                  <th className="p-3 text-[10px] uppercase font-bold tracking-wider">Control / Strategic Action</th>
                  <th className="p-3 pr-8 text-[10px] uppercase font-bold tracking-wider text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#80917D]/20">
                {paginatedData.map((row) => (
                  <tr key={row.id} className="hover:bg-white/40 transition-colors text-xs cursor-pointer group" onClick={() => handleEdit(row)}>
                    <td className="p-3 pl-8 text-center font-bold text-[#5C7962] align-top">{row.id}</td>
                    <td className="p-3 align-top">
                      <div className="text-[10px] font-bold text-[#CA763B] uppercase mb-1">{row.contextType}</div>
                      <div className="font-bold text-[#15191E]">{row.context}</div>
                    </td>
                    <td className="p-3 align-top">
                      <div className="font-bold text-[#15191E]">{row.party}</div>
                      <div className="text-[10px] text-[#5C7962] mt-1">➔ {row.needs}</div>
                    </td>
                    <td className="p-3 text-[#15191E] align-top">{row.process}</td>
                    <td className="p-3 align-top">
                      <div className="font-bold text-[#791424]">{row.aspect}</div>
                      <div className="text-[10px] text-[#5C7962] mt-1">➔ {row.legal || '-'}</div>
                    </td>
                    <td className="p-3 text-center align-top">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${row.condition.includes('A') || row.condition.includes('E') ? 'bg-[#f1cd84]/30 text-[#CA763B]' : 'bg-[#CED9A7]/50 text-[#2e402a]'}`}>{row.condition}</span>
                    </td>
                    <td className="p-3 align-top">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-start gap-2">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 mt-0.5 ${row.riskType === 'O' ? 'bg-[#728C14]/20 text-[#728C14]' : row.riskType === 'R/O' ? 'bg-[#CA763B]/20 text-[#CA763B]' : 'bg-[#791424]/20 text-[#791424]'}`}>
                            {row.riskType}
                          </span>
                          <div>
                            <div className="font-medium text-[#15191E]">{row.desc}</div>
                            <div className="text-[10px] text-[#5C7962] mt-1">➔ {row.impact}</div>
                          </div>
                        </div>
                        {row.opportunity && (
                          <div className="flex items-start gap-2 pt-2 border-t border-[#80917D]/10">
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 mt-0.5 bg-[#CED9A7] text-[#5C7962]">
                              O
                            </span>
                            <div>
                              <div className="font-medium text-[#15191E]">{row.opportunity}</div>
                              <div className="text-[10px] text-[#5C7962] mt-1">➔ {row.impact}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="p-3 align-top">
                      <div className="flex flex-col gap-1 w-[120px] mx-auto">
                        <div className="grid grid-cols-3 bg-white/80 rounded-sm border border-white/60 text-center divide-x divide-[#80917D]/20 shadow-sm">
                          <div className="py-1">
                            <div className="text-[8px] font-bold text-[#80917D] uppercase">OCC</div>
                            <div className={`text-[11px] font-bold font-mono ${row.lo >= 4 ? 'text-[#e11d48]' : 'text-[#334155]'}`}>{row.lo}</div>
                          </div>
                          <div className="py-1">
                            <div className="text-[8px] font-bold text-[#80917D] uppercase">DET</div>
                            <div className={`text-[11px] font-bold font-mono ${row.ld >= 4 ? 'text-[#e11d48]' : 'text-[#334155]'}`}>{row.ld}</div>
                          </div>
                          <div className="py-1">
                            <div className="text-[8px] font-bold text-[#80917D] uppercase">Adj.SEV</div>
                            <div className={`text-[11px] font-bold font-mono ${(row.sc + row.es + row.sf) >= 8 ? 'text-[#e11d48]' : 'text-[#334155]'}`}>{row.sc + row.es + row.sf}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-1 text-[9px] font-bold text-center">
                          <div className={`py-1 rounded-sm border ${row.lr === 'Yes' ? 'bg-[#fff1f2] text-[#e11d48] border-[#ffe4e6]' : 'bg-white/60 text-[#94a3b8] border-white/60'}`}>Legal</div>
                          <div className={`py-1 rounded-sm border ${row.cr === 'Yes' ? 'bg-[#fff1f2] text-[#e11d48] border-[#ffe4e6]' : 'bg-white/60 text-[#94a3b8] border-white/60'}`}>Cust</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3 text-center align-top">
                      <div className="font-mono font-bold text-lg text-[#15191E] mb-1">{row.score}</div>
                      <span className={`px-2 py-1 rounded text-[9px] font-bold shadow-sm uppercase ${getLevelColor(row.level)}`}>
                        {row.level}
                      </span>
                    </td>
                    <td className="p-3 align-top">
                      <div className="font-bold text-[#728C14]">{row.objective}</div>
                      <div className="text-[10px] text-[#5C7962] mt-1">➔ {row.action}</div>
                    </td>
                    <td className="p-3 pr-8 text-center align-top">
                      <div className="flex items-center justify-center gap-2">
                        <button className="text-[#80917D] hover:text-[#728C14] transition-colors"><Eye size={14} /></button>
                        <button className="text-[#80917D] hover:text-[#728C14] transition-colors"><Pencil size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {paginatedData.length === 0 && (
                  <tr>
                    <td colSpan={11} className="p-8 text-center text-[#80917D] italic">
                      No records found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="px-8 py-3 border-t border-[#80917D]/30 bg-white/40 backdrop-blur-sm flex justify-between items-center text-xs">
            <div className="text-[#5C7962] font-medium">Page <span className="font-bold text-[#15191E]">{currentPage}</span> / {totalPages || 1} <span className="ml-4 italic opacity-70">* Condition: N = Normal, A = Abnormal, E = Emergency</span></div>
            <div className="flex gap-2">
              <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} className="p-1 rounded bg-white border border-[#CED9A7] text-[#5C7962] hover:text-[#728C14] disabled:opacity-50"><ChevronLeft size={16} /></button>
              <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0} className="p-1 rounded bg-white border border-[#CED9A7] text-[#5C7962] hover:text-[#728C14] disabled:opacity-50"><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </main>
      
      <StrategicRiskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} data={selectedItem} onSave={handleSave} />
      <UserGuideSidebar isOpen={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}

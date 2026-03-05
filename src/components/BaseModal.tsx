import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import { X } from 'lucide-react';
import { GlassyCard } from './GlassyCard';

export interface BaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidth?: string;
}

export function BaseModal({ isOpen, onClose, title, children, footer, maxWidth = 'max-w-4xl' }: BaseModalProps) {
  const nodeRef = useRef(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#15191E]/70 backdrop-blur-sm z-50 flex justify-center items-center" onClick={onClose}>
      <Draggable handle=".modal-header" nodeRef={nodeRef}>
        <div ref={nodeRef} onClick={e => e.stopPropagation()} className={`w-full ${maxWidth} max-h-[90vh] flex flex-col relative`}>
          <GlassyCard className="w-full flex flex-col !rounded-2xl border-0 shadow-2xl overflow-hidden bg-white/90">
            {/* Draggable Header */}
            <div className="modal-header cursor-move px-6 py-4 bg-[#15191E] text-[#E89528] flex justify-between items-center shrink-0 border-b border-[#728C14]">
              <h3 className="text-lg font-bold font-mono flex items-center gap-2 pointer-events-none">
                {title}
              </h3>
              <button onClick={onClose} className="hover:text-white cursor-pointer z-10"><X size={20}/></button>
            </div>
            
            {/* Scrollable Body */}
            <div className="p-6 bg-slate-50/90 flex-1 overflow-y-auto custom-scrollbar">
              {children}
            </div>
            
            {/* Optional Footer */}
            {footer && (
              <div className="px-6 py-4 bg-white/80 border-t border-white flex justify-end gap-3 shrink-0">
                {footer}
              </div>
            )}
          </GlassyCard>
        </div>
      </Draggable>
    </div>
  );
}

import { cn } from '../lib/utils';
import React from 'react';

type GlassyCardProps = React.ComponentProps<'div'> & {
  children: React.ReactNode;
};

export function GlassyCard({ children, className, onClick, ...props }: GlassyCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl relative overflow-hidden transition-all duration-300',
        onClick && 'cursor-pointer hover:shadow-lg hover:-translate-y-1',
        className
      )}
      {...props}
    >
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}

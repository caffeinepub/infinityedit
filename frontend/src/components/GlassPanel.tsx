import React from 'react';
import { cn } from '@/lib/utils';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  neonAccent?: 'blue' | 'purple' | 'none';
  onClick?: () => void;
}

export default function GlassPanel({ children, className, neonAccent = 'none', onClick }: GlassPanelProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'glass-panel rounded-lg p-4 transition-all duration-200',
        neonAccent === 'blue' && 'neon-border-blue',
        neonAccent === 'purple' && 'neon-border-purple',
        onClick && 'cursor-pointer hover:scale-[1.01]',
        className
      )}
    >
      {children}
    </div>
  );
}

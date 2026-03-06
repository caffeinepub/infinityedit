import { useEditor } from '../../contexts/EditorContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const TRANSITIONS = [
  { id: 'fade', name: 'Fade', icon: '◐', color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { id: 'dissolve', name: 'Dissolve', icon: '⊕', color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { id: 'cross-fade', name: 'Cross Fade', icon: '⇌', color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
  { id: 'wipe-h', name: 'Wipe →', icon: '▶', color: 'text-green-400', bg: 'bg-green-500/10' },
  { id: 'wipe-v', name: 'Wipe ↓', icon: '▼', color: 'text-green-400', bg: 'bg-green-500/10' },
  { id: 'zoom', name: 'Zoom', icon: '⊙', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  { id: 'glitch-cut', name: 'Glitch Cut', icon: '⚡', color: 'text-red-400', bg: 'bg-red-500/10' },
  { id: 'slide', name: 'Slide', icon: '⇒', color: 'text-orange-400', bg: 'bg-orange-500/10' },
  { id: 'spin', name: 'Spin', icon: '↻', color: 'text-pink-400', bg: 'bg-pink-500/10' },
];

export default function TransitionsLibrary() {
  const { tracks, addTransition } = useEditor();

  const handleDragStart = (e: React.DragEvent, transitionId: string) => {
    e.dataTransfer.setData('transition', transitionId);
  };

  const applyTransitionToSelected = (transitionId: string, name: string) => {
    // Find first track with 2+ clips and apply between first two
    for (const track of tracks) {
      const sorted = [...track.clips].sort((a, b) => a.startTime - b.startTime);
      if (sorted.length >= 2) {
        const c1 = sorted[0];
        const c2 = sorted[1];
        addTransition({
          type: name,
          startTime: c1.startTime + c1.duration - 0.5,
          duration: 1,
          fromClipId: c1.id,
          toClipId: c2.id,
          trackId: track.id,
        });
        toast.success(`${name} transition applied`);
        return;
      }
    }
    toast.error('Need at least 2 clips on a track');
  };

  return (
    <div className="p-3 space-y-2">
      <p className="text-xs text-muted-foreground mb-3">Drag onto timeline or click to apply between clips.</p>
      <div className="grid grid-cols-2 gap-2">
        {TRANSITIONS.map(tr => (
          <div
            key={tr.id}
            draggable
            onDragStart={e => handleDragStart(e, tr.id)}
            onClick={() => applyTransitionToSelected(tr.id, tr.name)}
            className={cn(
              'flex flex-col items-center gap-1.5 p-3 rounded-lg border border-border/40 cursor-pointer',
              'hover:border-primary/40 hover:bg-accent/20 transition-all duration-150 select-none',
              tr.bg
            )}
          >
            <span className={cn('text-xl', tr.color)}>{tr.icon}</span>
            <span className="text-xs font-medium text-foreground text-center">{tr.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

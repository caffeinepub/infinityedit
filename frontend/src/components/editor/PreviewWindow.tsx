import { useEffect, useRef } from 'react';
import { useEditor } from '../../contexts/EditorContext';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const cs = Math.floor((seconds % 1) * 100);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}

export default function PreviewWindow() {
  const { isPlaying, togglePlay, playheadPosition, setPlayhead, projectFormat, tracks } = useEditor();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const playheadRef = useRef(playheadPosition);
  playheadRef.current = playheadPosition;

  // Calculate total duration
  const totalDuration = Math.max(
    30,
    ...tracks.flatMap(t => t.clips.map(c => c.startTime + c.duration))
  );
  const totalDurationRef = useRef(totalDuration);
  totalDurationRef.current = totalDuration;

  // Simulate playback
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        const current = playheadRef.current;
        const total = totalDurationRef.current;
        if (current >= total) {
          togglePlay();
          setPlayhead(0);
        } else {
          setPlayhead(Math.min(current + 0.1, total));
        }
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, setPlayhead, togglePlay]);

  const aspectClass =
    projectFormat === 'tiktok'
      ? 'aspect-[9/16] max-h-full max-w-[180px]'
      : projectFormat === 'instagram'
      ? 'aspect-square max-h-full max-w-[300px]'
      : 'aspect-video w-full max-w-full';

  return (
    <div className="flex flex-col h-full bg-background/50">
      {/* Canvas area */}
      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        <div
          className={`${aspectClass} bg-black rounded-lg overflow-hidden relative border border-border/40 shadow-panel`}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
            <div className="w-12 h-12 rounded-full border-2 border-primary/30 flex items-center justify-center">
              <Play className="w-5 h-5 text-primary/50 ml-0.5" />
            </div>
            <span className="text-xs text-muted-foreground/50 font-mono">Preview</span>
          </div>
          {/* Playhead indicator */}
          <div className="absolute bottom-2 left-2 right-2">
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary/60 rounded-full transition-all duration-100"
                style={{ width: `${(playheadPosition / totalDuration) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 px-4 py-3 border-t border-border/50 bg-card/40">
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setPlayhead(0)}>
          <SkipBack className="w-4 h-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-9 w-9 rounded-full border border-primary/40 hover:border-primary/70 hover:bg-primary/10"
          onClick={togglePlay}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-neon-blue" />
          ) : (
            <Play className="w-4 h-4 text-neon-blue ml-0.5" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setPlayhead(totalDuration)}
        >
          <SkipForward className="w-4 h-4" />
        </Button>
        <span className="text-xs font-mono text-muted-foreground ml-2">
          {formatTime(playheadPosition)} / {formatTime(totalDuration)}
        </span>
      </div>
    </div>
  );
}

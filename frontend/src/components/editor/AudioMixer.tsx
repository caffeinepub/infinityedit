import { useRef, useEffect } from 'react';
import { useEditor } from '../../contexts/EditorContext';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Volume2, VolumeX, Headphones } from 'lucide-react';
import { cn } from '@/lib/utils';

function WaveformCanvas({ trackId, seed }: { trackId: string; seed: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const bars = 40;
    const barW = W / bars - 1;
    // Seeded pseudo-random
    let s = seed;
    const rand = () => { s = (s * 1664525 + 1013904223) & 0xffffffff; return (s >>> 0) / 0xffffffff; };

    ctx.fillStyle = '#10b98166';
    for (let i = 0; i < bars; i++) {
      const h = (0.2 + rand() * 0.8) * H;
      ctx.fillRect(i * (barW + 1), (H - h) / 2, barW, h);
    }
  }, [seed]);

  return <canvas ref={canvasRef} width={160} height={28} className="rounded opacity-80" />;
}

export default function AudioMixer() {
  const { tracks, updateTrackAudio } = useEditor();
  const audioTracks = tracks.filter(t => t.type === 'audio' || t.type === 'video');

  return (
    <div className="p-3 space-y-3">
      <p className="text-xs text-muted-foreground">Per-track audio controls.</p>

      {audioTracks.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-4">No audio tracks yet.</p>
      ) : (
        audioTracks.map((track, i) => (
          <div key={track.id} className="p-2.5 rounded-lg bg-card/60 border border-border/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground truncate">{track.name}</span>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn('h-6 w-6', track.muted ? 'text-destructive' : 'text-muted-foreground')}
                  onClick={() => updateTrackAudio(track.id, { muted: !track.muted })}
                >
                  {track.muted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn('h-6 w-6', track.solo ? 'text-yellow-400' : 'text-muted-foreground')}
                  onClick={() => updateTrackAudio(track.id, { solo: !track.solo })}
                >
                  <Headphones className="w-3 h-3" />
                </Button>
              </div>
            </div>

            <WaveformCanvas trackId={track.id} seed={i * 12345 + 67890} />

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-8">Vol</span>
              <Slider
                value={[track.volume]}
                onValueChange={v => updateTrackAudio(track.id, { volume: v[0] })}
                min={0} max={100} step={1}
                className="flex-1"
                disabled={track.muted}
              />
              <span className="text-xs text-muted-foreground w-7">{track.volume}%</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-8">Pan</span>
              <Slider
                value={[track.pan]}
                onValueChange={v => updateTrackAudio(track.id, { pan: v[0] })}
                min={-100} max={100} step={1}
                className="flex-1"
              />
              <span className="text-xs text-muted-foreground w-7">{track.pan > 0 ? `R${track.pan}` : track.pan < 0 ? `L${Math.abs(track.pan)}` : 'C'}</span>
            </div>
          </div>
        ))
      )}

      {/* Master */}
      <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/20 space-y-2">
        <span className="text-xs font-semibold text-neon-blue">Master</span>
        <div className="flex items-center gap-2">
          <Volume2 className="w-3.5 h-3.5 text-muted-foreground" />
          <Slider defaultValue={[80]} min={0} max={100} step={1} className="flex-1" />
          <span className="text-xs text-muted-foreground w-7">80%</span>
        </div>
      </div>
    </div>
  );
}

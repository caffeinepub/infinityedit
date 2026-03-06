import { useEditor } from '../../contexts/EditorContext';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { Zap, Film, Palette, Eye, Sparkles, Layers, Droplets, ScanLine } from 'lucide-react';
import { cn } from '@/lib/utils';

const EFFECTS = [
  { id: 'blur', name: 'Blur', icon: Droplets, color: 'text-blue-400', bg: 'bg-blue-500/10', desc: 'Gaussian blur effect' },
  { id: 'glitch', name: 'Glitch', icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-500/10', desc: 'Digital glitch distortion' },
  { id: 'cinematic-lut', name: 'Cinematic LUT', icon: Film, color: 'text-orange-400', bg: 'bg-orange-500/10', desc: 'Film-style color grade' },
  { id: 'color-grading', name: 'Color Grading', icon: Palette, color: 'text-purple-400', bg: 'bg-purple-500/10', desc: 'Advanced color correction' },
  { id: 'vignette', name: 'Vignette', icon: Eye, color: 'text-gray-400', bg: 'bg-gray-500/10', desc: 'Dark edge vignette' },
  { id: 'sharpen', name: 'Sharpen', icon: Sparkles, color: 'text-cyan-400', bg: 'bg-cyan-500/10', desc: 'Edge sharpening' },
  { id: 'noise', name: 'Noise', icon: Layers, color: 'text-green-400', bg: 'bg-green-500/10', desc: 'Film grain noise' },
  { id: 'chroma-key', name: 'Chroma Key', icon: ScanLine, color: 'text-emerald-400', bg: 'bg-emerald-500/10', desc: 'Green screen removal' },
];

export default function EffectsLibrary() {
  const { getSelectedClip, getSelectedTrackId, updateClip } = useEditor();

  const applyEffect = (effectId: string, name: string) => {
    const clip = getSelectedClip();
    const trackId = getSelectedTrackId();
    if (!clip || !trackId) {
      toast.error('Select a clip first');
      return;
    }
    if (clip.effects.some(e => e.effectId === effectId)) {
      toast.info(`${name} already applied`);
      return;
    }
    const newEffect = effectId === 'chroma-key'
      ? { effectId, name, intensity: 100, keyColor: '#00FF00', tolerance: 30, spillSuppression: false }
      : { effectId, name, intensity: 50 };
    updateClip(trackId, clip.id, { effects: [...clip.effects, newEffect] });
    toast.success(`${name} applied to clip`);
  };

  return (
    <div className="p-3 space-y-2">
      <p className="text-xs text-muted-foreground mb-3">Select a clip, then apply an effect.</p>
      {EFFECTS.map(effect => {
        const IconComponent = effect.icon;
        return (
          <div
            key={effect.id}
            className={cn('flex items-center gap-3 p-2.5 rounded-lg border border-border/40 hover:border-primary/40 hover:bg-accent/20 transition-all duration-150', effect.bg)}
          >
            <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', effect.bg)}>
              <IconComponent className={cn('w-4 h-4', effect.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-foreground">{effect.name}</div>
              <div className="text-xs text-muted-foreground truncate">{effect.desc}</div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="h-6 text-xs px-2 hover:bg-primary/20 hover:text-neon-blue flex-shrink-0"
              onClick={() => applyEffect(effect.id, effect.name)}
            >
              Apply
            </Button>
          </div>
        );
      })}
    </div>
  );
}

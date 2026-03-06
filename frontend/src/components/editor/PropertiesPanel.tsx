import { useState } from 'react';
import { useEditor, type Clip, type Effect } from '../../contexts/EditorContext';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Trash2, Plus, Diamond } from 'lucide-react';
import { cn } from '@/lib/utils';

const KEYFRAME_PROPS = [
  { key: 'opacity' as const, label: 'Opacity', min: 0, max: 100, unit: '%' },
  { key: 'scaleX' as const, label: 'Scale X', min: 0, max: 300, unit: '%' },
  { key: 'scaleY' as const, label: 'Scale Y', min: 0, max: 300, unit: '%' },
  { key: 'positionX' as const, label: 'Position X', min: -1000, max: 1000, unit: 'px' },
  { key: 'positionY' as const, label: 'Position Y', min: -1000, max: 1000, unit: 'px' },
  { key: 'rotation' as const, label: 'Rotation', min: -360, max: 360, unit: '°' },
];

function EffectItem({ effect, clip, trackId }: { effect: Effect; clip: Clip; trackId: string }) {
  const { updateClip } = useEditor();

  const updateIntensity = (val: number[]) => {
    updateClip(trackId, clip.id, {
      effects: clip.effects.map(e => e.effectId === effect.effectId ? { ...e, intensity: val[0] } : e),
    });
  };

  const removeEffect = () => {
    updateClip(trackId, clip.id, {
      effects: clip.effects.filter(e => e.effectId !== effect.effectId),
    });
  };

  const updateChromaKey = (updates: Partial<Effect>) => {
    updateClip(trackId, clip.id, {
      effects: clip.effects.map(e => e.effectId === effect.effectId ? { ...e, ...updates } : e),
    });
  };

  return (
    <div className="p-2.5 rounded-lg bg-card/60 border border-border/40 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground">{effect.name}</span>
        <button onClick={removeEffect} className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors">
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
      {effect.effectId === 'chroma-key' ? (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Label className="text-xs text-muted-foreground w-16">Key Color</Label>
            <input
              type="color"
              value={effect.keyColor || '#00FF00'}
              onChange={e => updateChromaKey({ keyColor: e.target.value })}
              className="w-8 h-6 rounded cursor-pointer border border-border/50"
            />
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs text-muted-foreground w-16">Tolerance</Label>
            <Slider
              value={[effect.tolerance ?? 30]}
              onValueChange={v => updateChromaKey({ tolerance: v[0] })}
              min={0} max={100} step={1}
              className="flex-1"
            />
            <span className="text-xs text-muted-foreground w-6">{effect.tolerance ?? 30}</span>
          </div>
          <div className="flex items-center gap-2">
            <Label className="text-xs text-muted-foreground w-16">Spill Supp.</Label>
            <Switch
              checked={effect.spillSuppression ?? false}
              onCheckedChange={v => updateChromaKey({ spillSuppression: v })}
              className="scale-75"
            />
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Label className="text-xs text-muted-foreground w-14">Intensity</Label>
          <Slider
            value={[effect.intensity]}
            onValueChange={updateIntensity}
            min={0} max={100} step={1}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-7">{effect.intensity}%</span>
        </div>
      )}
    </div>
  );
}

export default function PropertiesPanel() {
  const { getSelectedClip, getSelectedTrackId, updateClip, playheadPosition, selectedTransitionId, transitions, updateTransition, removeTransition } = useEditor();
  const clip = getSelectedClip();
  const trackId = getSelectedTrackId();

  // Selected transition
  const selectedTransition = selectedTransitionId ? transitions.find(t => t.id === selectedTransitionId) : null;

  if (selectedTransition) {
    return (
      <div className="h-full flex flex-col bg-card/30 overflow-y-auto scrollbar-thin">
        <div className="p-3 border-b border-border/50">
          <h3 className="text-sm font-display font-semibold text-foreground">Transition</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{selectedTransition.type}</p>
        </div>
        <div className="p-3 space-y-4">
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Duration</Label>
            <Slider
              value={[selectedTransition.duration]}
              onValueChange={v => updateTransition(selectedTransition.id, { duration: v[0] })}
              min={0.5} max={5} step={0.1}
            />
            <span className="text-xs text-muted-foreground">{selectedTransition.duration.toFixed(1)}s</span>
          </div>
          <Button
            variant="destructive"
            size="sm"
            className="w-full"
            onClick={() => removeTransition(selectedTransition.id)}
          >
            <Trash2 className="w-3.5 h-3.5 mr-1.5" /> Remove Transition
          </Button>
        </div>
      </div>
    );
  }

  if (!clip || !trackId) {
    return (
      <div className="h-full flex items-center justify-center bg-card/30">
        <div className="text-center px-4">
          <div className="w-10 h-10 rounded-full bg-card/80 border border-border/50 flex items-center justify-center mx-auto mb-3">
            <Diamond className="w-5 h-5 text-muted-foreground/40" />
          </div>
          <p className="text-sm text-muted-foreground">Select a clip to edit its properties</p>
        </div>
      </div>
    );
  }

  const addKeyframe = (property: typeof KEYFRAME_PROPS[0]['key']) => {
    const value = clip[property] as number;
    updateClip(trackId, clip.id, {
      keyframes: [
        ...clip.keyframes,
        { id: `kf-${Date.now()}`, time: playheadPosition, property, value },
      ],
    });
  };

  const removeKeyframe = (kfId: string) => {
    updateClip(trackId, clip.id, {
      keyframes: clip.keyframes.filter(k => k.id !== kfId),
    });
  };

  const speedLabel = clip.speed < 1 ? 'Slow Motion' : clip.speed > 1 ? 'Time-Lapse' : null;

  return (
    <div className="h-full flex flex-col bg-card/30 overflow-hidden">
      <div className="p-3 border-b border-border/50 flex-shrink-0">
        <h3 className="text-sm font-display font-semibold text-foreground truncate">{clip.name}</h3>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="secondary" className="text-xs capitalize">{clip.type}</Badge>
          <span className="text-xs text-muted-foreground">{clip.duration.toFixed(1)}s</span>
        </div>
      </div>

      <Tabs defaultValue="properties" className="flex flex-col flex-1 overflow-hidden">
        <TabsList className="grid grid-cols-3 h-8 rounded-none border-b border-border/50 bg-card/50 flex-shrink-0">
          <TabsTrigger value="properties" className="text-xs">Props</TabsTrigger>
          <TabsTrigger value="effects" className="text-xs">Effects</TabsTrigger>
          <TabsTrigger value="keyframes" className="text-xs">Keys</TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {/* Properties Tab */}
          <TabsContent value="properties" className="mt-0 p-3 space-y-4">
            {/* Opacity */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label className="text-xs text-muted-foreground">Opacity</Label>
                <span className="text-xs text-foreground">{clip.opacity}%</span>
              </div>
              <Slider value={[clip.opacity]} onValueChange={v => updateClip(trackId, clip.id, { opacity: v[0] })} min={0} max={100} step={1} />
            </div>

            {/* Scale */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label className="text-xs text-muted-foreground">Scale X</Label>
                <span className="text-xs text-foreground">{clip.scaleX}%</span>
              </div>
              <Slider value={[clip.scaleX]} onValueChange={v => updateClip(trackId, clip.id, { scaleX: v[0] })} min={0} max={300} step={1} />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label className="text-xs text-muted-foreground">Scale Y</Label>
                <span className="text-xs text-foreground">{clip.scaleY}%</span>
              </div>
              <Slider value={[clip.scaleY]} onValueChange={v => updateClip(trackId, clip.id, { scaleY: v[0] })} min={0} max={300} step={1} />
            </div>

            {/* Position */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label className="text-xs text-muted-foreground">Position X</Label>
                <span className="text-xs text-foreground">{clip.positionX}px</span>
              </div>
              <Slider value={[clip.positionX]} onValueChange={v => updateClip(trackId, clip.id, { positionX: v[0] })} min={-500} max={500} step={1} />
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label className="text-xs text-muted-foreground">Position Y</Label>
                <span className="text-xs text-foreground">{clip.positionY}px</span>
              </div>
              <Slider value={[clip.positionY]} onValueChange={v => updateClip(trackId, clip.id, { positionY: v[0] })} min={-500} max={500} step={1} />
            </div>

            {/* Rotation */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <Label className="text-xs text-muted-foreground">Rotation</Label>
                <span className="text-xs text-foreground">{clip.rotation}°</span>
              </div>
              <Slider value={[clip.rotation]} onValueChange={v => updateClip(trackId, clip.id, { rotation: v[0] })} min={-360} max={360} step={1} />
            </div>

            {/* Speed (video/audio only) */}
            {(clip.type === 'video' || clip.type === 'audio') && (
              <div className="space-y-1.5 pt-2 border-t border-border/50">
                <div className="flex justify-between items-center">
                  <Label className="text-xs text-muted-foreground">Speed</Label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-foreground">{clip.speed.toFixed(1)}x</span>
                    {speedLabel && (
                      <Badge variant="outline" className={cn('text-xs py-0', clip.speed < 1 ? 'border-blue-500/50 text-blue-400' : 'border-orange-500/50 text-orange-400')}>
                        {speedLabel}
                      </Badge>
                    )}
                  </div>
                </div>
                <Slider
                  value={[clip.speed]}
                  onValueChange={v => {
                    const newSpeed = v[0];
                    const newDuration = clip.originalDuration / newSpeed;
                    updateClip(trackId, clip.id, { speed: newSpeed, duration: newDuration });
                  }}
                  min={0.1} max={8} step={0.1}
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0.1x</span><span>1x</span><span>8x</span>
                </div>
              </div>
            )}
          </TabsContent>

          {/* Effects Tab */}
          <TabsContent value="effects" className="mt-0 p-3 space-y-2">
            {clip.effects.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">No effects applied. Use the Effects tab to add some.</p>
            ) : (
              clip.effects.map(effect => (
                <EffectItem key={effect.effectId} effect={effect} clip={clip} trackId={trackId} />
              ))
            )}
          </TabsContent>

          {/* Keyframes Tab */}
          <TabsContent value="keyframes" className="mt-0 p-3 space-y-3">
            <p className="text-xs text-muted-foreground">Add keyframes at the current playhead position ({playheadPosition.toFixed(1)}s).</p>
            {KEYFRAME_PROPS.map(prop => {
              const kfsForProp = clip.keyframes.filter(k => k.property === prop.key);
              return (
                <div key={prop.key} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Label className="text-xs text-muted-foreground">{prop.label}</Label>
                    <button
                      onClick={() => addKeyframe(prop.key)}
                      className="flex items-center gap-1 text-xs text-neon-blue hover:text-neon-purple transition-colors"
                    >
                      <Plus className="w-3 h-3" /> Add
                    </button>
                  </div>
                  {kfsForProp.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {kfsForProp.map(kf => (
                        <button
                          key={kf.id}
                          onClick={() => removeKeyframe(kf.id)}
                          className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-primary/10 border border-primary/30 text-xs text-neon-blue hover:bg-destructive/10 hover:border-destructive/30 hover:text-destructive transition-colors"
                        >
                          <Diamond className="w-2.5 h-2.5" />
                          {kf.time.toFixed(1)}s
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

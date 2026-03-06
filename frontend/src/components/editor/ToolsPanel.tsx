import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import EffectsLibrary from './EffectsLibrary';
import TransitionsLibrary from './TransitionsLibrary';
import AudioMixer from './AudioMixer';
import AITools from './AITools';
import { useEditor } from '../../contexts/EditorContext';
import { Button } from '@/components/ui/button';
import { Film, Palette, Zap, Music, Sparkles, Plus, Video, AudioLines, Image, Type } from 'lucide-react';
import { type ClipType } from '../../contexts/EditorContext';

const MEDIA_TYPES: { type: ClipType; label: string; icon: React.ElementType; color: string }[] = [
  { type: 'video', label: 'Video Track', icon: Video, color: 'text-blue-400' },
  { type: 'audio', label: 'Audio Track', icon: AudioLines, color: 'text-green-400' },
  { type: 'image', label: 'Image Track', icon: Image, color: 'text-yellow-400' },
  { type: 'text', label: 'Text Track', icon: Type, color: 'text-purple-400' },
];

function MediaTab() {
  const { addTrack, addClip, tracks } = useEditor();

  const handleAddSampleClip = (type: ClipType) => {
    const existingTrack = tracks.find(t => t.type === type);
    const trackId = existingTrack?.id;
    if (!trackId) {
      addTrack(type);
      return;
    }
    const lastClip = existingTrack.clips.reduce((max, c) => c.startTime + c.duration > max ? c.startTime + c.duration : max, 0);
    const colorMap: Record<ClipType, string> = {
      video: '#1e6ef5',
      audio: '#10b981',
      image: '#f59e0b',
      text: '#8b5cf6',
    };
    addClip(trackId, {
      name: `${type.charAt(0).toUpperCase() + type.slice(1)} Clip`,
      type,
      startTime: lastClip + 0.5,
      duration: 4,
      originalDuration: 4,
      speed: 1,
      opacity: 100,
      scaleX: 100,
      scaleY: 100,
      positionX: 0,
      positionY: 0,
      rotation: 0,
      effects: [],
      keyframes: [],
      color: colorMap[type],
    });
  };

  return (
    <div className="p-3 space-y-3">
      <p className="text-xs text-muted-foreground">Add tracks and clips to your timeline.</p>
      <div className="space-y-2">
        {MEDIA_TYPES.map(mt => (
          <button
            key={mt.type}
            onClick={() => handleAddSampleClip(mt.type)}
            className="w-full flex items-center gap-3 p-2.5 rounded-lg border border-border/50 hover:border-primary/40 hover:bg-accent/30 transition-all duration-150 text-left"
          >
            <div className={`w-8 h-8 rounded-lg bg-card/80 flex items-center justify-center ${mt.color}`}>
              <mt.icon className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">{mt.label}</div>
              <div className="text-xs text-muted-foreground">Add to timeline</div>
            </div>
            <Plus className="w-4 h-4 text-muted-foreground ml-auto" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ToolsPanel() {
  return (
    <div className="h-full flex flex-col bg-card/30">
      <Tabs defaultValue="media" className="flex flex-col h-full">
        <TabsList className="grid grid-cols-5 h-10 rounded-none border-b border-border/50 bg-card/50 flex-shrink-0">
          <TabsTrigger value="media" className="text-xs p-1 data-[state=active]:text-neon-blue">
            <Film className="w-3.5 h-3.5" />
          </TabsTrigger>
          <TabsTrigger value="effects" className="text-xs p-1 data-[state=active]:text-neon-blue">
            <Palette className="w-3.5 h-3.5" />
          </TabsTrigger>
          <TabsTrigger value="transitions" className="text-xs p-1 data-[state=active]:text-neon-blue">
            <Zap className="w-3.5 h-3.5" />
          </TabsTrigger>
          <TabsTrigger value="audio" className="text-xs p-1 data-[state=active]:text-neon-blue">
            <Music className="w-3.5 h-3.5" />
          </TabsTrigger>
          <TabsTrigger value="ai" className="text-xs p-1 data-[state=active]:text-neon-purple">
            <Sparkles className="w-3.5 h-3.5" />
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto scrollbar-thin">
          <TabsContent value="media" className="mt-0 h-full">
            <MediaTab />
          </TabsContent>
          <TabsContent value="effects" className="mt-0 h-full">
            <EffectsLibrary />
          </TabsContent>
          <TabsContent value="transitions" className="mt-0 h-full">
            <TransitionsLibrary />
          </TabsContent>
          <TabsContent value="audio" className="mt-0 h-full">
            <AudioMixer />
          </TabsContent>
          <TabsContent value="ai" className="mt-0 h-full">
            <AITools />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

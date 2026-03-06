import { useRef, useState, useCallback, useEffect } from 'react';
import { useEditor, type Clip } from '../../contexts/EditorContext';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu';
import { ZoomIn, ZoomOut, Plus, Scissors, Trash2, Merge } from 'lucide-react';
import { cn } from '@/lib/utils';

const TRACK_HEIGHT = 36;
const RULER_HEIGHT = 24;
const LABEL_WIDTH = 80;

function formatRulerTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}s`;
}

interface DragState {
  clipId: string;
  trackId: string;
  startX: number;
  originalStartTime: number;
  originalDuration: number;
  mode: 'move' | 'trim-left' | 'trim-right';
}

export default function TimelinePanel() {
  const {
    tracks,
    transitions,
    zoomLevel,
    setZoom,
    playheadPosition,
    setPlayhead,
    selectedClipId,
    selectClip,
    selectTransition,
    removeClip,
    splitClip,
    mergeClips,
    addTrack,
    addTransition,
    updateClip,
  } = useEditor();

  const containerRef = useRef<HTMLDivElement>(null);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [dropTarget, setDropTarget] = useState<string | null>(null);

  const totalDuration = Math.max(
    30,
    ...tracks.flatMap(t => t.clips.map(c => c.startTime + c.duration))
  );
  const pixelsPerSecond = zoomLevel;

  const timeToX = useCallback((time: number) => time * pixelsPerSecond, [pixelsPerSecond]);
  const xToTime = useCallback((x: number) => x / pixelsPerSecond, [pixelsPerSecond]);

  const handleRulerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    setPlayhead(xToTime(x));
  };

  const handleClipMouseDown = (e: React.MouseEvent, clip: Clip, trackId: string) => {
    e.stopPropagation();
    selectClip(clip.id);
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const localX = e.clientX - rect.left;
    const clipWidth = clip.duration * pixelsPerSecond;
    let mode: DragState['mode'] = 'move';
    if (localX < 8) mode = 'trim-left';
    else if (localX > clipWidth - 8) mode = 'trim-right';

    setDragState({
      clipId: clip.id,
      trackId,
      startX: e.clientX,
      originalStartTime: clip.startTime,
      originalDuration: clip.duration,
      mode,
    });
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!dragState) return;
      const dx = e.clientX - dragState.startX;
      const dt = xToTime(dx);

      if (dragState.mode === 'move') {
        updateClip(dragState.trackId, dragState.clipId, {
          startTime: Math.max(0, dragState.originalStartTime + dt),
        });
      } else if (dragState.mode === 'trim-left') {
        const newStart = Math.max(0, dragState.originalStartTime + dt);
        const newDuration = dragState.originalDuration - (newStart - dragState.originalStartTime);
        if (newDuration > 0.2) {
          updateClip(dragState.trackId, dragState.clipId, {
            startTime: newStart,
            duration: newDuration,
          });
        }
      } else if (dragState.mode === 'trim-right') {
        const newDuration = Math.max(0.2, dragState.originalDuration + dt);
        updateClip(dragState.trackId, dragState.clipId, { duration: newDuration });
      }
    },
    [dragState, updateClip, xToTime]
  );

  const handleMouseUp = useCallback(() => {
    setDragState(null);
  }, []);

  useEffect(() => {
    if (dragState) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [dragState, handleMouseMove, handleMouseUp]);

  const handleSplit = (trackId: string, clipId: string) => {
    selectClip(clipId);
    splitClip(trackId, clipId);
  };

  const handleMerge = (trackId: string, clipId: string) => {
    const track = tracks.find(t => t.id === trackId);
    if (!track) return;
    const clip = track.clips.find(c => c.id === clipId);
    if (!clip) return;
    const adjacent = track.clips.find(
      c =>
        Math.abs(c.startTime - (clip.startTime + clip.duration)) < 0.1 && c.id !== clipId
    );
    if (adjacent) mergeClips(trackId, clipId, adjacent.id);
  };

  const rulerTicks: number[] = [];
  const tickInterval =
    pixelsPerSecond >= 40 ? 1 : pixelsPerSecond >= 20 ? 2 : 5;
  for (let t = 0; t <= totalDuration + 5; t += tickInterval) {
    rulerTicks.push(t);
  }

  const timelineWidth = Math.max(600, totalDuration * pixelsPerSecond + 200);

  return (
    <div className="h-full flex flex-col bg-card/30 overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/50 bg-card/50 flex-shrink-0">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setZoom(zoomLevel - 10)}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Zoom Out</TooltipContent>
        </Tooltip>
        <span className="text-xs text-muted-foreground w-12 text-center">{zoomLevel}px/s</span>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => setZoom(zoomLevel + 10)}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Zoom In</TooltipContent>
        </Tooltip>
        <div className="w-px h-4 bg-border/50" />
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => {
                if (selectedClipId) {
                  const track = tracks.find(t => t.clips.some(c => c.id === selectedClipId));
                  if (track) splitClip(track.id, selectedClipId);
                }
              }}
            >
              <Scissors className="w-3.5 h-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Split at Playhead (S)</TooltipContent>
        </Tooltip>
        <div className="w-px h-4 bg-border/50" />
        <Button
          variant="ghost"
          size="sm"
          className="h-7 text-xs gap-1"
          onClick={() => addTrack('video')}
        >
          <Plus className="w-3 h-3" /> Track
        </Button>
      </div>

      {/* Timeline scroll area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Track labels */}
        <div
          className="flex-shrink-0 bg-card/50 border-r border-border/50"
          style={{ width: LABEL_WIDTH }}
        >
          <div style={{ height: RULER_HEIGHT }} className="border-b border-border/50" />
          {tracks.map(track => (
            <div
              key={track.id}
              style={{ height: TRACK_HEIGHT }}
              className="flex items-center px-2 border-b border-border/30 gap-1"
            >
              <div
                className={cn(
                  'w-2 h-2 rounded-full flex-shrink-0',
                  track.type === 'video'
                    ? 'bg-blue-500'
                    : track.type === 'audio'
                    ? 'bg-green-500'
                    : track.type === 'image'
                    ? 'bg-yellow-500'
                    : 'bg-purple-500'
                )}
              />
              <span className="text-xs text-muted-foreground truncate">{track.name}</span>
            </div>
          ))}
        </div>

        {/* Scrollable timeline */}
        <div
          className="flex-1 overflow-x-auto overflow-y-hidden scrollbar-thin"
          ref={containerRef}
        >
          <div style={{ width: timelineWidth, position: 'relative' }}>
            {/* Ruler */}
            <div
              style={{ height: RULER_HEIGHT }}
              className="border-b border-border/50 bg-card/40 cursor-pointer relative select-none"
              onClick={handleRulerClick}
            >
              {rulerTicks.map(t => (
                <div
                  key={t}
                  style={{ left: timeToX(t), position: 'absolute', top: 0, height: '100%' }}
                  className="flex flex-col items-start"
                >
                  <div className="w-px h-2 bg-border/60 mt-auto" />
                  <span
                    className="text-xs text-muted-foreground/60 ml-1"
                    style={{ fontSize: 9 }}
                  >
                    {formatRulerTime(t)}
                  </span>
                </div>
              ))}
              {/* Playhead on ruler */}
              <div
                style={{
                  left: timeToX(playheadPosition),
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  width: 2,
                }}
                className="bg-primary/80 pointer-events-none"
              />
            </div>

            {/* Tracks */}
            {tracks.map(track => (
              <div
                key={track.id}
                style={{ height: TRACK_HEIGHT, position: 'relative' }}
                className="border-b border-border/30 bg-card/20"
                onDragOver={e => {
                  e.preventDefault();
                  setDropTarget(track.id);
                }}
                onDragLeave={() => setDropTarget(null)}
                onDrop={e => {
                  e.preventDefault();
                  const transitionType = e.dataTransfer.getData('transition');
                  if (transitionType) {
                    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const dropTime = xToTime(x);
                    const sorted = [...track.clips].sort(
                      (a, b) => a.startTime - b.startTime
                    );
                    for (let i = 0; i < sorted.length - 1; i++) {
                      const c1 = sorted[i];
                      const c2 = sorted[i + 1];
                      const cutPoint = c1.startTime + c1.duration;
                      if (Math.abs(dropTime - cutPoint) < 2) {
                        addTransition({
                          type: transitionType,
                          startTime: cutPoint - 0.5,
                          duration: 1,
                          fromClipId: c1.id,
                          toClipId: c2.id,
                          trackId: track.id,
                        });
                        break;
                      }
                    }
                  }
                  setDropTarget(null);
                }}
              >
                {/* Clips */}
                {track.clips.map(clip => {
                  const clipLeft = timeToX(clip.startTime);
                  const clipWidth = Math.max(20, timeToX(clip.duration));
                  return (
                    <ContextMenu key={clip.id}>
                      <ContextMenuTrigger asChild>
                        <div
                          style={{
                            left: clipLeft,
                            width: clipWidth,
                            position: 'absolute',
                            top: 3,
                            height: TRACK_HEIGHT - 6,
                            backgroundColor: clip.color + 'cc',
                          }}
                          className={cn(
                            'rounded cursor-pointer select-none flex items-center px-1.5 overflow-hidden border transition-all duration-100',
                            selectedClipId === clip.id
                              ? 'border-white/60 ring-1 ring-white/30'
                              : 'border-transparent hover:border-white/20'
                          )}
                          onMouseDown={e => handleClipMouseDown(e, clip, track.id)}
                        >
                          <span
                            className="text-xs text-white/90 truncate font-medium"
                            style={{ fontSize: 10 }}
                          >
                            {clip.name}
                          </span>
                          {/* Keyframe diamonds */}
                          {clip.keyframes.map(kf => (
                            <div
                              key={kf.id}
                              style={{
                                left: timeToX(kf.time - clip.startTime),
                                position: 'absolute',
                                top: '50%',
                                transform: 'translate(-50%, -50%) rotate(45deg)',
                                width: 6,
                                height: 6,
                                backgroundColor: '#fff',
                                pointerEvents: 'none',
                              }}
                            />
                          ))}
                        </div>
                      </ContextMenuTrigger>
                      <ContextMenuContent className="glass-panel-strong border-border/50">
                        <ContextMenuItem
                          onClick={() => handleSplit(track.id, clip.id)}
                          className="gap-2 text-sm"
                        >
                          <Scissors className="w-3.5 h-3.5" /> Split at Playhead
                        </ContextMenuItem>
                        <ContextMenuItem
                          onClick={() => handleMerge(track.id, clip.id)}
                          className="gap-2 text-sm"
                        >
                          <Merge className="w-3.5 h-3.5" /> Merge with Next
                        </ContextMenuItem>
                        <ContextMenuItem
                          onClick={() => removeClip(track.id, clip.id)}
                          className="gap-2 text-sm text-destructive focus:text-destructive"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Delete Clip
                        </ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>
                  );
                })}

                {/* Transitions */}
                {transitions
                  .filter(tr => tr.trackId === track.id)
                  .map(tr => (
                    <div
                      key={tr.id}
                      style={{
                        left: timeToX(tr.startTime),
                        width: timeToX(tr.duration),
                        position: 'absolute',
                        top: 3,
                        height: TRACK_HEIGHT - 6,
                      }}
                      className="rounded bg-yellow-500/40 border border-yellow-500/60 flex items-center justify-center cursor-pointer"
                      onClick={() => selectTransition(tr.id)}
                    >
                      <span
                        className="text-xs text-yellow-200 truncate"
                        style={{ fontSize: 9 }}
                      >
                        {tr.type}
                      </span>
                    </div>
                  ))}

                {/* Drop highlight */}
                {dropTarget === track.id && (
                  <div className="absolute inset-0 border-2 border-primary/60 rounded pointer-events-none" />
                )}
              </div>
            ))}

            {/* Playhead line */}
            <div
              style={{
                left: timeToX(playheadPosition),
                position: 'absolute',
                top: RULER_HEIGHT,
                bottom: 0,
                width: 2,
                pointerEvents: 'none',
              }}
              className="bg-primary/70"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

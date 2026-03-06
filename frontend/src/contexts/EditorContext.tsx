import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

export type ClipType = 'video' | 'audio' | 'image' | 'text';

export interface Keyframe {
  id: string;
  time: number;
  property: 'opacity' | 'scaleX' | 'scaleY' | 'positionX' | 'positionY' | 'rotation';
  value: number;
}

export interface Effect {
  effectId: string;
  name: string;
  intensity: number;
  keyColor?: string;
  tolerance?: number;
  spillSuppression?: boolean;
}

export interface Transition {
  id: string;
  type: string;
  startTime: number;
  duration: number;
  fromClipId: string;
  toClipId: string;
  trackId: string;
}

export interface Clip {
  id: string;
  name: string;
  type: ClipType;
  startTime: number;
  duration: number;
  originalDuration: number;
  speed: number;
  opacity: number;
  scaleX: number;
  scaleY: number;
  positionX: number;
  positionY: number;
  rotation: number;
  effects: Effect[];
  keyframes: Keyframe[];
  color: string;
}

export interface Track {
  id: string;
  name: string;
  type: ClipType;
  clips: Clip[];
  volume: number;
  pan: number;
  muted: boolean;
  solo: boolean;
}

export interface EditorState {
  tracks: Track[];
  transitions: Transition[];
  selectedClipId: string | null;
  selectedTransitionId: string | null;
  playheadPosition: number;
  zoomLevel: number;
  isPlaying: boolean;
  autoSaveStatus: 'saved' | 'saving' | 'unsaved';
  projectTitle: string;
  projectFormat: 'youtube' | 'tiktok' | 'instagram';
}

interface EditorContextValue extends EditorState {
  addTrack: (type: ClipType) => void;
  removeTrack: (trackId: string) => void;
  addClip: (trackId: string, clip: Omit<Clip, 'id'>) => void;
  removeClip: (trackId: string, clipId: string) => void;
  updateClip: (trackId: string, clipId: string, updates: Partial<Clip>) => void;
  selectClip: (clipId: string | null) => void;
  selectTransition: (transitionId: string | null) => void;
  setPlayhead: (position: number) => void;
  setZoom: (zoom: number) => void;
  togglePlay: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  addTransition: (transition: Omit<Transition, 'id'>) => void;
  removeTransition: (transitionId: string) => void;
  updateTransition: (transitionId: string, updates: Partial<Transition>) => void;
  splitClip: (trackId: string, clipId: string) => void;
  mergeClips: (trackId: string, clipId1: string, clipId2: string) => void;
  setAutoSaveStatus: (status: 'saved' | 'saving' | 'unsaved') => void;
  setProjectTitle: (title: string) => void;
  getSelectedClip: () => Clip | null;
  getSelectedTrackId: () => string | null;
  updateTrackAudio: (trackId: string, updates: { volume?: number; pan?: number; muted?: boolean; solo?: boolean }) => void;
}

const EditorContext = createContext<EditorContextValue | null>(null);

const TRACK_COLORS: Record<ClipType, string> = {
  video: '#1e6ef5',
  audio: '#10b981',
  image: '#f59e0b',
  text: '#8b5cf6',
};

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

const DEFAULT_TRACKS: Track[] = [
  {
    id: 'track-v1',
    name: 'Video 1',
    type: 'video',
    clips: [
      {
        id: 'clip-1',
        name: 'Intro Clip',
        type: 'video',
        startTime: 0,
        duration: 5,
        originalDuration: 5,
        speed: 1,
        opacity: 100,
        scaleX: 100,
        scaleY: 100,
        positionX: 0,
        positionY: 0,
        rotation: 0,
        effects: [],
        keyframes: [],
        color: TRACK_COLORS.video,
      },
      {
        id: 'clip-2',
        name: 'Main Scene',
        type: 'video',
        startTime: 6,
        duration: 8,
        originalDuration: 8,
        speed: 1,
        opacity: 100,
        scaleX: 100,
        scaleY: 100,
        positionX: 0,
        positionY: 0,
        rotation: 0,
        effects: [],
        keyframes: [],
        color: TRACK_COLORS.video,
      },
    ],
    volume: 80,
    pan: 0,
    muted: false,
    solo: false,
  },
  {
    id: 'track-a1',
    name: 'Audio 1',
    type: 'audio',
    clips: [
      {
        id: 'clip-3',
        name: 'Background Music',
        type: 'audio',
        startTime: 0,
        duration: 14,
        originalDuration: 14,
        speed: 1,
        opacity: 100,
        scaleX: 100,
        scaleY: 100,
        positionX: 0,
        positionY: 0,
        rotation: 0,
        effects: [],
        keyframes: [],
        color: TRACK_COLORS.audio,
      },
    ],
    volume: 60,
    pan: 0,
    muted: false,
    solo: false,
  },
  {
    id: 'track-t1',
    name: 'Text 1',
    type: 'text',
    clips: [
      {
        id: 'clip-4',
        name: 'Title Text',
        type: 'text',
        startTime: 1,
        duration: 3,
        originalDuration: 3,
        speed: 1,
        opacity: 100,
        scaleX: 100,
        scaleY: 100,
        positionX: 0,
        positionY: 0,
        rotation: 0,
        effects: [],
        keyframes: [],
        color: TRACK_COLORS.text,
      },
    ],
    volume: 100,
    pan: 0,
    muted: false,
    solo: false,
  },
];

const INITIAL_STATE: EditorState = {
  tracks: DEFAULT_TRACKS,
  transitions: [],
  selectedClipId: null,
  selectedTransitionId: null,
  playheadPosition: 0,
  zoomLevel: 60,
  isPlaying: false,
  autoSaveStatus: 'saved',
  projectTitle: 'Untitled Project',
  projectFormat: 'youtube',
};

export function EditorProvider({
  children,
  initialTitle,
  initialFormat,
  onSave,
}: {
  children: React.ReactNode;
  initialTitle?: string;
  initialFormat?: 'youtube' | 'tiktok' | 'instagram';
  onSave?: (state: EditorState) => void;
}) {
  const [state, setState] = useState<EditorState>({
    ...INITIAL_STATE,
    projectTitle: initialTitle || INITIAL_STATE.projectTitle,
    projectFormat: initialFormat || INITIAL_STATE.projectFormat,
  });
  const [history, setHistory] = useState<EditorState[]>([INITIAL_STATE]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const onSaveRef = useRef(onSave);
  onSaveRef.current = onSave;

  const pushHistory = useCallback((newState: EditorState) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(newState);
      return newHistory;
    });
    setHistoryIndex(prev => prev + 1);
  }, [historyIndex]);

  const updateState = useCallback((updater: (prev: EditorState) => EditorState, pushToHistory = true) => {
    setState(prev => {
      const newState = updater(prev);
      if (pushToHistory) {
        setHistory(h => {
          const newHistory = h.slice(0, historyIndex + 1);
          newHistory.push(newState);
          return newHistory;
        });
        setHistoryIndex(i => i + 1);
      }
      return { ...newState, autoSaveStatus: 'unsaved' };
    });
  }, [historyIndex]);

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setState({ ...history[newIndex], autoSaveStatus: 'unsaved' });
    }
  }, [history, historyIndex]);

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setState({ ...history[newIndex], autoSaveStatus: 'unsaved' });
    }
  }, [history, historyIndex]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return;
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && !e.shiftKey) {
          e.preventDefault();
          undo();
        } else if (e.key === 'y' || (e.key === 'z' && e.shiftKey)) {
          e.preventDefault();
          redo();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (state.autoSaveStatus === 'unsaved' && onSaveRef.current) {
        setState(prev => ({ ...prev, autoSaveStatus: 'saving' }));
        onSaveRef.current(state);
        setTimeout(() => setState(prev => ({ ...prev, autoSaveStatus: 'saved' })), 1000);
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [state]);

  const addTrack = useCallback((type: ClipType) => {
    updateState(prev => ({
      ...prev,
      tracks: [
        ...prev.tracks,
        {
          id: `track-${generateId()}`,
          name: `${type.charAt(0).toUpperCase() + type.slice(1)} ${prev.tracks.filter(t => t.type === type).length + 1}`,
          type,
          clips: [],
          volume: 80,
          pan: 0,
          muted: false,
          solo: false,
        },
      ],
    }));
  }, [updateState]);

  const removeTrack = useCallback((trackId: string) => {
    updateState(prev => ({
      ...prev,
      tracks: prev.tracks.filter(t => t.id !== trackId),
    }));
  }, [updateState]);

  const addClip = useCallback((trackId: string, clip: Omit<Clip, 'id'>) => {
    updateState(prev => ({
      ...prev,
      tracks: prev.tracks.map(t =>
        t.id === trackId
          ? { ...t, clips: [...t.clips, { ...clip, id: `clip-${generateId()}` }] }
          : t
      ),
    }));
  }, [updateState]);

  const removeClip = useCallback((trackId: string, clipId: string) => {
    updateState(prev => ({
      ...prev,
      tracks: prev.tracks.map(t =>
        t.id === trackId
          ? { ...t, clips: t.clips.filter(c => c.id !== clipId) }
          : t
      ),
      selectedClipId: prev.selectedClipId === clipId ? null : prev.selectedClipId,
    }));
  }, [updateState]);

  const updateClip = useCallback((trackId: string, clipId: string, updates: Partial<Clip>) => {
    updateState(prev => ({
      ...prev,
      tracks: prev.tracks.map(t =>
        t.id === trackId
          ? { ...t, clips: t.clips.map(c => c.id === clipId ? { ...c, ...updates } : c) }
          : t
      ),
    }));
  }, [updateState]);

  const selectClip = useCallback((clipId: string | null) => {
    setState(prev => ({ ...prev, selectedClipId: clipId, selectedTransitionId: null }));
  }, []);

  const selectTransition = useCallback((transitionId: string | null) => {
    setState(prev => ({ ...prev, selectedTransitionId: transitionId, selectedClipId: null }));
  }, []);

  const setPlayhead = useCallback((position: number) => {
    setState(prev => ({ ...prev, playheadPosition: Math.max(0, position) }));
  }, []);

  const setZoom = useCallback((zoom: number) => {
    setState(prev => ({ ...prev, zoomLevel: Math.max(10, Math.min(200, zoom)) }));
  }, []);

  const togglePlay = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const addTransition = useCallback((transition: Omit<Transition, 'id'>) => {
    updateState(prev => ({
      ...prev,
      transitions: [...prev.transitions, { ...transition, id: `trans-${generateId()}` }],
    }));
  }, [updateState]);

  const removeTransition = useCallback((transitionId: string) => {
    updateState(prev => ({
      ...prev,
      transitions: prev.transitions.filter(t => t.id !== transitionId),
    }));
  }, [updateState]);

  const updateTransition = useCallback((transitionId: string, updates: Partial<Transition>) => {
    updateState(prev => ({
      ...prev,
      transitions: prev.transitions.map(t => t.id === transitionId ? { ...t, ...updates } : t),
    }));
  }, [updateState]);

  const splitClip = useCallback((trackId: string, clipId: string) => {
    updateState(prev => {
      const track = prev.tracks.find(t => t.id === trackId);
      if (!track) return prev;
      const clip = track.clips.find(c => c.id === clipId);
      if (!clip) return prev;
      const splitPoint = prev.playheadPosition;
      if (splitPoint <= clip.startTime || splitPoint >= clip.startTime + clip.duration) return prev;
      const firstDuration = splitPoint - clip.startTime;
      const secondDuration = clip.duration - firstDuration;
      const firstClip: Clip = { ...clip, duration: firstDuration, originalDuration: firstDuration };
      const secondClip: Clip = {
        ...clip,
        id: `clip-${generateId()}`,
        startTime: splitPoint,
        duration: secondDuration,
        originalDuration: secondDuration,
      };
      return {
        ...prev,
        tracks: prev.tracks.map(t =>
          t.id === trackId
            ? { ...t, clips: t.clips.map(c => c.id === clipId ? firstClip : c).concat([secondClip]) }
            : t
        ),
      };
    });
  }, [updateState]);

  const mergeClips = useCallback((trackId: string, clipId1: string, clipId2: string) => {
    updateState(prev => {
      const track = prev.tracks.find(t => t.id === trackId);
      if (!track) return prev;
      const clip1 = track.clips.find(c => c.id === clipId1);
      const clip2 = track.clips.find(c => c.id === clipId2);
      if (!clip1 || !clip2) return prev;
      const mergedClip: Clip = {
        ...clip1,
        duration: clip1.duration + clip2.duration,
        originalDuration: clip1.originalDuration + clip2.originalDuration,
        name: `${clip1.name} + ${clip2.name}`,
      };
      return {
        ...prev,
        tracks: prev.tracks.map(t =>
          t.id === trackId
            ? { ...t, clips: t.clips.filter(c => c.id !== clipId2).map(c => c.id === clipId1 ? mergedClip : c) }
            : t
        ),
      };
    });
  }, [updateState]);

  const setAutoSaveStatus = useCallback((status: 'saved' | 'saving' | 'unsaved') => {
    setState(prev => ({ ...prev, autoSaveStatus: status }));
  }, []);

  const setProjectTitle = useCallback((title: string) => {
    setState(prev => ({ ...prev, projectTitle: title }));
  }, []);

  const getSelectedClip = useCallback((): Clip | null => {
    if (!state.selectedClipId) return null;
    for (const track of state.tracks) {
      const clip = track.clips.find(c => c.id === state.selectedClipId);
      if (clip) return clip;
    }
    return null;
  }, [state.selectedClipId, state.tracks]);

  const getSelectedTrackId = useCallback((): string | null => {
    if (!state.selectedClipId) return null;
    for (const track of state.tracks) {
      if (track.clips.some(c => c.id === state.selectedClipId)) return track.id;
    }
    return null;
  }, [state.selectedClipId, state.tracks]);

  const updateTrackAudio = useCallback((trackId: string, updates: { volume?: number; pan?: number; muted?: boolean; solo?: boolean }) => {
    updateState(prev => ({
      ...prev,
      tracks: prev.tracks.map(t => t.id === trackId ? { ...t, ...updates } : t),
    }));
  }, [updateState]);

  const value: EditorContextValue = {
    ...state,
    addTrack,
    removeTrack,
    addClip,
    removeClip,
    updateClip,
    selectClip,
    selectTransition,
    setPlayhead,
    setZoom,
    togglePlay,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    addTransition,
    removeTransition,
    updateTransition,
    splitClip,
    mergeClips,
    setAutoSaveStatus,
    setProjectTitle,
    getSelectedClip,
    getSelectedTrackId,
    updateTrackAudio,
  };

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
}

export function useEditor() {
  const ctx = useContext(EditorContext);
  if (!ctx) throw new Error('useEditor must be used within EditorProvider');
  return ctx;
}

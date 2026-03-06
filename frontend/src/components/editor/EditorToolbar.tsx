import { useState } from 'react';
import { useEditor } from '../../contexts/EditorContext';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import ExportModal from './ExportModal';
import {
  Undo2, Redo2, Download, Share2, Save, CheckCircle2, Loader2,
  Users, Film
} from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const MOCK_COLLABORATORS = [
  { initials: 'JD', color: 'bg-blue-500' },
  { initials: 'AS', color: 'bg-purple-500' },
  { initials: 'MT', color: 'bg-green-500' },
];

interface EditorToolbarProps {
  projectId: string;
}

export default function EditorToolbar({ projectId }: EditorToolbarProps) {
  const { projectTitle, autoSaveStatus, undo, redo, canUndo, canRedo } = useEditor();
  const [exportOpen, setExportOpen] = useState(false);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/editor/${projectId}?share=true`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success('Link copied to clipboard');
    } catch {
      toast.error('Failed to copy link');
    }
  };

  return (
    <div className="h-12 flex items-center justify-between px-3 border-b border-border/50 bg-card/80 flex-shrink-0">
      {/* Left: Logo + Title */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 flex-shrink-0">
          <img
            src="/assets/generated/infinityedit-logo.dim_256x64.png"
            alt="InfinityEdit"
            className="h-6 w-auto"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <Film className="w-4 h-4 text-neon-blue hidden" />
        </div>
        <div className="w-px h-5 bg-border/50 flex-shrink-0" />
        <span className="text-sm font-medium text-foreground truncate max-w-[200px]">{projectTitle}</span>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          {autoSaveStatus === 'saving' ? (
            <><Loader2 className="w-3.5 h-3.5 text-muted-foreground animate-spin" /><span className="text-xs text-muted-foreground">Saving…</span></>
          ) : autoSaveStatus === 'saved' ? (
            <><CheckCircle2 className="w-3.5 h-3.5 text-green-400" /><span className="text-xs text-green-400">Saved</span></>
          ) : (
            <><Save className="w-3.5 h-3.5 text-muted-foreground" /><span className="text-xs text-muted-foreground">Unsaved</span></>
          )}
        </div>
      </div>

      {/* Center: Undo/Redo */}
      <div className="flex items-center gap-1">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={undo} disabled={!canUndo} className="h-8 w-8">
              <Undo2 className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Undo (Ctrl+Z)</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" onClick={redo} disabled={!canRedo} className="h-8 w-8">
              <Redo2 className="w-4 h-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Redo (Ctrl+Y)</TooltipContent>
        </Tooltip>
      </div>

      {/* Right: Collaborators + Share + Export */}
      <div className="flex items-center gap-2">
        {/* Simulated collaborators */}
        <div className="hidden sm:flex items-center gap-1">
          <div className="flex -space-x-1.5">
            {MOCK_COLLABORATORS.map(c => (
              <Tooltip key={c.initials}>
                <TooltipTrigger asChild>
                  <div className={cn('w-6 h-6 rounded-full border border-background flex items-center justify-center text-white text-xs font-bold cursor-default', c.color)}>
                    {c.initials}
                  </div>
                </TooltipTrigger>
                <TooltipContent>Simulated collaborator</TooltipContent>
              </Tooltip>
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1 hidden lg:block">
            <Users className="w-3 h-3 inline mr-0.5" />3 online
          </span>
        </div>

        <Button variant="outline" size="sm" onClick={handleShare} className="gap-1.5 h-8 text-xs border-border/60">
          <Share2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Share</span>
        </Button>

        <Button size="sm" onClick={() => setExportOpen(true)} className="gap-1.5 h-8 text-xs bg-primary hover:bg-primary/90 neon-glow-blue">
          <Download className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Export</span>
        </Button>
      </div>

      <ExportModal open={exportOpen} onClose={() => setExportOpen(false)} />
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCreateProject } from '../hooks/useQueries';
import { FormatPreset } from '../backend';
import { Youtube, Smartphone, Instagram, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface NewProjectModalProps {
  open: boolean;
  onClose: () => void;
}

const FORMAT_OPTIONS = [
  {
    value: FormatPreset.youtube,
    label: 'YouTube',
    description: '16:9 Landscape',
    icon: Youtube,
    color: 'text-red-400',
    bg: 'bg-red-500/10 border-red-500/30',
  },
  {
    value: FormatPreset.tiktok,
    label: 'TikTok',
    description: '9:16 Portrait',
    icon: Smartphone,
    color: 'text-pink-400',
    bg: 'bg-pink-500/10 border-pink-500/30',
  },
  {
    value: FormatPreset.instagram,
    label: 'Instagram',
    description: '1:1 Square',
    icon: Instagram,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/30',
  },
];

function generateId(): string {
  return `proj-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
}

export default function NewProjectModal({ open, onClose }: NewProjectModalProps) {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [format, setFormat] = useState<FormatPreset>(FormatPreset.youtube);
  const { mutate: createProject, isPending } = useCreateProject();

  const handleCreate = () => {
    if (!title.trim()) return;
    const id = generateId();
    const initialState = JSON.stringify({ tracks: [], transitions: [], version: 1 });
    createProject(
      { id, title: title.trim(), formatPreset: format, state: initialState },
      {
        onSuccess: () => {
          toast.success('Project created!');
          onClose();
          navigate({ to: '/editor/$projectId', params: { projectId: id } });
        },
        onError: () => {
          toast.error('Failed to create project');
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="glass-panel-strong border-border/50 max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl gradient-text flex items-center gap-2">
            <Plus className="w-5 h-5" /> New Project
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Choose a format and give your project a name.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-5 mt-2">
          <div className="space-y-2">
            <Label className="text-foreground font-medium">Project Title</Label>
            <Input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="My Awesome Video..."
              className="bg-input border-border/50 focus:border-primary/60"
              autoFocus
              onKeyDown={e => e.key === 'Enter' && handleCreate()}
            />
          </div>
          <div className="space-y-2">
            <Label className="text-foreground font-medium">Format</Label>
            <RadioGroup value={format} onValueChange={v => setFormat(v as FormatPreset)} className="grid grid-cols-3 gap-3">
              {FORMAT_OPTIONS.map(opt => (
                <label
                  key={opt.value}
                  className={cn(
                    'flex flex-col items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all duration-200',
                    format === opt.value
                      ? `${opt.bg} border-opacity-80 scale-[1.02]`
                      : 'border-border/50 hover:border-border bg-card/50'
                  )}
                >
                  <RadioGroupItem value={opt.value} className="sr-only" />
                  <opt.icon className={cn('w-6 h-6', opt.color)} />
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{opt.label}</div>
                    <div className="text-xs text-muted-foreground">{opt.description}</div>
                  </div>
                </label>
              ))}
            </RadioGroup>
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="flex-1">Cancel</Button>
            <Button
              onClick={handleCreate}
              disabled={!title.trim() || isPending}
              className="flex-1 bg-primary hover:bg-primary/90 neon-glow-blue font-medium"
            >
              {isPending ? 'Creating...' : 'Create Project'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

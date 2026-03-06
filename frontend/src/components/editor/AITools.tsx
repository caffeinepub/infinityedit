import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { Captions, UserX, Mic, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AITool {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  buttonLabel: string;
  successMessage: string;
  color: string;
  bg: string;
}

const AI_TOOLS: AITool[] = [
  {
    id: 'subtitles',
    name: 'Auto Subtitles',
    description: 'Automatically generate subtitles from speech in your video.',
    icon: Captions,
    buttonLabel: 'Generate',
    successMessage: 'Subtitles generated!',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    id: 'bg-remover',
    name: 'Background Remover',
    description: 'Remove video background with AI — no green screen needed.',
    icon: UserX,
    buttonLabel: 'Remove Background',
    successMessage: 'Background removed!',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    id: 'voiceover',
    name: 'AI Voiceover',
    description: 'Generate a natural AI voiceover from your script text.',
    icon: Mic,
    buttonLabel: 'Generate Voiceover',
    successMessage: 'Voiceover added!',
    color: 'text-green-400',
    bg: 'bg-green-500/10 border-green-500/20',
  },
];

export default function AITools() {
  const [processing, setProcessing] = useState<Record<string, number | 'done'>>({});

  const handleProcess = (tool: AITool) => {
    if (processing[tool.id] !== undefined) return;
    setProcessing(prev => ({ ...prev, [tool.id]: 0 }));

    const interval = setInterval(() => {
      setProcessing(prev => {
        const current = prev[tool.id];
        if (typeof current !== 'number') return prev;
        const next = current + Math.random() * 15 + 5;
        if (next >= 100) {
          clearInterval(interval);
          toast.success(tool.successMessage);
          return { ...prev, [tool.id]: 'done' };
        }
        return { ...prev, [tool.id]: Math.min(99, next) };
      });
    }, 200);
  };

  return (
    <div className="p-3 space-y-3">
      <p className="text-xs text-muted-foreground">AI-powered tools to enhance your video.</p>
      {AI_TOOLS.map(tool => {
        const state = processing[tool.id];
        const isProcessing = typeof state === 'number';
        const isDone = state === 'done';

        return (
          <div key={tool.id} className={cn('p-3 rounded-lg border space-y-3', tool.bg)}>
            <div className="flex items-start gap-3">
              <div className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', tool.bg)}>
                <tool.icon className={cn('w-5 h-5', tool.color)} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground">{tool.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{tool.description}</div>
              </div>
            </div>

            {isProcessing && (
              <div className="space-y-1">
                <Progress value={state as number} className="h-1.5" />
                <p className="text-xs text-muted-foreground">Processing… {Math.round(state as number)}%</p>
              </div>
            )}

            {isDone ? (
              <div className="flex items-center gap-2 text-xs text-green-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Complete!</span>
                <button
                  onClick={() => setProcessing(prev => { const n = { ...prev }; delete n[tool.id]; return n; })}
                  className="ml-auto text-muted-foreground hover:text-foreground transition-colors"
                >
                  Reset
                </button>
              </div>
            ) : (
              <Button
                size="sm"
                variant="outline"
                className={cn('w-full h-7 text-xs border-border/50 hover:border-primary/50 gap-1.5', isProcessing && 'opacity-60')}
                onClick={() => handleProcess(tool)}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <><Loader2 className="w-3 h-3 animate-spin" /> Processing…</>
                ) : (
                  tool.buttonLabel
                )}
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

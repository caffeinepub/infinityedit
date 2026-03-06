import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Download, CheckCircle2, X } from 'lucide-react';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
}

type ExportState = 'settings' | 'exporting' | 'done';

export default function ExportModal({ open, onClose }: ExportModalProps) {
  const [resolution, setResolution] = useState('1080p');
  const [format, setFormat] = useState('mp4');
  const [quality, setQuality] = useState('high');
  const [exportState, setExportState] = useState<ExportState>('settings');
  const [progress, setProgress] = useState(0);

  const handleExport = () => {
    setExportState('exporting');
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 8 + 3;
        if (next >= 100) {
          clearInterval(interval);
          setExportState('done');
          return 100;
        }
        return next;
      });
    }, 150);
  };

  const handleClose = () => {
    setExportState('settings');
    setProgress(0);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="glass-panel-strong border-border/50 max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl gradient-text flex items-center gap-2">
            <Download className="w-5 h-5" /> Export Video
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {exportState === 'settings' && 'Configure your export settings.'}
            {exportState === 'exporting' && 'Exporting your video…'}
            {exportState === 'done' && 'Your video is ready!'}
          </DialogDescription>
        </DialogHeader>

        {exportState === 'settings' && (
          <div className="space-y-4 mt-2">
            <div className="space-y-2">
              <Label className="text-foreground font-medium">Resolution</Label>
              <Select value={resolution} onValueChange={setResolution}>
                <SelectTrigger className="bg-input border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-panel-strong border-border/50">
                  <SelectItem value="720p">720p HD</SelectItem>
                  <SelectItem value="1080p">1080p Full HD</SelectItem>
                  <SelectItem value="4k">4K Ultra HD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-foreground font-medium">Format</Label>
              <Select value={format} onValueChange={setFormat}>
                <SelectTrigger className="bg-input border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-panel-strong border-border/50">
                  <SelectItem value="mp4">MP4</SelectItem>
                  <SelectItem value="mov">MOV</SelectItem>
                  <SelectItem value="webm">WebM</SelectItem>
                  <SelectItem value="gif">GIF</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-foreground font-medium">Quality</Label>
              <Select value={quality} onValueChange={setQuality}>
                <SelectTrigger className="bg-input border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="glass-panel-strong border-border/50">
                  <SelectItem value="low">Low (faster)</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High (recommended)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={handleClose} className="flex-1">Cancel</Button>
              <Button onClick={handleExport} className="flex-1 bg-primary hover:bg-primary/90 neon-glow-blue font-medium gap-2">
                <Download className="w-4 h-4" /> Start Export
              </Button>
            </div>
          </div>
        )}

        {exportState === 'exporting' && (
          <div className="space-y-4 mt-4 py-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Rendering {resolution} {format.toUpperCase()}…</span>
                <span className="text-foreground font-medium">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            <p className="text-xs text-muted-foreground text-center">Please wait while your video is being processed…</p>
          </div>
        )}

        {exportState === 'done' && (
          <div className="space-y-4 mt-4 text-center py-4">
            <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto" />
            <div>
              <h3 className="font-display font-semibold text-foreground mb-1">Export Complete!</h3>
              <p className="text-sm text-muted-foreground">
                Your {resolution} {format.toUpperCase()} video is ready.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={handleClose} className="flex-1 gap-2">
                <X className="w-4 h-4" /> Close
              </Button>
              <Button className="flex-1 gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-medium">
                <Download className="w-4 h-4" /> Download
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

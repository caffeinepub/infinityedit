import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import ProtectedRoute from '../components/ProtectedRoute';
import NewProjectModal from '../components/NewProjectModal';
import { useGetProjects, useDeleteProject, useGetCallerUserProfile } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import GlassPanel from '../components/GlassPanel';
import {
  Plus, Film, Clock, Trash2, ExternalLink, Youtube, Smartphone, Instagram,
  HardDrive, FolderOpen, Sparkles, LayoutTemplate
} from 'lucide-react';
import { FormatPreset, type Project } from '../backend';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const FORMAT_ICONS: Record<string, React.ElementType> = {
  [FormatPreset.youtube]: Youtube,
  [FormatPreset.tiktok]: Smartphone,
  [FormatPreset.instagram]: Instagram,
};

const FORMAT_LABELS: Record<string, string> = {
  [FormatPreset.youtube]: 'YouTube 16:9',
  [FormatPreset.tiktok]: 'TikTok 9:16',
  [FormatPreset.instagram]: 'Instagram 1:1',
};

const TEMPLATES = [
  { format: FormatPreset.youtube, label: 'YouTube', desc: '16:9 Landscape', icon: Youtube, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30' },
  { format: FormatPreset.tiktok, label: 'TikTok', desc: '9:16 Portrait', icon: Smartphone, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/30' },
  { format: FormatPreset.instagram, label: 'Instagram', desc: '1:1 Square', icon: Instagram, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
];

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function ProjectCard({ project, onDelete }: { project: Project; onDelete: (id: string) => void }) {
  const navigate = useNavigate();
  const FormatIcon = FORMAT_ICONS[project.formatPreset] || Film;

  return (
    <GlassPanel className="group hover:border-primary/40 transition-all duration-200 cursor-pointer p-0 overflow-hidden">
      <div
        className="aspect-video bg-gradient-to-br from-card to-background flex items-center justify-center relative overflow-hidden"
        onClick={() => navigate({ to: '/editor/$projectId', params: { projectId: project.id } })}
      >
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'linear-gradient(oklch(0.72 0.2 240 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.2 240 / 0.3) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
        <Film className="w-12 h-12 text-muted-foreground/40" />
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="bg-primary/90 rounded-full p-3">
              <ExternalLink className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-foreground truncate">{project.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <FormatIcon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
              <span className="text-xs text-muted-foreground">{FORMAT_LABELS[project.formatPreset]}</span>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(project.id); }}
            className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-1.5 mt-3 text-xs text-muted-foreground">
          <Clock className="w-3.5 h-3.5" />
          <span>Edited {formatDate(project.updatedAt)}</span>
        </div>
      </div>
    </GlassPanel>
  );
}

function DashboardContent() {
  const navigate = useNavigate();
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const { data: projects, isLoading } = useGetProjects();
  const { data: userProfile } = useGetCallerUserProfile();
  const { mutate: deleteProject } = useDeleteProject();

  const handleDelete = (id: string) => {
    deleteProject(id, {
      onSuccess: () => toast.success('Project deleted'),
      onError: () => toast.error('Failed to delete project'),
    });
  };

  const handleTemplateCreate = (format: FormatPreset) => {
    setNewProjectOpen(true);
  };

  return (
    <div className="min-h-screen pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold text-foreground">
              Welcome back, <span className="gradient-text">{userProfile?.name || 'Creator'}</span>
            </h1>
            <p className="text-muted-foreground mt-1">Manage your projects and start creating.</p>
          </div>
          <Button
            onClick={() => setNewProjectOpen(true)}
            className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-medium self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            New Project
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Recent Projects */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <FolderOpen className="w-5 h-5 text-neon-blue" />
                <h2 className="font-display text-xl font-semibold text-foreground">Recent Projects</h2>
              </div>
              {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="rounded-lg overflow-hidden border border-border/50">
                      <Skeleton className="aspect-video" />
                      <div className="p-4 space-y-2">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-3 w-1/2" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : projects && projects.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {projects.map(project => (
                    <ProjectCard key={project.id} project={project} onDelete={handleDelete} />
                  ))}
                </div>
              ) : (
                <GlassPanel className="text-center py-12">
                  <Film className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
                  <h3 className="font-display font-semibold text-foreground mb-2">No projects yet</h3>
                  <p className="text-muted-foreground text-sm mb-4">Create your first project to get started.</p>
                  <Button onClick={() => setNewProjectOpen(true)} className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue">
                    <Plus className="w-4 h-4" /> Create Project
                  </Button>
                </GlassPanel>
              )}
            </div>

            {/* Templates */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <LayoutTemplate className="w-5 h-5 text-neon-purple" />
                <h2 className="font-display text-xl font-semibold text-foreground">Quick Start Templates</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {TEMPLATES.map(template => (
                  <GlassPanel
                    key={template.format}
                    className={cn('border cursor-pointer hover:scale-[1.02] transition-transform duration-200', template.bg)}
                    onClick={() => setNewProjectOpen(true)}
                  >
                    <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center mb-3', template.bg)}>
                      <template.icon className={cn('w-5 h-5', template.color)} />
                    </div>
                    <h3 className="font-display font-semibold text-foreground mb-1">{template.label}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{template.desc}</p>
                    <Button size="sm" variant="outline" className="w-full text-xs border-border/50 hover:border-primary/50">
                      <Plus className="w-3 h-3 mr-1" /> Create
                    </Button>
                  </GlassPanel>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Storage */}
            <GlassPanel>
              <div className="flex items-center gap-2 mb-4">
                <HardDrive className="w-4 h-4 text-neon-blue" />
                <h3 className="font-display font-semibold text-foreground text-sm">Cloud Storage</h3>
              </div>
              <Progress value={45} className="h-2 mb-2" />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>4.5 GB used</span>
                <span>10 GB total</span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">45% of storage used</p>
            </GlassPanel>

            {/* Quick Stats */}
            <GlassPanel>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-neon-purple" />
                <h3 className="font-display font-semibold text-foreground text-sm">Quick Stats</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Projects</span>
                  <span className="font-medium text-foreground">{projects?.length || 0}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Plan</span>
                  <span className="font-medium text-neon-blue">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Exports</span>
                  <span className="font-medium text-foreground">∞</span>
                </div>
              </div>
            </GlassPanel>
          </div>
        </div>
      </div>

      <NewProjectModal open={newProjectOpen} onClose={() => setNewProjectOpen(false)} />
    </div>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

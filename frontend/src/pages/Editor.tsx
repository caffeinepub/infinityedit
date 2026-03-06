import { useParams } from '@tanstack/react-router';
import ProtectedRoute from '../components/ProtectedRoute';
import { EditorProvider } from '../contexts/EditorContext';
import EditorToolbar from '../components/editor/EditorToolbar';
import PreviewWindow from '../components/editor/PreviewWindow';
import ToolsPanel from '../components/editor/ToolsPanel';
import PropertiesPanel from '../components/editor/PropertiesPanel';
import TimelinePanel from '../components/editor/TimelinePanel';
import { useGetProject, useUpdateProject } from '../hooks/useQueries';
import { type EditorState } from '../contexts/EditorContext';
import { FormatPreset } from '../backend';
import { Skeleton } from '@/components/ui/skeleton';

function EditorContent({ projectId }: { projectId: string }) {
  const { data: project, isLoading, error } = useGetProject(projectId);
  const { mutate: updateProject } = useUpdateProject();

  const handleSave = (state: EditorState) => {
    if (!project) return;
    updateProject({
      id: projectId,
      title: state.projectTitle,
      formatPreset: (state.projectFormat as FormatPreset) || FormatPreset.youtube,
      state: JSON.stringify({ tracks: state.tracks, transitions: state.transitions }),
    });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <Skeleton className="h-12 w-full" />
        <div className="flex flex-1 gap-0">
          <Skeleton className="w-64 h-full" />
          <Skeleton className="flex-1 h-full" />
          <Skeleton className="w-64 h-full" />
        </div>
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-center">
          <p className="text-destructive text-lg font-medium mb-2">Project not found</p>
          <p className="text-muted-foreground text-sm">
            This project may have been deleted or you don't have access.
          </p>
        </div>
      </div>
    );
  }

  const formatMap: Record<string, 'youtube' | 'tiktok' | 'instagram'> = {
    youtube: 'youtube',
    tiktok: 'tiktok',
    instagram: 'instagram',
  };

  return (
    <EditorProvider
      initialTitle={project.title}
      initialFormat={formatMap[project.formatPreset] || 'youtube'}
      onSave={handleSave}
    >
      <div className="flex flex-col h-screen overflow-hidden bg-background">
        {/* Top Toolbar */}
        <EditorToolbar projectId={projectId} />

        {/* Main Editor Area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Tools Panel */}
          <div className="w-64 flex-shrink-0 border-r border-border/50 overflow-hidden">
            <ToolsPanel />
          </div>

          {/* Center Preview */}
          <div className="flex-1 overflow-hidden flex flex-col">
            <PreviewWindow />
          </div>

          {/* Right Properties Panel */}
          <div className="w-72 flex-shrink-0 border-l border-border/50 overflow-hidden">
            <PropertiesPanel />
          </div>
        </div>

        {/* Bottom Timeline */}
        <div className="h-52 flex-shrink-0 border-t border-border/50">
          <TimelinePanel />
        </div>
      </div>
    </EditorProvider>
  );
}

export default function Editor() {
  // Use the full route path as registered in the router tree
  const { projectId } = useParams({ from: '/editor-layout/editor/$projectId' });

  return (
    <ProtectedRoute>
      <EditorContent projectId={projectId} />
    </ProtectedRoute>
  );
}

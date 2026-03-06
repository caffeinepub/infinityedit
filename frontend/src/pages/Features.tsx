import GlassPanel from '../components/GlassPanel';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import {
  Layers, Zap, Film, Music, Sparkles, Users, Download, Scissors,
  Wand2, Clock, Eye, Palette, Mic, Type, Image, Play, ArrowRight
} from 'lucide-react';

const FEATURES = [
  {
    icon: Layers,
    title: 'Unlimited Layers',
    description: 'Stack unlimited video, audio, image, and text tracks. No restrictions on complexity or creativity.',
    color: 'text-neon-blue',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: Film,
    title: 'Multi-Track Timeline',
    description: 'Professional drag-and-drop timeline with zoom controls, playhead scrubbing, and track management.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: Palette,
    title: 'Video Effects Library',
    description: 'Blur, glitch, cinematic LUTs, color grading, vignette, sharpen, and noise effects with intensity control.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: Zap,
    title: 'Transition Effects',
    description: 'Fade, dissolve, wipe, zoom, glitch cut, slide, and 8+ transitions draggable onto cut points.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10 border-yellow-500/20',
  },
  {
    icon: Sparkles,
    title: 'AI Tools',
    description: 'Auto subtitles from speech, AI background removal, and AI voiceover generation from text.',
    color: 'text-neon-purple',
    bg: 'bg-purple-500/10 border-purple-500/20',
  },
  {
    icon: Users,
    title: 'Real-Time Collaboration',
    description: 'Share projects with your team, see live presence indicators, and edit together seamlessly.',
    color: 'text-green-400',
    bg: 'bg-green-500/10 border-green-500/20',
  },
  {
    icon: Download,
    title: '4K Export Options',
    description: 'Export in 720p, 1080p, or 4K in MP4, MOV, WebM, or GIF format with quality controls.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: Scissors,
    title: 'Advanced Editing',
    description: 'Trim, split, and merge clips with precision. Drag edges to trim, split at playhead, merge adjacent clips.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10 border-orange-500/20',
  },
  {
    icon: Wand2,
    title: 'Keyframe Animation',
    description: 'Animate opacity, scale, position, and rotation with keyframe markers on the timeline.',
    color: 'text-pink-400',
    bg: 'bg-pink-500/10 border-pink-500/20',
  },
  {
    icon: Music,
    title: 'Audio Mixer',
    description: 'Per-track volume, pan, mute, and solo controls with waveform visualization and master fader.',
    color: 'text-green-400',
    bg: 'bg-green-500/10 border-green-500/20',
  },
  {
    icon: Clock,
    title: 'Speed Control',
    description: 'Slow motion (0.1x) to time-lapse (8x) speed control that proportionally resizes clips on the timeline.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: Eye,
    title: 'Green Screen (Chroma Key)',
    description: 'Remove any background color with adjustable tolerance and spill suppression controls.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
  },
];

const WORKFLOW_STEPS = [
  { step: '01', title: 'Create a Project', desc: 'Choose YouTube, TikTok, or Instagram format and name your project.' },
  { step: '02', title: 'Add Media', desc: 'Upload videos, audio, images, and text to your unlimited timeline tracks.' },
  { step: '03', title: 'Edit & Enhance', desc: 'Apply effects, transitions, keyframes, and AI tools to perfect your edit.' },
  { step: '04', title: 'Export & Share', desc: 'Export in 4K and share your finished video with the world.' },
];

export default function Features() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section
        className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/features-bg-texture.dim_1920x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'repeat-x',
        }}
      >
        <div className="absolute inset-0 bg-background/85" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-primary/30 text-sm text-neon-blue mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Full Feature Set</span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold mb-6">
            <span className="gradient-text">Powerful Features</span>
            <br />
            <span className="text-foreground">for Every Creator</span>
          </h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
            Everything you need to create professional-quality videos, from simple cuts to complex multi-layer productions.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(feature => (
            <GlassPanel key={feature.title} className={`border ${feature.bg} hover:scale-[1.01] transition-transform duration-200`}>
              <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-4 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* Workflow */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold gradient-text mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">From idea to finished video in four simple steps.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={step.step} className="relative">
                {i < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-primary/40 to-transparent z-10" />
                )}
                <GlassPanel className="text-center">
                  <div className="font-display text-3xl font-bold gradient-text mb-3">{step.step}</div>
                  <h3 className="font-display font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.desc}</p>
                </GlassPanel>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
        <h2 className="font-display text-4xl font-bold mb-4">
          Ready to <span className="gradient-text">Get Started?</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-8">
          All these features are available for free. No credit card required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/dashboard">
            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-semibold px-8">
              <Play className="w-5 h-5" /> Start Editing Free
            </Button>
          </Link>
          <Link to="/pricing">
            <Button size="lg" variant="outline" className="gap-2 border-border/60 font-semibold px-8">
              View Pricing <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

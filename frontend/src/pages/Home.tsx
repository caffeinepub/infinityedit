import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import GlassPanel from '../components/GlassPanel';
import {
  Layers, Zap, Users, Download, Play, Sparkles, Film, Music, Type, Image,
  ChevronRight, Star, ArrowRight
} from 'lucide-react';

const FEATURES = [
  {
    icon: Layers,
    title: 'Unlimited Layers',
    description: 'Stack as many video, audio, image, and text layers as your project demands — no artificial limits.',
    color: 'text-neon-blue',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Tools',
    description: 'Auto subtitles, background removal, and AI voiceover generation built right into your workflow.',
    color: 'text-neon-purple',
  },
  {
    icon: Users,
    title: 'Real-Time Collaboration',
    description: 'Invite your team and edit together in real time with live presence indicators and shared timelines.',
    color: 'text-neon-cyan',
  },
  {
    icon: Download,
    title: '4K Export',
    description: 'Export in stunning 4K resolution across MP4, MOV, WebM, and GIF formats with one click.',
    color: 'text-yellow-400',
  },
];

const STATS = [
  { value: '∞', label: 'Layers' },
  { value: '4K', label: 'Export Quality' },
  { value: '50+', label: 'Effects & Transitions' },
  { value: '3', label: 'AI Tools' },
];

export default function Home() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/80" />
        <div
          className="absolute inset-0 animate-gradient-shift"
          style={{
            background: 'linear-gradient(135deg, oklch(0.65 0.22 250 / 0.15) 0%, transparent 50%, oklch(0.6 0.22 295 / 0.15) 100%)',
            backgroundSize: '200% 200%',
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'linear-gradient(oklch(0.72 0.2 240 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.72 0.2 240 / 0.3) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-primary/30 text-sm text-neon-blue mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4" />
            <span>Professional Video Editing, Reimagined</span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-in">
            <span className="gradient-text">InfinityEdit</span>
            <br />
            <span className="text-foreground">Edit Without Limits</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in">
            A professional-grade video editing platform with unlimited layers, AI-powered tools,
            real-time collaboration, and 4K export — all in your browser.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link to="/dashboard">
              <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-semibold px-8 text-base">
                <Play className="w-5 h-5" />
                Start Editing Free
              </Button>
            </Link>
            <Link to="/features">
              <Button size="lg" variant="outline" className="gap-2 border-border/60 hover:border-primary/50 font-semibold px-8 text-base">
                Explore Features
                <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 max-w-2xl mx-auto">
            {STATS.map(stat => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-3xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-primary/60 animate-pulse-neon" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold gradient-text mb-4">Everything You Need</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional tools that were once exclusive to desktop software, now available in your browser.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map(feature => (
            <GlassPanel key={feature.title} className="hover:scale-[1.02] transition-transform duration-200">
              <div className={`w-12 h-12 rounded-xl bg-card/80 border border-border/50 flex items-center justify-center mb-4 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* Editor Preview Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-sm text-neon-blue mb-4">
                <Film className="w-4 h-4" />
                <span>Professional Timeline</span>
              </div>
              <h2 className="font-display text-4xl font-bold text-foreground mb-4">
                Multi-Track Timeline<br />
                <span className="gradient-text">Built for Pros</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Drag, drop, trim, split, and merge clips across unlimited tracks. Add keyframe animations,
                apply effects, and control every detail of your edit.
              </p>
              <ul className="space-y-3 mb-8">
                {['Unlimited video, audio, image & text tracks', 'Drag-and-drop clip editing', 'Keyframe animation support', 'Real-time preview'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/dashboard">
                <Button className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-medium">
                  Try the Editor <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <GlassPanel className="p-0 overflow-hidden" neonAccent="blue">
                <div className="bg-card/80 p-3 border-b border-border/50 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <span className="text-xs text-muted-foreground ml-2">InfinityEdit — Timeline Editor</span>
                </div>
                <div className="p-4 space-y-2">
                  {[
                    { label: 'Video 1', color: 'bg-blue-500/70', width: '75%' },
                    { label: 'Audio 1', color: 'bg-green-500/70', width: '90%' },
                    { label: 'Text 1', color: 'bg-purple-500/70', width: '40%' },
                    { label: 'Image 1', color: 'bg-yellow-500/70', width: '30%' },
                  ].map(track => (
                    <div key={track.label} className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-14 flex-shrink-0">{track.label}</span>
                      <div className="flex-1 h-8 bg-card/60 rounded overflow-hidden">
                        <div className={`h-full ${track.color} rounded flex items-center px-2`} style={{ width: track.width }}>
                          <span className="text-xs text-white/80 truncate">{track.label} Clip</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassPanel>
            </div>
          </div>
        </div>
      </section>

      {/* Media Types Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Every Media Type, <span className="gradient-text">One Platform</span>
          </h2>
          <p className="text-muted-foreground text-lg">Mix and match any combination of media on your timeline.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { icon: Film, label: 'Video', desc: 'MP4, MOV, WebM', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
            { icon: Music, label: 'Audio', desc: 'MP3, WAV, AAC', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30' },
            { icon: Image, label: 'Images', desc: 'PNG, JPG, SVG', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' },
            { icon: Type, label: 'Text', desc: 'Animated titles', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
          ].map(item => (
            <GlassPanel key={item.label} className={`text-center border ${item.bg}`}>
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mx-auto mb-3 ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">{item.label}</h3>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </GlassPanel>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-card/30">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold mb-4">
            Ready to <span className="gradient-text">Edit Without Limits?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Join thousands of creators using InfinityEdit to produce professional-quality videos.
          </p>
          <Link to="/dashboard">
            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-semibold px-10 text-base">
              <Play className="w-5 h-5" />
              Start Editing for Free
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

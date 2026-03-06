import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import GlassPanel from '../components/GlassPanel';
import { HelpCircle, BookOpen, Keyboard, MessageSquare, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const FAQ_ITEMS = [
  {
    q: 'How do I create a new project?',
    a: "Log in to your account, go to the Dashboard, and click the \"New Project\" button. Choose a format (YouTube, TikTok, or Instagram) and give your project a name. You'll be taken directly to the editor.",
  },
  {
    q: 'How do I add effects to my clips?',
    a: 'In the editor, select a clip on the timeline by clicking it. Then open the "Effects" tab in the left panel. Browse the effects library and click "Apply" to add an effect. Adjust the intensity using the slider in the Properties panel on the right.',
  },
  {
    q: 'How do I export my video?',
    a: 'Click the "Export" button in the top toolbar of the editor. Choose your desired resolution (720p, 1080p, or 4K), format (MP4, MOV, WebM, GIF), and quality setting. Click "Start Export" and wait for the process to complete.',
  },
  {
    q: 'What video formats are supported for export?',
    a: 'InfinityEdit supports exporting to MP4, MOV, WebM, and GIF formats. For import, you can work with video, audio, image, and text layers on your timeline.',
  },
  {
    q: 'Can I collaborate with others on a project?',
    a: "Yes! Use the \"Share Project\" button in the editor toolbar to copy a shareable link. Collaborators can join your project and you'll see their presence indicators in the editor header.",
  },
  {
    q: 'How do I use keyframe animation?',
    a: 'Select a clip on the timeline, then look at the Properties panel on the right. Click the "Keyframes" tab to see animatable properties (opacity, scale, position, rotation). Move the playhead to a specific time and click "Add Keyframe" next to any property to create an animation point.',
  },
  {
    q: 'How does the speed control work?',
    a: 'Select a video or audio clip, then find the "Speed" section in the Properties panel. Use the slider or type a value between 0.1x (slow motion) and 8x (time-lapse). The clip will visually resize on the timeline to reflect the new duration.',
  },
  {
    q: 'What is Chroma Key (Green Screen)?',
    a: 'Chroma Key removes a specific color from your video, typically green. Apply it from the Effects panel, then in Properties you can pick the key color, adjust tolerance (how much color variation to remove), and toggle spill suppression to clean up edges.',
  },
];

const GETTING_STARTED = [
  { step: 1, title: 'Create a Project', desc: 'Log in and click "New Project" on the Dashboard. Choose your format and name your project.' },
  { step: 2, title: 'Add Media to Timeline', desc: 'Use the Media tab in the left panel to add video, audio, image, and text tracks to your timeline.' },
  { step: 3, title: 'Apply Effects & Transitions', desc: 'Browse the Effects and Transitions tabs. Click to apply effects to selected clips, or drag transitions between clips.' },
  { step: 4, title: 'Adjust Properties & Keyframes', desc: 'Select any clip to see its properties on the right. Add keyframes for animation, adjust speed, and apply chroma key.' },
  { step: 5, title: 'Export Your Video', desc: 'Click Export in the toolbar, choose your settings, and download your finished video.' },
];

const SHORTCUTS = [
  { keys: 'Ctrl + Z', action: 'Undo' },
  { keys: 'Ctrl + Y', action: 'Redo' },
  { keys: 'Ctrl + Shift + Z', action: 'Redo (alternate)' },
  { keys: 'Space', action: 'Play / Pause' },
  { keys: 'S', action: 'Split Clip at Playhead' },
  { keys: 'Delete', action: 'Remove Selected Clip' },
  { keys: 'Ctrl + +', action: 'Zoom In Timeline' },
  { keys: 'Ctrl + -', action: 'Zoom Out Timeline' },
  { keys: 'Ctrl + S', action: 'Save Project' },
  { keys: 'E', action: 'Open Export Modal' },
  { keys: 'Ctrl + Shift + A', action: 'Add New Track' },
  { keys: 'Escape', action: 'Deselect / Close Modal' },
];

export default function Help() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }
    setSubmitted(true);
    toast.success('Thank you for your feedback!');
  };

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-primary/30 text-sm text-neon-blue mb-6">
            <HelpCircle className="w-4 h-4" />
            <span>Help & Support</span>
          </div>
          <h1 className="font-display text-5xl font-bold mb-4">
            <span className="gradient-text">How Can We Help?</span>
          </h1>
          <p className="text-muted-foreground text-xl">
            Find answers, learn the platform, and get in touch with our team.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 space-y-16">
        {/* Getting Started */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-neon-blue" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Getting Started</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {GETTING_STARTED.map(item => (
              <GlassPanel key={item.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center mx-auto mb-3">
                  <span className="font-display font-bold text-neon-blue text-sm">{item.step}</span>
                </div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
              <HelpCircle className="w-5 h-5 text-neon-purple" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Frequently Asked Questions</h2>
          </div>
          <GlassPanel className="p-0 overflow-hidden">
            <Accordion type="single" collapsible className="divide-y divide-border/50">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="px-6 border-none">
                  <AccordionTrigger className="text-left font-medium text-foreground hover:text-neon-blue transition-colors py-5">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </GlassPanel>
        </section>

        {/* Keyboard Shortcuts */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
              <Keyboard className="w-5 h-5 text-neon-cyan" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Keyboard Shortcuts</h2>
          </div>
          <GlassPanel className="p-0 overflow-hidden">
            <div className="divide-y divide-border/50">
              {SHORTCUTS.map(shortcut => (
                <div key={shortcut.keys} className="flex items-center justify-between px-6 py-3 hover:bg-accent/30 transition-colors">
                  <span className="text-muted-foreground text-sm">{shortcut.action}</span>
                  <kbd className="px-3 py-1 rounded-md bg-card border border-border/60 text-xs font-mono text-neon-blue font-medium">
                    {shortcut.keys}
                  </kbd>
                </div>
              ))}
            </div>
          </GlassPanel>
        </section>

        {/* Contact Form */}
        <section>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-green-400" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">Contact & Feedback</h2>
          </div>
          <div className="max-w-2xl">
            {submitted ? (
              <GlassPanel className="text-center py-12">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">Message Sent!</h3>
                <p className="text-muted-foreground">Thank you for your feedback. We'll get back to you soon.</p>
                <Button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', message: '' }); }}
                  variant="outline"
                  className="mt-4"
                >
                  Send Another Message
                </Button>
              </GlassPanel>
            ) : (
              <GlassPanel>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground">Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                        className="bg-input border-border/50 focus:border-primary/60"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                        placeholder="your@email.com"
                        className="bg-input border-border/50 focus:border-primary/60"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-foreground">Message</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      placeholder="Tell us how we can help..."
                      rows={5}
                      className="bg-input border-border/50 focus:border-primary/60 resize-none"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 neon-glow-blue font-medium">
                    Send Message
                  </Button>
                </form>
              </GlassPanel>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

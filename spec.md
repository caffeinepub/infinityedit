# Specification

## Summary
**Goal:** Build InfinityEdit, a professional web-based video editing platform with a dark futuristic UI, a multi-track timeline editor, effects/transitions/audio panels, AI tools (simulated), Internet Identity authentication, and backend project persistence on ICP.

**Planned changes:**
- Dark-mode UI with neon blue (#00BFFF) and purple (#9B59B6) accents, glassmorphism panels, smooth transitions, responsive across desktop/tablet/mobile
- Home page with full-viewport animated hero section, headline/CTA, and feature highlights below the fold
- Features page with a responsive grid showcasing platform capabilities (unlimited layers, timeline, effects, AI tools, collaboration, templates, export)
- Pricing page with Free, Pro (highlighted), and Enterprise tiers, feature bullets, and CTA buttons
- Protected Dashboard page showing recent projects, New Project button, storage usage indicator, and YouTube/TikTok/Instagram template presets
- Core Editor interface with top toolbar, center preview window, left tools/effects panel, right properties panel, and bottom multi-track timeline (video, audio, image, text tracks)
- Timeline interactions: drag-and-drop clip repositioning, trim (drag clip edges), split at playhead, merge adjacent clips
- Keyframe animation panel in properties: add/move/delete keyframe diamonds for opacity, scale, X/Y position on selected clips
- Video Effects library panel (blur, glitch, cinematic LUTs, color grading, vignette, chroma key) with intensity sliders
- Transitions library panel (8+ types: fade, dissolve, wipe, zoom, glitch cut, slide, etc.) draggable onto cut points
- Audio Mixer panel with simulated waveform visualization, per-track volume/pan/mute/solo, and master fader
- Speed control in clip properties (0.1x–8x, slow motion / time-lapse labels, proportional clip resize)
- Green Screen (Chroma Key) effect with color picker, tolerance slider, and spill suppression toggle
- AI Tools panel with Auto Subtitles, Background Remover, AI Voiceover cards (simulated progress/success states)
- Export modal with resolution (720p/1080p/4K), format (MP4/MOV/WebM/GIF), quality selector, and simulated progress bar
- Auto-save indicator and unlimited undo/redo (Ctrl+Z / Ctrl+Y) with session history stack; auto-save to backend every 30 seconds and on key actions
- Collaboration UI: simulated collaborator avatars in editor header, Share Project button (copies mock URL to clipboard)
- Help/Support page with FAQ accordion (6+ entries), Getting Started step cards, keyboard shortcuts table (10+ shortcuts), and contact/feedback form
- Internet Identity authentication: public pages accessible without login; Dashboard and Editor redirect to login prompt; post-login redirect to Dashboard; nav shows principal/avatar and Logout when authenticated
- Motoko backend actor with CRUD operations for projects per principal: createProject, getProjects, getProject, updateProject, deleteProject; each project stores id, title, format, creation date, last-modified date, and serialized timeline state blob
- InfinityEdit logo mark in navbar across all pages; hero background image on Home; features texture on Features page

**User-visible outcome:** Users can browse the marketing pages (Home, Features, Pricing, Help) without logging in, authenticate via Internet Identity to access a personal Dashboard with project management and templates, and use a fully interactive editor UI with multi-track timeline, effects, transitions, audio mixing, AI tool placeholders, and simulated export — with projects auto-saved to the ICP backend.

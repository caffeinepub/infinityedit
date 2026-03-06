import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Zap, Building2, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Perfect for getting started with video editing.',
    icon: Sparkles,
    iconColor: 'text-blue-400',
    features: [
      '3 projects',
      'Up to 5 timeline tracks',
      '720p export',
      'Basic effects library',
      '2GB cloud storage',
      'Community support',
    ],
    cta: 'Get Started Free',
    ctaLink: '/dashboard',
    highlighted: false,
    badge: null,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For professional creators who need unlimited power.',
    icon: Zap,
    iconColor: 'text-neon-purple',
    features: [
      'Unlimited projects',
      'Unlimited timeline tracks',
      '4K export',
      'Full effects & transitions library',
      'AI tools (subtitles, BG remover, voiceover)',
      'Real-time collaboration',
      '100GB cloud storage',
      'Priority support',
      'Custom export presets',
    ],
    cta: 'Upgrade to Pro',
    ctaLink: '/dashboard',
    highlighted: true,
    badge: 'Recommended',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'For studios and teams with advanced requirements.',
    icon: Building2,
    iconColor: 'text-cyan-400',
    features: [
      'Everything in Pro',
      'Unlimited team members',
      'Dedicated cloud rendering',
      'Custom branding & white-label',
      'SSO & advanced security',
      'SLA guarantee',
      'Dedicated account manager',
      'Custom integrations',
    ],
    cta: 'Contact Sales',
    ctaLink: '/help',
    highlighted: false,
    badge: null,
  },
];

export default function Pricing() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border border-primary/30 text-sm text-neon-blue mb-6">
            <Zap className="w-4 h-4" />
            <span>Simple, Transparent Pricing</span>
          </div>
          <h1 className="font-display text-5xl sm:text-6xl font-bold mb-6">
            <span className="gradient-text">Choose Your Plan</span>
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed">
            Start free and scale as you grow. No hidden fees, no surprises.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {PLANS.map(plan => (
            <div
              key={plan.name}
              className={cn(
                'relative rounded-xl border p-8 transition-all duration-300',
                plan.highlighted
                  ? 'glass-panel-strong neon-border-purple scale-[1.02] shadow-neon-purple'
                  : 'glass-panel border-border/50 hover:border-border'
              )}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 text-sm font-semibold neon-glow-purple">
                    {plan.badge}
                  </Badge>
                </div>
              )}

              <div className="mb-6">
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
                  plan.highlighted ? 'bg-purple-500/20 border border-purple-500/40' : 'bg-card/80 border border-border/50'
                )}>
                  <plan.icon className={cn('w-6 h-6', plan.iconColor)} />
                </div>
                <h2 className="font-display text-2xl font-bold text-foreground mb-1">{plan.name}</h2>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className={cn('font-display text-4xl font-bold', plan.highlighted ? 'gradient-text' : 'text-foreground')}>
                    {plan.price}
                  </span>
                  {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className={cn(
                      'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                      plan.highlighted ? 'bg-purple-500/20 border border-purple-500/40' : 'bg-primary/10 border border-primary/30'
                    )}>
                      <Check className={cn('w-3 h-3', plan.highlighted ? 'text-neon-purple' : 'text-neon-blue')} />
                    </div>
                    <span className="text-muted-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to={plan.ctaLink as '/'}>
                <Button
                  className={cn(
                    'w-full font-semibold',
                    plan.highlighted
                      ? 'bg-primary hover:bg-primary/90 neon-glow-purple'
                      : 'variant-outline border-border/60 hover:border-primary/50 bg-transparent text-foreground hover:bg-accent/50'
                  )}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  {plan.cta}
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ teaser */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground">
            Have questions?{' '}
            <Link to="/help" className="text-neon-blue hover:text-neon-purple transition-colors font-medium">
              Check our FAQ
            </Link>
            {' '}or{' '}
            <Link to="/help" className="text-neon-blue hover:text-neon-purple transition-colors font-medium">
              contact us
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}

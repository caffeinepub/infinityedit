export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'infinityedit');

  return (
    <footer className="border-t border-border/50 bg-card/50 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img
              src="/assets/generated/infinityedit-logo.dim_256x64.png"
              alt="InfinityEdit"
              className="h-6 w-auto"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <span className="font-display font-semibold gradient-text">InfinityEdit</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-muted-foreground">
            <span>© {year} InfinityEdit. All rights reserved.</span>
            <span className="hidden sm:block">·</span>
            <span>
              Built with{' '}
              <span className="text-red-400">♥</span>{' '}
              using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neon-blue hover:text-neon-purple transition-colors font-medium"
              >
                caffeine.ai
              </a>
            </span>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <a href="/help" className="hover:text-foreground transition-colors">Help</a>
            <a href="/pricing" className="hover:text-foreground transition-colors">Pricing</a>
            <a href="/features" className="hover:text-foreground transition-colors">Features</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

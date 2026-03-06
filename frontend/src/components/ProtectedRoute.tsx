import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Lock, LogIn } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { identity, login, loginStatus, isInitializing } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: unknown) {
      if (error instanceof Error && error.message === 'User is already authenticated') {
        const { clear } = { clear: () => {} };
        void clear;
        setTimeout(() => login(), 300);
      }
    }
  };

  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-full border-2 border-primary/40 border-t-primary animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] px-4">
        <div className="text-center space-y-6 max-w-md">
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto neon-glow-blue">
            <Lock className="w-8 h-8 text-neon-blue" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">Authentication Required</h2>
            <p className="text-muted-foreground">Please log in to access this page and start editing your projects.</p>
          </div>
          <Button
            onClick={handleLogin}
            disabled={isLoggingIn}
            size="lg"
            className="gap-2 bg-primary hover:bg-primary/90 neon-glow-blue font-medium px-8"
          >
            <LogIn className="w-5 h-5" />
            {isLoggingIn ? 'Logging in...' : 'Login to Continue'}
          </Button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

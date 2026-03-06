import { RouterProvider, createRouter, createRoute, createRootRoute, Outlet, useNavigate } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import Help from './pages/Help';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProfileSetupModal from './components/ProfileSetupModal';

function RootLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ProfileSetupModal />
    </div>
  );
}

function EditorLayout() {
  return (
    <div className="h-screen bg-background text-foreground flex flex-col overflow-hidden">
      <Outlet />
    </div>
  );
}

const rootRoute = createRootRoute({});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'layout',
  component: RootLayout,
});

const editorLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'editor-layout',
  component: EditorLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/',
  component: Home,
});

const featuresRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/features',
  component: Features,
});

const pricingRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/pricing',
  component: Pricing,
});

const dashboardRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/dashboard',
  component: Dashboard,
});

const helpRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/help',
  component: Help,
});

const editorRoute = createRoute({
  getParentRoute: () => editorLayoutRoute,
  path: '/editor/$projectId',
  component: Editor,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    featuresRoute,
    pricingRoute,
    dashboardRoute,
    helpRoute,
  ]),
  editorLayoutRoute.addChildren([
    editorRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} forcedTheme="dark">
      <TooltipProvider>
        <RouterProvider router={router} />
        <Toaster position="bottom-right" theme="dark" />
      </TooltipProvider>
    </ThemeProvider>
  );
}
